import React, { useState, useEffect, useMemo } from 'react';
import { Plus, Search, Calendar, Filter, ArrowUpDown } from 'lucide-react';
import { 
  getAppointments, 
  getPets, 
  createAppointment, 
  updateAppointment, 
  deleteAppointment 
} from '../services/api';
import { useToast } from '../context/ToastContext';
import AppointmentCard from '../components/appointments/AppointmentCard';
import AppointmentFormModal from '../components/appointments/AppointmentFormModal';
import ConfirmModal from '../components/common/ConfirmModal';
import LoadingSpinner from '../components/common/LoadingSpinner';
import EmptyState from '../components/common/EmptyState';

const STATUS_FILTERS = ['All', 'Scheduled', 'Completed', 'Cancelled'];
const TIMEFRAME_FILTERS = [
  { id: 'all', label: 'All Dates' },
  { id: 'upcoming', label: 'Upcoming' },
  { id: 'past', label: 'Past Visits' },
];


export default function AppointmentsList() {
  const [appointments, setAppointments] = useState([]);
  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(true);


  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [timeframeFilter, setTimeframeFilter] = useState('all');
  const [petFilter, setPetFilter] = useState('All');

 
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [aptToEdit, setAptToEdit] = useState(null);
  const [aptToDelete, setAptToDelete] = useState(null);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  const toast = useToast();

  const loadData = async () => {
    try {
      setLoading(true);
      const [aptsData, petsData] = await Promise.all([
        getAppointments(),
        getPets()
      ]);
      setAppointments(aptsData || []);
      setPets(petsData || []);
    } catch (err) {
      toast.error('Failed to load appointments.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  
  const filteredAppointments = useMemo(() => {
    const todayStr = new Date().toISOString().split('T')[0];

    return appointments
      .filter((apt) => {
        const matchesSearch =
          (apt.petName || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
          (apt.provider || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
          (apt.type || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
          (apt.notes || '').toLowerCase().includes(searchQuery.toLowerCase());

        const matchesStatus =
          statusFilter === 'All' ||
          (apt.status || '').toLowerCase() === statusFilter.toLowerCase();

        const matchesPet =
          petFilter === 'All' || apt.petId === petFilter;

        let matchesTimeframe = true;
        if (timeframeFilter === 'upcoming') {
          matchesTimeframe = (apt.date || '') >= todayStr;
        } else if (timeframeFilter === 'past') {
          matchesTimeframe = (apt.date || '') < todayStr;
        }

        return matchesSearch && matchesStatus && matchesPet && matchesTimeframe;
      })
      .sort((a, b) => new Date(a.date) - new Date(b.date));
  }, [appointments, searchQuery, statusFilter, timeframeFilter, petFilter]);

 
  const handleOpenAdd = () => {
    setAptToEdit(null);
    setIsFormOpen(true);
  };

  const handleOpenEdit = (apt) => {
    setAptToEdit(apt);
    setIsFormOpen(true);
  };

  const handleSaveAppointment = async (formData) => {
    try {
      if (aptToEdit) {
        const updated = await updateAppointment(aptToEdit.id, formData);
        setAppointments((prev) => prev.map((a) => (a.id === aptToEdit.id ? updated : a)));
        toast.success('Appointment updated! 📅');
      } else {
        const created = await createAppointment(formData);
        setAppointments((prev) => [created, ...prev]);
        toast.success(`Scheduled appointment for ${formData.petName}! 🎉`);
      }
    } catch (err) {
      toast.error(err.message || 'Failed to save appointment');
      throw err;
    }
  };

  const handleStatusChange = async (apt, newStatus) => {
    try {
      const updated = await updateAppointment(apt.id, { ...apt, status: newStatus });
      setAppointments((prev) => prev.map((a) => (a.id === apt.id ? updated : a)));
      toast.success(`Updated status to ${newStatus}`);
    } catch (err) {
      toast.error('Failed to change status.');
    }
  };

  const handleOpenDelete = (apt) => {
    setAptToDelete(apt);
    setIsConfirmOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!aptToDelete) return;
    try {
      await deleteAppointment(aptToDelete.id);
      setAppointments((prev) => prev.filter((a) => a.id !== aptToDelete.id));
      toast.info('Appointment deleted.');
      setAptToDelete(null);
    } catch (err) {
      toast.error('Failed to delete appointment.');
    }
  };

  if (loading) {
    return <LoadingSpinner message="Fetching your appointments..." />;
  }

  return (
    <div className="page-container">
     
      <div className="page-header-row">
        <div>
          <h1 className="page-title">Appointments & Visits 📅</h1>
          <p className="page-subtitle">
            Manage veterinarian checkups, vaccines, grooming bookings, and therapy sessions.
          </p>
        </div>
        <button className="btn btn-coral" onClick={handleOpenAdd}>
          <Plus size={18} className="btn-icon" />
          <span>Schedule Appointment</span>
        </button>
      </div>

     
      <div className="filter-search-toolbar">
     
        <div className="search-input-wrapper">
          <Search size={18} className="search-icon" />
          <input
            type="text"
            className="search-input"
            placeholder="Search provider, pet, reason..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button className="search-clear" onClick={() => setSearchQuery('')}>×</button>
          )}
        </div>

        
        <div className="timeframe-filter-chips">
          {TIMEFRAME_FILTERS.map((tf) => (
            <button
              key={tf.id}
              className={`filter-chip ${timeframeFilter === tf.id ? 'filter-chip-active' : ''}`}
              onClick={() => setTimeframeFilter(tf.id)}
            >
              {tf.label}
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

      
        <select
          className="filter-select"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          {STATUS_FILTERS.map((st) => (
            <option key={st} value={st}>Status: {st}</option>
          ))}
        </select>
      </div>

    
      {filteredAppointments.length === 0 ? (
        <EmptyState
          icon="📅"
          title="No appointments found"
          description={
            searchQuery || statusFilter !== 'All' || petFilter !== 'All' || timeframeFilter !== 'all'
              ? 'Try changing your search query or filter options.'
              : 'Schedule a vet checkup or grooming session for your pet.'
          }
          actionText={
            searchQuery || statusFilter !== 'All' || petFilter !== 'All' || timeframeFilter !== 'all'
              ? 'Clear Filters'
              : 'Schedule Appointment'
          }
          onAction={
            searchQuery || statusFilter !== 'All' || petFilter !== 'All' || timeframeFilter !== 'all'
              ? () => {
                  setSearchQuery('');
                  setStatusFilter('All');
                  setPetFilter('All');
                  setTimeframeFilter('all');
                }
              : handleOpenAdd
          }
        />
      ) : (
        <div className="appointments-grid">
          {filteredAppointments.map((apt) => (
            <AppointmentCard
              key={apt.id}
              appointment={apt}
              onEdit={handleOpenEdit}
              onDelete={handleOpenDelete}
              onStatusChange={handleStatusChange}
            />
          ))}
        </div>
      )}

     
      <AppointmentFormModal
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSave={handleSaveAppointment}
        appointmentToEdit={aptToEdit}
        pets={pets}
      />

      
      <ConfirmModal
        isOpen={isConfirmOpen}
        onClose={() => setIsConfirmOpen(false)}
        onConfirm={handleConfirmDelete}
        title="Delete Appointment?"
        message={`Are you sure you want to remove the appointment with "${aptToDelete?.provider}" on ${aptToDelete?.date}?`}
        confirmText="Yes, Delete Appointment"
      />
    </div>
  );
}
