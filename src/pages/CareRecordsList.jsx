import React, { useState, useEffect, useMemo } from 'react';
import { Plus, Search, Filter, FileText } from 'lucide-react';
import { 
  getCareRecords, 
  getPets, 
  createCareRecord, 
  updateCareRecord, 
  deleteCareRecord 
} from '../services/api';
import { useToast } from '../context/ToastContext';
import CareRecordCard from '../components/care/CareRecordCard';
import CareRecordFormModal from '../components/care/CareRecordFormModal';
import ConfirmModal from '../components/common/ConfirmModal';
import LoadingSpinner from '../components/common/LoadingSpinner';
import EmptyState from '../components/common/EmptyState';

const RECORD_TYPE_FILTERS = ['All', 'Vaccination', 'Medication', 'Checkup', 'Treatment', 'Surgery', 'Other'];

export default function CareRecordsList() {
  const [records, setRecords] = useState([]);
  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(true);


  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');
  const [petFilter, setPetFilter] = useState('All');


  const [isFormOpen, setIsFormOpen] = useState(false);
  const [recordToEdit, setRecordToEdit] = useState(null);
  const [recordToDelete, setRecordToDelete] = useState(null);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  const toast = useToast();

  const loadData = async () => {
    try {
      setLoading(true);
      const [recordsData, petsData] = await Promise.all([
        getCareRecords(),
        getPets()
      ]);
      setRecords(recordsData || []);
      setPets(petsData || []);
    } catch (err) {
      toast.error('Failed to load care records.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  
  const filteredRecords = useMemo(() => {
    return records
      .filter((rec) => {
        const matchesSearch =
          (rec.title || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
          (rec.petName || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
          (rec.veterinarian || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
          (rec.notes || '').toLowerCase().includes(searchQuery.toLowerCase());

        const matchesType =
          typeFilter === 'All' ||
          (rec.recordType || '').toLowerCase() === typeFilter.toLowerCase();

        const matchesPet =
          petFilter === 'All' || rec.petId === petFilter;

        return matchesSearch && matchesType && matchesPet;
      })
      .sort((a, b) => new Date(b.date) - new Date(a.date));
  }, [records, searchQuery, typeFilter, petFilter]);

  
  const handleOpenAdd = () => {
    setRecordToEdit(null);
    setIsFormOpen(true);
  };

  const handleOpenEdit = (rec) => {
    setRecordToEdit(rec);
    setIsFormOpen(true);
  };

  const handleSaveRecord = async (formData) => {
    try {
      if (recordToEdit) {
        const updated = await updateCareRecord(recordToEdit.id, formData);
        setRecords((prev) => prev.map((r) => (r.id === recordToEdit.id ? updated : r)));
        toast.success('Care record updated! 🩺');
      } else {
        const created = await createCareRecord(formData);
        setRecords((prev) => [created, ...prev]);
        toast.success(`Logged ${formData.recordType} for ${formData.petName}! 🎉`);
      }
    } catch (err) {
      toast.error(err.message || 'Failed to save care record');
      throw err;
    }
  };

  const handleOpenDelete = (rec) => {
    setRecordToDelete(rec);
    setIsConfirmOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!recordToDelete) return;
    try {
      await deleteCareRecord(recordToDelete.id);
      setRecords((prev) => prev.filter((r) => r.id !== recordToDelete.id));
      toast.info('Care record deleted.');
      setRecordToDelete(null);
    } catch (err) {
      toast.error('Failed to delete care record.');
    }
  };

  if (loading) {
    return <LoadingSpinner message="Loading health & care records..." />;
  }

  return (
    <div className="page-container">
     
      <div className="page-header-row">
        <div>
          <h1 className="page-title">Care & Health Records 🩺</h1>
          <p className="page-subtitle">
            Log vaccinations, prescription medications, lab tests, treatments, and checkup summaries.
          </p>
        </div>
        <button className="btn btn-primary" onClick={handleOpenAdd}>
          <Plus size={18} className="btn-icon" />
          <span>Log Care Record</span>
        </button>
      </div>

      
      <div className="filter-search-toolbar">
       
        <div className="search-input-wrapper">
          <Search size={18} className="search-icon" />
          <input
            type="text"
            className="search-input"
            placeholder="Search procedure, vaccine, doctor, notes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button className="search-clear" onClick={() => setSearchQuery('')}>×</button>
          )}
        </div>

       
        <div className="species-filter-chips">
          {RECORD_TYPE_FILTERS.map((t) => (
            <button
              key={t}
              className={`filter-chip ${typeFilter === t ? 'filter-chip-active' : ''}`}
              onClick={() => setTypeFilter(t)}
            >
              {t}
            </button>
          ))}
        </div>

      
        <select
          className="filter-select"
          value={petFilter}
          onChange={(e) => setPetFilter(e.target.value)}
        >
          <option value="All">All Pets</option>
          {pets.map((p) => (
            <option key={p.id} value={p.id}>🐾 {p.name}</option>
          ))}
        </select>
      </div>

    
      {filteredRecords.length === 0 ? (
        <EmptyState
          icon="🩺"
          title="No care records found"
          description={
            searchQuery || typeFilter !== 'All' || petFilter !== 'All'
              ? 'Try clearing your search query or changing your filters.'
              : 'Keep a clean medical history by recording vaccines, checkups, and treatments.'
          }
          actionText={
            searchQuery || typeFilter !== 'All' || petFilter !== 'All'
              ? 'Clear Filters'
              : 'Log First Record'
          }
          onAction={
            searchQuery || typeFilter !== 'All' || petFilter !== 'All'
              ? () => {
                  setSearchQuery('');
                  setTypeFilter('All');
                  setPetFilter('All');
                }
              : handleOpenAdd
          }
        />
      ) : (
        <div className="care-records-grid">
          {filteredRecords.map((rec) => (
            <CareRecordCard
              key={rec.id}
              record={rec}
              onEdit={handleOpenEdit}
              onDelete={handleOpenDelete}
            />
          ))}
        </div>
      )}

      <CareRecordFormModal
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSave={handleSaveRecord}
        recordToEdit={recordToEdit}
        pets={pets}
      />

    
      <ConfirmModal
        isOpen={isConfirmOpen}
        onClose={() => setIsConfirmOpen(false)}
        onConfirm={handleConfirmDelete}
        title="Delete Care Record?"
        message={`Are you sure you want to delete "${recordToDelete?.title}" for ${recordToDelete?.petName}?`}
        confirmText="Yes, Delete Record"
      />
    </div>
  );
}
