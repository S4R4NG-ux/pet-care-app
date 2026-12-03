import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Heart, Calendar, FileText, Bell, Plus, ArrowLeft, Edit3, Trash2, Weight, AlertTriangle, ShieldCheck, 
  Sparkles, 
  CheckCircle2, 
  MapPin, 
  Clock 
} from 'lucide-react';
import { getPetById, deletePet, updatePet,getAppointmentsByPetId,createAppointment,updateAppointment,
  deleteAppointment,
  getCareRecordsByPetId,
  createCareRecord,
  updateCareRecord,
  deleteCareRecord,
  getRemindersByPetId,
  createReminder,
  updateReminder,
  toggleReminderStatus,
  deleteReminder
} from '../services/api';
import { useToast } from '../context/ToastContext';
import { calculateAge, getSpeciesEmoji } from '../components/pets/PetCard';
import Badge from '../components/common/Badge';
import AppointmentCard from '../components/appointments/AppointmentCard';
import CareRecordCard from '../components/care/CareRecordCard';
import ReminderItem from '../components/reminders/ReminderItem';
import PetFormModal from '../components/pets/PetFormModal';
import AppointmentFormModal from '../components/appointments/AppointmentFormModal';
import CareRecordFormModal from '../components/care/CareRecordFormModal';
import ReminderFormModal from '../components/reminders/ReminderFormModal';
import ConfirmModal from '../components/common/ConfirmModal';
import LoadingSpinner from '../components/common/LoadingSpinner';
import EmptyState from '../components/common/EmptyState';


export default function PetDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const toast = useToast();

  const [pet, setPet] = useState(null);
  const [appointments, setAppointments] = useState([]);
  const [careRecords, setCareRecords] = useState([]);
  const [reminders, setReminders] = useState([]);
  const [activeTab, setActiveTab] = useState('appointments'); 
  const [loading, setLoading] = useState(true);

  
  const [isEditPetOpen, setIsEditPetOpen] = useState(false);
  const [isDeletePetOpen, setIsDeletePetOpen] = useState(false);

 
  const [isAptModalOpen, setIsAptModalOpen] = useState(false);
  const [aptToEdit, setAptToEdit] = useState(null);

  const [isRecordModalOpen, setIsRecordModalOpen] = useState(false);
  const [recordToEdit, setRecordToEdit] = useState(null);

  const [isReminderModalOpen, setIsReminderModalOpen] = useState(false);
  const [reminderToEdit, setReminderToEdit] = useState(null);

 
  const [itemToDelete, setItemToDelete] = useState(null);
  const [isConfirmDeleteOpen, setIsConfirmDeleteOpen] = useState(false);

  
  const loadPetData = async () => {
    try {
      setLoading(true);
      const petData = await getPetById(id);
      setPet(petData);

      
      const [aptsData, recordsData, remindersData] = await Promise.all([
        getAppointmentsByPetId(id),
        getCareRecordsByPetId(id),
        getRemindersByPetId(id)
      ]);

      setAppointments(aptsData || []);
      setCareRecords(recordsData || []);
      setReminders(remindersData || []);
    } catch (err) {
      toast.error('Could not load pet profile.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPetData();
  }, [id]);

  const handleSavePet = async (petData) => {
    try {
      const updated = await updatePet(pet.id, petData);
      setPet(updated);
      toast.success(`Updated ${petData.name}'s profile!`);
    } catch (err) {
      toast.error('Failed to update pet profile.');
    }
  };

  const handleDeletePet = async () => {
    try {
      await deletePet(pet.id);
      toast.info(`Deleted ${pet.name}'s profile.`);
      navigate('/pets');
    } catch (err) {
      toast.error('Failed to delete pet.');
    }
  };

  const handleSaveAppointment = async (aptData) => {
    try {
      const payload = { ...aptData, petId: pet.id, petName: pet.name };
      if (aptToEdit) {
        const updated = await updateAppointment(aptToEdit.id, payload);
        setAppointments((prev) => prev.map((a) => (a.id === aptToEdit.id ? updated : a)));
        toast.success('Appointment updated!');
      } else {
        const created = await createAppointment(payload);
        setAppointments((prev) => [created, ...prev]);
        toast.success('Appointment scheduled!');
      }
    } catch (err) {
      toast.error('Failed to save appointment.');
    }
  };

  const handleAppointmentStatusChange = async (apt, newStatus) => {
    try {
      const updated = await updateAppointment(apt.id, { ...apt, status: newStatus });
      setAppointments((prev) => prev.map((a) => (a.id === apt.id ? updated : a)));
      toast.success(`Status updated to ${newStatus}`);
    } catch (err) {
      toast.error('Failed to change status.');
    }
  };

  
  const handleSaveCareRecord = async (recordData) => {
    try {
      const payload = { ...recordData, petId: pet.id, petName: pet.name };
      if (recordToEdit) {
        const updated = await updateCareRecord(recordToEdit.id, payload);
        setCareRecords((prev) => prev.map((r) => (r.id === recordToEdit.id ? updated : r)));
        toast.success('Care record updated!');
      } else {
        const created = await createCareRecord(payload);
        setCareRecords((prev) => [created, ...prev]);
        toast.success('Care record logged!');
      }
    } catch (err) {
      toast.error('Failed to save care record.');
    }
  };

 
  const handleSaveReminder = async (remData) => {
    try {
      const payload = { ...remData, petId: pet.id, petName: pet.name };
      if (reminderToEdit) {
        const updated = await updateReminder(reminderToEdit.id, payload);
        setReminders((prev) => prev.map((r) => (r.id === reminderToEdit.id ? updated : r)));
        toast.success('Reminder updated!');
      } else {
        const created = await createReminder(payload);
        setReminders((prev) => [created, ...prev]);
        toast.success('Reminder set!');
      }
    } catch (err) {
      toast.error('Failed to save reminder.');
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
        toast.success(`Reminder completed! 🎉`);
      } else {
        toast.info('Reminder marked as pending.');
      }
    } catch (err) {
      toast.error('Failed to update status.');
    }
  };

  
  const promptDeleteItem = (type, item, title) => {
    setItemToDelete({ type, item, title });
    setIsConfirmDeleteOpen(true);
  };

  const handleConfirmSubItemDelete = async () => {
    if (!itemToDelete) return;
    const { type, item } = itemToDelete;

    try {
      if (type === 'appointment') {
        await deleteAppointment(item.id);
        setAppointments((prev) => prev.filter((a) => a.id !== item.id));
        toast.info('Appointment removed.');
      } else if (type === 'record') {
        await deleteCareRecord(item.id);
        setCareRecords((prev) => prev.filter((r) => r.id !== item.id));
        toast.info('Care record removed.');
      } else if (type === 'reminder') {
        await deleteReminder(item.id);
        setReminders((prev) => prev.filter((rem) => rem.id !== item.id));
        toast.info('Reminder removed.');
      }
    } catch (err) {
      toast.error('Failed to delete item.');
    }
    setItemToDelete(null);
  };

  if (loading) {
    return <LoadingSpinner message="Loading pet profile..." />;
  }

  if (!pet) {
    return (
      <div className="page-container">
        <EmptyState
          icon="🔍"
          title="Pet not found"
          description="The requested pet profile does not exist or was removed."
          actionText="Back to Pets"
          onAction={() => navigate('/pets')}
        />
      </div>
    );
  }

  const defaultPhoto = "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=800&q=80";

  return (
    <div className="page-container">
    
      <div className="breadcrumb-nav">
        <Link to="/pets" className="back-link">
          <ArrowLeft size={16} />
          <span>Back to All Pets</span>
        </Link>
      </div>

      
      <div className="pet-profile-hero-card">
        <div className="pet-hero-image-wrap">
          <img 
            src={pet.photo || defaultPhoto} 
            alt={pet.name} 
            className="pet-hero-img"
            onError={(e) => { e.target.src = defaultPhoto; }}
          />
        </div>

        <div className="pet-hero-details">
          <div className="pet-hero-header-row">
            <div>
              <div className="pet-hero-name-row">
                <h1 className="pet-hero-name">{pet.name}</h1>
                <span className="pet-hero-species-badge">
                  {getSpeciesEmoji(pet.species)} {pet.species}
                </span>
                {pet.gender && (
                  <span className="pet-hero-gender-badge">
                    {pet.gender === 'Male' ? '♂' : '♀'} {pet.gender}
                  </span>
                )}
              </div>
              <p className="pet-hero-breed">{pet.breed || 'Breed Not Specified'}</p>
            </div>

            <div className="pet-hero-actions">
              <button 
                className="btn btn-secondary btn-sm" 
                onClick={() => setIsEditPetOpen(true)}
              >
                <Edit3 size={15} className="btn-icon" />
                <span>Edit Profile</span>
              </button>
              <button 
                className="btn btn-danger-outline btn-sm" 
                onClick={() => setIsDeletePetOpen(true)}
              >
                <Trash2 size={15} className="btn-icon" />
                <span>Delete</span>
              </button>
            </div>
          </div>

          <div className="pet-vitals-grid">
            <div className="vital-box">
              <span className="vital-label">Age</span>
              <strong className="vital-value">{calculateAge(pet.birthDate)}</strong>
            </div>
            <div className="vital-box">
              <span className="vital-label">Birth / Adoption</span>
              <strong className="vital-value">{pet.birthDate || 'Not set'}</strong>
            </div>
            <div className="vital-box">
              <span className="vital-label">Weight</span>
              <strong className="vital-value">
                {pet.weight ? `${pet.weight} ${pet.weightUnit || 'kg'}` : 'Not recorded'}
              </strong>
            </div>
            <div className="vital-box">
              <span className="vital-label">Microchip ID</span>
              <strong className="vital-value">{pet.microchipId || 'None'}</strong>
            </div>
          </div>

       
          {pet.allergies && pet.allergies.toLowerCase() !== 'none' && (
            <div className="pet-hero-allergy-box">
              <AlertTriangle size={18} className="text-coral flex-shrink-0" />
              <div>
                <strong>Known Allergies:</strong> {pet.allergies}
              </div>
            </div>
          )}

         
          {pet.notes && (
            <div className="pet-hero-notes-box">
              <span className="notes-heading">Care Notes & Personality:</span>
              <p className="notes-body">{pet.notes}</p>
            </div>
          )}
        </div>
      </div>
    
      <div className="pet-tabs-bar">
        <button
          className={`pet-tab-button ${activeTab === 'appointments' ? 'pet-tab-active' : ''}`}
          onClick={() => setActiveTab('appointments')}
        >
          <Calendar size={18} />
          <span>Appointments ({appointments.length})</span>
        </button>
        <button
          className={`pet-tab-button ${activeTab === 'records' ? 'pet-tab-active' : ''}`}
          onClick={() => setActiveTab('records')}
        >
          <FileText size={18} />
          <span>Care Records ({careRecords.length})</span>
        </button>
        <button
          className={`pet-tab-button ${activeTab === 'reminders' ? 'pet-tab-active' : ''}`}
          onClick={() => setActiveTab('reminders')}
        >
          <Bell size={18} />
          <span>Reminders ({reminders.length})</span>
        </button>
      </div>
    
      {activeTab === 'appointments' && (
        <section className="tab-pane slide-in">
          <div className="tab-pane-header">
            <div>
              <h2 className="tab-pane-title">Appointments for {pet.name}</h2>
              <p className="tab-pane-subtitle">Vet visits, vaccinations, checkups, and grooming</p>
            </div>
            <button 
              className="btn btn-coral btn-sm"
              onClick={() => {
                setAptToEdit(null);
                setIsAptModalOpen(true);
              }}
            >
              <Plus size={16} className="btn-icon" />
              <span>Schedule Appointment</span>
            </button>
          </div>

          {appointments.length === 0 ? (
            <EmptyState
              icon="📅"
              title={`No appointments scheduled for ${pet.name}`}
              description="Keep track of veterinary checkups, vaccinations, and grooming sessions."
              actionText="Schedule First Appointment"
              onAction={() => {
                setAptToEdit(null);
                setIsAptModalOpen(true);
              }}
            />
          ) : (
            <div className="appointments-grid">
              {appointments.map((apt) => (
                <AppointmentCard
                  key={apt.id}
                  appointment={apt}
                  onEdit={(item) => {
                    setAptToEdit(item);
                    setIsAptModalOpen(true);
                  }}
                  onDelete={(item) => promptDeleteItem('appointment', item, `Appointment on ${item.date}`)}
                  onStatusChange={handleAppointmentStatusChange}
                />
              ))}
            </div>
          )}
        </section>
      )}


      {activeTab === 'records' && (
        <section className="tab-pane slide-in">
          <div className="tab-pane-header">
            <div>
              <h2 className="tab-pane-title">Medical & Care Records for {pet.name}</h2>
              <p className="tab-pane-subtitle">Vaccines, treatments, tests, medications, and clinical notes</p>
            </div>
            <button 
              className="btn btn-primary btn-sm"
              onClick={() => {
                setRecordToEdit(null);
                setIsRecordModalOpen(true);
              }}
            >
              <Plus size={16} className="btn-icon" />
              <span>Log Care Record</span>
            </button>
          </div>

          {careRecords.length === 0 ? (
            <EmptyState
              icon="🩺"
              title={`No care records logged for ${pet.name}`}
              description="Document past vaccinations, prescription drugs, treatments, and checkups."
              actionText="Log First Care Record"
              onAction={() => {
                setRecordToEdit(null);
                setIsRecordModalOpen(true);
              }}
            />
          ) : (
            <div className="care-records-grid">
              {careRecords.map((rec) => (
                <CareRecordCard
                  key={rec.id}
                  record={rec}
                  onEdit={(item) => {
                    setRecordToEdit(item);
                    setIsRecordModalOpen(true);
                  }}
                  onDelete={(item) => promptDeleteItem('record', item, item.title)}
                />
              ))}
            </div>
          )}
        </section>
      )}

      {activeTab === 'reminders' && (
        <section className="tab-pane slide-in">
          <div className="tab-pane-header">
            <div>
              <h2 className="tab-pane-title">Reminders for {pet.name}</h2>
              <p className="tab-pane-subtitle">Daily medications, feeding, grooming, and routine care</p>
            </div>
            <button 
              className="btn btn-yellow btn-sm"
              onClick={() => {
                setReminderToEdit(null);
                setIsReminderModalOpen(true);
              }}
            >
              <Plus size={16} className="btn-icon" />
              <span>Set Reminder</span>
            </button>
          </div>

          {reminders.length === 0 ? (
            <EmptyState
              icon="⏰"
              title={`No reminders set for ${pet.name}`}
              description="Never miss daily heartworm chews, meals, or grooming tasks."
              actionText="Set First Reminder"
              onAction={() => {
                setReminderToEdit(null);
                setIsReminderModalOpen(true);
              }}
            />
          ) : (
            <div className="reminders-list-container">
              {reminders.map((rem) => (
                <ReminderItem
                  key={rem.id}
                  reminder={rem}
                  onToggle={handleToggleReminder}
                  onEdit={(item) => {
                    setReminderToEdit(item);
                    setIsReminderModalOpen(true);
                  }}
                  onDelete={(item) => promptDeleteItem('reminder', item, item.title)}
                />
              ))}
            </div>
          )}
        </section>
      )}
    
      <PetFormModal
        isOpen={isEditPetOpen}
        onClose={() => setIsEditPetOpen(false)}
        onSave={handleSavePet}
        petToEdit={pet}
      />

      <ConfirmModal
        isOpen={isDeletePetOpen}
        onClose={() => setIsDeletePetOpen(false)}
        onConfirm={handleDeletePet}
        title={`Delete ${pet.name}?`}
        message={`Are you sure you want to delete ${pet.name}'s profile and all their records? This cannot be undone.`}
        confirmText="Yes, Delete Pet"
      />     
      <AppointmentFormModal
        isOpen={isAptModalOpen}
        onClose={() => setIsAptModalOpen(false)}
        onSave={handleSaveAppointment}
        appointmentToEdit={aptToEdit}
        pets={[pet]}
        defaultPetId={pet.id}
      />
    
      <CareRecordFormModal
        isOpen={isRecordModalOpen}
        onClose={() => setIsRecordModalOpen(false)}
        onSave={handleSaveCareRecord}
        recordToEdit={recordToEdit}
        pets={[pet]}
        defaultPetId={pet.id}
      />  
      <ReminderFormModal
        isOpen={isReminderModalOpen}
        onClose={() => setIsReminderModalOpen(false)}
        onSave={handleSaveReminder}
        reminderToEdit={reminderToEdit}
        pets={[pet]}
        defaultPetId={pet.id}
      />
      <ConfirmModal
        isOpen={isConfirmDeleteOpen}
        onClose={() => setIsConfirmDeleteOpen(false)}
        onConfirm={handleConfirmSubItemDelete}
        title={`Delete ${itemToDelete?.type || 'item'}?`}
        message={`Are you sure you want to delete "${itemToDelete?.title}"? This cannot be undone.`}
        confirmText="Yes, Delete"
      />
    </div>
  );
}
