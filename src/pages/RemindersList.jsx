import React, { useState, useEffect, useMemo } from 'react';
import { Plus, Search, Filter, Bell, CheckCircle2, Clock } from 'lucide-react';
import { 
  getReminders, 
  getPets, 
  createReminder, 
  updateReminder, 
  toggleReminderStatus, 
  deleteReminder 
} from '../services/api';
import { useToast } from '../context/ToastContext';
import ReminderItem from '../components/reminders/ReminderItem';
import ReminderFormModal from '../components/reminders/ReminderFormModal';
import ConfirmModal from '../components/common/ConfirmModal';
import LoadingSpinner from '../components/common/LoadingSpinner';
import EmptyState from '../components/common/EmptyState';

const STATUS_OPTIONS = [
  { id: 'all', label: 'All Reminders' },
  { id: 'active', label: 'Pending / Active' },
  { id: 'completed', label: 'Completed' },
];

const CATEGORY_OPTIONS = [
  'All',
  'Medication',
  'Feeding',
  'Vaccination',
  'Appointment',
  'Grooming',
  'Flea & Tick',
  'Other'
];


export default function RemindersList() {
  const [reminders, setReminders] = useState([]);
  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(true);

 
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('active');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [petFilter, setPetFilter] = useState('All');


  const [isFormOpen, setIsFormOpen] = useState(false);
  const [reminderToEdit, setReminderToEdit] = useState(null);
  const [reminderToDelete, setReminderToDelete] = useState(null);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  const toast = useToast();

  const loadData = async () => {
    try {
      setLoading(true);
      const [remindersData, petsData] = await Promise.all([
        getReminders(),
        getPets()
      ]);
      setReminders(remindersData || []);
      setPets(petsData || []);
    } catch (err) {
      toast.error('Failed to load reminders.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  
  const filteredReminders = useMemo(() => {
    return reminders
      .filter((rem) => {
        const matchesSearch =
          (rem.title || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
          (rem.petName || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
          (rem.notes || '').toLowerCase().includes(searchQuery.toLowerCase());

        let matchesStatus = true;
        if (statusFilter === 'active') matchesStatus = !rem.completed;
        if (statusFilter === 'completed') matchesStatus = rem.completed;

        const matchesCategory =
          categoryFilter === 'All' ||
          (rem.category || '').toLowerCase() === categoryFilter.toLowerCase();

        const matchesPet =
          petFilter === 'All' || rem.petId === petFilter;

        return matchesSearch && matchesStatus && matchesCategory && matchesPet;
      })
      .sort((a, b) => {
        
        if (a.completed !== b.completed) {
          return a.completed ? 1 : -1;
        }
        return new Date(a.dueDate) - new Date(b.dueDate);
      });
  }, [reminders, searchQuery, statusFilter, categoryFilter, petFilter]);

 
  const handleOpenAdd = () => {
    setReminderToEdit(null);
    setIsFormOpen(true);
  };

  const handleOpenEdit = (rem) => {
    setReminderToEdit(rem);
    setIsFormOpen(true);
  };

  const handleSaveReminder = async (formData) => {
    try {
      if (reminderToEdit) {
        const updated = await updateReminder(reminderToEdit.id, formData);
        setReminders((prev) => prev.map((r) => (r.id === reminderToEdit.id ? updated : r)));
        toast.success('Reminder updated! ⏰');
      } else {
        const created = await createReminder(formData);
        setReminders((prev) => [created, ...prev]);
        toast.success(`Set reminder for ${formData.petName}! 🎉`);
      }
    } catch (err) {
      toast.error(err.message || 'Failed to save reminder');
      throw err;
    }
  };

  const handleToggleReminder = async (reminder) => {
    const newStatus = !reminder.completed;
    try {
      await toggleReminderStatus(reminder.id, newStatus);
      setReminders((prev) =>
        prev.map((r) => (r.id === reminder.id ? { ...r, completed: newStatus } : r))
      );
      if (newStatus) {
        toast.success(`Completed "${reminder.title}"! 🎉`);
      } else {
        toast.info(`Marked "${reminder.title}" as pending`);
      }
    } catch (err) {
      toast.error('Failed to update status.');
    }
  };

  const handleOpenDelete = (rem) => {
    setReminderToDelete(rem);
    setIsConfirmOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!reminderToDelete) return;
    try {
      await deleteReminder(reminderToDelete.id);
      setReminders((prev) => prev.filter((r) => r.id !== reminderToDelete.id));
      toast.info('Reminder removed.');
      setReminderToDelete(null);
    } catch (err) {
      toast.error('Failed to delete reminder.');
    }
  };

  const pendingCount = reminders.filter((r) => !r.completed).length;
  const completedCount = reminders.filter((r) => r.completed).length;

  if (loading) {
    return <LoadingSpinner message="Checking your reminder schedule..." />;
  }

  return (
    <div className="page-container">
      {/* Header */}
      <div className="page-header-row">
        <div>
          <h1 className="page-title">Reminders & Daily Tasks ⏰</h1>
          <p className="page-subtitle">
            Never miss medications, meal times, flea preventatives, or grooming duties.
          </p>
        </div>
        <button className="btn btn-yellow" onClick={handleOpenAdd}>
          <Plus size={18} className="btn-icon" />
          <span>Set Reminder</span>
        </button>
      </div>

     
      <div className="reminder-stats-pills">
        <div className="stat-pill">
          <span className="pill-dot bg-yellow"></span>
          <span>{pendingCount} Pending</span>
        </div>
        <div className="stat-pill">
          <span className="pill-dot bg-forest"></span>
          <span>{completedCount} Completed</span>
        </div>
      </div>

     
      <div className="filter-search-toolbar">
       
        <div className="search-input-wrapper">
          <Search size={18} className="search-icon" />
          <input
            type="text"
            className="search-input"
            placeholder="Search tasks, medicine, notes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button className="search-clear" onClick={() => setSearchQuery('')}>×</button>
          )}
        </div>

        
        <div className="timeframe-filter-chips">
          {STATUS_OPTIONS.map((st) => (
            <button
              key={st.id}
              className={`filter-chip ${statusFilter === st.id ? 'filter-chip-active' : ''}`}
              onClick={() => setStatusFilter(st.id)}
            >
              {st.label}
            </button>
          ))}
        </div>

       
        <select
          className="filter-select"
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
        >
          {CATEGORY_OPTIONS.map((c) => (
            <option key={c} value={c}>Category: {c}</option>
          ))}
        </select>

      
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

     
      {filteredReminders.length === 0 ? (
        <EmptyState
          icon="⏰"
          title="No reminders match your criteria"
          description={
            searchQuery || statusFilter !== 'all' || categoryFilter !== 'All' || petFilter !== 'All'
              ? 'Try changing your search query or status filter.'
              : 'Create a reminder for heartworm medication, flea pills, or daily meals.'
          }
          actionText={
            searchQuery || statusFilter !== 'all' || categoryFilter !== 'All' || petFilter !== 'All'
              ? 'Clear Filters'
              : 'Create First Reminder'
          }
          onAction={
            searchQuery || statusFilter !== 'all' || categoryFilter !== 'All' || petFilter !== 'All'
              ? () => {
                  setSearchQuery('');
                  setStatusFilter('active');
                  setCategoryFilter('All');
                  setPetFilter('All');
                }
              : handleOpenAdd
          }
        />
      ) : (
        <div className="reminders-list-container">
          {filteredReminders.map((rem) => (
            <ReminderItem
              key={rem.id}
              reminder={rem}
              onToggle={handleToggleReminder}
              onEdit={handleOpenEdit}
              onDelete={handleOpenDelete}
            />
          ))}
        </div>
      )}

     
      <ReminderFormModal
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSave={handleSaveReminder}
        reminderToEdit={reminderToEdit}
        pets={pets}
      />

     
      <ConfirmModal
        isOpen={isConfirmOpen}
        onClose={() => setIsConfirmOpen(false)}
        onConfirm={handleConfirmDelete}
        title="Delete Reminder?"
        message={`Are you sure you want to delete the reminder "${reminderToDelete?.title}"?`}
        confirmText="Yes, Delete Reminder"
      />
    </div>
  );
}
