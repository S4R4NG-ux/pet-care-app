import React, { useState, useEffect, useMemo } from 'react';
import { Plus, Search, Filter, ArrowUpDown } from 'lucide-react';
import { getPets, createPet, updatePet, deletePet } from '../services/api';
import { useToast } from '../context/ToastContext';
import PetCard, { getSpeciesEmoji } from '../components/pets/PetCard';
import PetFormModal from '../components/pets/PetFormModal';
import ConfirmModal from '../components/common/ConfirmModal';
import LoadingSpinner from '../components/common/LoadingSpinner';
import EmptyState from '../components/common/EmptyState';

const SPECIES_FILTERS = ['All', 'Dog', 'Cat', 'Rabbit', 'Bird', 'Other'];


export default function PetsList() {
  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpecies, setSelectedSpecies] = useState('All');
  const [sortBy, setSortBy] = useState('name-asc');

  
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [petToEdit, setPetToEdit] = useState(null);
  const [petToDelete, setPetToDelete] = useState(null);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  const toast = useToast();


  const loadPets = async () => {
    try {
      setLoading(true);
      const data = await getPets();
      setPets(data || []);
    } catch (err) {
      toast.error('Could not load pets from server.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPets();
  }, []);

 
  const filteredPets = useMemo(() => {
    return pets
      .filter((pet) => {
        const matchesSearch =
          pet.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          pet.breed?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          pet.notes?.toLowerCase().includes(searchQuery.toLowerCase());

        const matchesSpecies =
          selectedSpecies === 'All' ||
          pet.species?.toLowerCase() === selectedSpecies.toLowerCase() ||
          (selectedSpecies === 'Other' &&
            !['dog', 'cat', 'rabbit', 'bird'].includes(pet.species?.toLowerCase()));

        return matchesSearch && matchesSpecies;
      })
      .sort((a, b) => {
        if (sortBy === 'name-asc') return (a.name || '').localeCompare(b.name || '');
        if (sortBy === 'name-desc') return (b.name || '').localeCompare(a.name || '');
        if (sortBy === 'youngest') return new Date(b.birthDate || 0) - new Date(a.birthDate || 0);
        if (sortBy === 'oldest') return new Date(a.birthDate || 0) - new Date(b.birthDate || 0);
        if (sortBy === 'weight') return (b.weight || 0) - (a.weight || 0);
        return 0;
      });
  }, [pets, searchQuery, selectedSpecies, sortBy]);

  
  const handleOpenAdd = () => {
    setPetToEdit(null);
    setIsFormOpen(true);
  };

  const handleOpenEdit = (pet) => {
    setPetToEdit(pet);
    setIsFormOpen(true);
  };

  const handleSavePet = async (petData) => {
    try {
      if (petToEdit) {
        const updated = await updatePet(petToEdit.id, petData);
        setPets((prev) => prev.map((p) => (p.id === petToEdit.id ? updated : p)));
        toast.success(`Updated ${petData.name}'s profile! 🐾`);
      } else {
        const created = await createPet(petData);
        setPets((prev) => [created, ...prev]);
        toast.success(`Welcome ${petData.name} to PawPal! 🎉`);
      }
    } catch (err) {
      toast.error(err.message || 'Failed to save pet');
      throw err;
    }
  };

  
  const handleOpenDelete = (pet) => {
    setPetToDelete(pet);
    setIsConfirmOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!petToDelete) return;
    try {
      await deletePet(petToDelete.id);
      setPets((prev) => prev.filter((p) => p.id !== petToDelete.id));
      toast.info(`Removed ${petToDelete.name} from pets list.`);
      setPetToDelete(null);
    } catch (err) {
      toast.error('Failed to delete pet. Please try again.');
    }
  };

  if (loading) {
    return <LoadingSpinner message="Fetching pet profiles..." />;
  }

  return (
    <div className="page-container">
    
      <div className="page-header-row">
        <div>
          <h1 className="page-title">My Pets 🐾</h1>
          <p className="page-subtitle">
            Manage your pet family, view health details, and keep track of vital information.
          </p>
        </div>
        <button className="btn btn-primary" onClick={handleOpenAdd}>
          <Plus size={18} className="btn-icon" />
          <span>Add New Pet</span>
        </button>
      </div>

     
      <div className="filter-search-toolbar">
       
        <div className="search-input-wrapper">
          <Search size={18} className="search-icon" />
          <input
            type="text"
            className="search-input"
            placeholder="Search by name, breed, or notes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button className="search-clear" onClick={() => setSearchQuery('')}>×</button>
          )}
        </div>

       
        <div className="species-filter-chips">
          {SPECIES_FILTERS.map((sp) => (
            <button
              key={sp}
              className={`filter-chip ${selectedSpecies === sp ? 'filter-chip-active' : ''}`}
              onClick={() => setSelectedSpecies(sp)}
            >
              {sp !== 'All' && <span className="chip-emoji">{getSpeciesEmoji(sp)}</span>}
              <span>{sp}</span>
            </button>
          ))}
        </div>

       
        <div className="sort-dropdown-wrapper">
          <ArrowUpDown size={15} className="sort-icon" />
          <select
            className="sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="name-asc">Sort: Name (A-Z)</option>
            <option value="name-desc">Sort: Name (Z-A)</option>
            <option value="youngest">Sort: Youngest First</option>
            <option value="oldest">Sort: Oldest First</option>
            <option value="weight">Sort: Heaviest First</option>
          </select>
        </div>
      </div>

    
      {filteredPets.length === 0 ? (
        <EmptyState
          icon="🐾"
          title={searchQuery || selectedSpecies !== 'All' ? 'No matching pets found' : 'No pets added yet'}
          description={
            searchQuery || selectedSpecies !== 'All'
              ? 'Try clearing your search query or species filter.'
              : 'Add your first pet to unlock health tracking, appointments, and reminders!'
          }
          actionText={searchQuery || selectedSpecies !== 'All' ? 'Clear Filters' : 'Add a Pet'}
          onAction={
            searchQuery || selectedSpecies !== 'All'
              ? () => {
                  setSearchQuery('');
                  setSelectedSpecies('All');
                }
              : handleOpenAdd
          }
        />
      ) : (
        <div className="pets-card-grid">
          {filteredPets.map((pet) => (
            <PetCard
              key={pet.id}
              pet={pet}
              onEdit={handleOpenEdit}
              onDelete={handleOpenDelete}
            />
          ))}
        </div>
      )}

     
      <PetFormModal
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSave={handleSavePet}
        petToEdit={petToEdit}
      />

     
      <ConfirmModal
        isOpen={isConfirmOpen}
        onClose={() => setIsConfirmOpen(false)}
        onConfirm={handleConfirmDelete}
        title={`Delete ${petToDelete?.name}?`}
        message={`Are you sure you want to remove ${petToDelete?.name} from PawPal? This cannot be undone.`}
        confirmText="Yes, Remove Pet"
      />
    </div>
  );
}
