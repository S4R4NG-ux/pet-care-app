import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {  Heart, 
  Calendar, 
  Bell, 
  FileText, 
  Plus, 
  ArrowRight, 
  Sparkles, 
  CheckCircle2, 
  Clock, 
  AlertCircle 
 
} from 'lucide-react';
import { getPets, getAppointments, getCareRecords, getReminders, toggleReminderStatus } from '../services/api';
import { useToast } from '../context/ToastContext';
import PetCard, { calculateAge, getSpeciesEmoji } from '../components/pets/PetCard';
import AppointmentCard from '../components/appointments/AppointmentCard';
import ReminderItem from '../components/reminders/ReminderItem';
import CareRecordCard from '../components/care/CareRecordCard';
import LoadingSpinner from '../components/common/LoadingSpinner';
import EmptyState from '../components/common/EmptyState';


export default function Dashboard({ 
  onQuickAddPet, 
  onQuickAddAppointment, 
  onQuickAddReminder, 
  onQuickAddRecord 
}) {
  const [pets, setPets] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [careRecords, setCareRecords] = useState([]);
  const [reminders, setReminders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const toast = useToast();

  
  const loadDashboardData = async () => {
    try {
      setLoading(true);
      setError(null);
      const [petsData, aptsData, recordsData, remindersData] = await Promise.all([
        getPets(),
        getAppointments(),
        getCareRecords(),
        getReminders()
      ]);

      setPets(petsData || []);
      setAppointments(aptsData || []);
      setCareRecords(recordsData || []);
      setReminders(remindersData || []);
    } catch (err) {
      console.error('Error fetching dashboard data:', err);
      setError('Could not load data from JSON Server. Make sure the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboardData();
  }, []);

  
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
      toast.error('Failed to update reminder status');
    }
  };

  
  const upcomingAppointments = appointments
    .filter((a) => a.status === 'Scheduled')
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .slice(0, 3);

  
  const pendingReminders = reminders
    .filter((r) => !r.completed)
    .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))
    .slice(0, 4);

  
  const recentRecords = [...careRecords]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 3);

  if (loading) {
    return <LoadingSpinner message="Gathering your pet dashboard..." />;
  }

  return (
    <div className="dashboard-container">
   
      <section className="welcome-banner">
        <div className="welcome-content">
          <div className="welcome-tag">
            <Sparkles size={14} className="text-yellow" />
            <span>Pet Care Companion</span>
          </div>
          <h1 className="welcome-title">Welcome to Paw-Nation! 🐾</h1>
          <p className="welcome-subtitle">
            Keep your furry, feathered, and scaled family members healthy, happy, and on track with all their care routines.
          </p>
        </div>

       
        <div className="welcome-quick-buttons">
          <button className="btn btn-primary" onClick={onQuickAddPet}>
            <Plus size={16} className="btn-icon" />
            <span>Add Pet</span>
          </button>
          <button className="btn btn-coral" onClick={onQuickAddAppointment}>
            <Calendar size={16} className="btn-icon" />
            <span>Appointment</span>
          </button>
          <button className="btn btn-yellow" onClick={onQuickAddReminder}>
            <Bell size={16} className="btn-icon" />
            <span>Reminder</span>
          </button>
        </div>
      </section>

     
      {error && (
        <div className="api-notice-banner">
          <AlertCircle size={20} className="text-coral" />
          <div>
            <strong>Backend Connection Notice:</strong> {error}
            <div className="notice-subtext">
              Run <code>npm start</code> inside the <code>backend/</code> folder to start JSON Server on port 5000.
            </div>
          </div>
        </div>
      )}

     
      <section className="dashboard-stats-grid">
        <Link to="/pets" className="stat-card stat-card-green hover-lift">
          <div className="stat-icon-circle bg-forest-soft">
            <Heart size={24} className="text-forest" />
          </div>
          <div className="stat-data">
            <span className="stat-number">{pets.length}</span>
            <span className="stat-label">Registered Pets</span>
          </div>
          <ArrowRight size={16} className="stat-arrow" />
        </Link>

        <Link to="/appointments" className="stat-card stat-card-coral hover-lift">
          <div className="stat-icon-circle bg-coral-soft">
            <Calendar size={24} className="text-coral" />
          </div>
          <div className="stat-data">
            <span className="stat-number">{upcomingAppointments.length}</span>
            <span className="stat-label">Upcoming Visits</span>
          </div>
          <ArrowRight size={16} className="stat-arrow" />
        </Link>

        <Link to="/reminders" className="stat-card stat-card-yellow hover-lift">
          <div className="stat-icon-circle bg-yellow-soft">
            <Bell size={24} className="text-yellow" />
          </div>
          <div className="stat-data">
            <span className="stat-number">{pendingReminders.length}</span>
            <span className="stat-label">Pending Reminders</span>
          </div>
          <ArrowRight size={16} className="stat-arrow" />
        </Link>

        <Link to="/care-records" className="stat-card stat-card-teal hover-lift">
          <div className="stat-icon-circle bg-teal-soft">
            <FileText size={24} className="text-teal" />
          </div>
          <div className="stat-data">
            <span className="stat-number">{careRecords.length}</span>
            <span className="stat-label">Care Logs</span>
          </div>
          <ArrowRight size={16} className="stat-arrow" />
        </Link>
      </section>

     
      <section className="dashboard-section">
        <div className="section-header">
          <div>
            <h2 className="section-title">My Pets 🐾</h2>
            <p className="section-subtitle">Quick overview of your companions</p>
          </div>
          <Link to="/pets" className="section-view-all">
            <span>View All Pets ({pets.length})</span>
            <ArrowRight size={16} />
          </Link>
        </div>

        {pets.length === 0 ? (
          <EmptyState
            icon="🐶"
            title="No pets added yet"
            description="Start by adding your first pet's profile to track their health and care schedule."
            actionText="Add Your First Pet"
            onAction={onQuickAddPet}
          />
        ) : (
          <div className="pets-summary-grid">
            {pets.map((pet) => (
              <div key={pet.id} className="pet-mini-card hover-lift">
                <img 
                  src={pet.photo || "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=800&q=80"} 
                  alt={pet.name} 
                  className="pet-mini-avatar"
                />
                <div className="pet-mini-info">
                  <div className="pet-mini-title-row">
                    <h4 className="pet-mini-name">{pet.name}</h4>
                    <span className="pet-mini-species">{getSpeciesEmoji(pet.species)}</span>
                  </div>
                  <p className="pet-mini-breed">{pet.breed}</p>
                  <span className="pet-mini-age">{calculateAge(pet.birthDate)}</span>
                </div>
                <Link to={`/pets/${pet.id}`} className="pet-mini-link" title={`View ${pet.name}'s Profile`}>
                  <ArrowRight size={16} />
                </Link>
              </div>
            ))}
          </div>
        )}
      </section>

     
      <div className="dashboard-columns-grid">
       
        <section className="dashboard-section-card">
          <div className="section-header-inside">
            <div className="flex-align-center gap-2">
              <Bell size={20} className="text-yellow" />
              <h3 className="card-title">Reminders Due Soon</h3>
            </div>
            <Link to="/reminders" className="link-muted-small">
              View all ({reminders.length})
            </Link>
          </div>

          {pendingReminders.length === 0 ? (
            <div className="empty-subcard">
              <CheckCircle2 size={32} className="text-forest" />
              <p>All caught up! No pending reminders right now.</p>
              <button className="btn btn-sm btn-yellow" onClick={onQuickAddReminder}>
                + Set Reminder
              </button>
            </div>
          ) : (
            <div className="reminders-mini-list">
              {pendingReminders.map((reminder) => (
                <div key={reminder.id} className="dashboard-reminder-row">
                  <button
                    type="button"
                    className="reminder-checkbox"
                    onClick={() => handleToggleReminder(reminder)}
                    title="Mark as completed"
                  />
                  <div className="reminder-row-text">
                    <span className="reminder-row-title">{reminder.title}</span>
                    <div className="reminder-row-sub">
                      <span>🐾 {reminder.petName}</span>
                      <span>• Due: {reminder.dueDate}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

       
        <section className="dashboard-section-card">
          <div className="section-header-inside">
            <div className="flex-align-center gap-2">
              <Calendar size={20} className="text-coral" />
              <h3 className="card-title">Upcoming Appointments</h3>
            </div>
            <Link to="/appointments" className="link-muted-small">
              View all ({appointments.length})
            </Link>
          </div>

          {upcomingAppointments.length === 0 ? (
            <div className="empty-subcard">
              <Calendar size={32} className="text-muted" />
              <p>No upcoming appointments scheduled.</p>
              <button className="btn btn-sm btn-coral" onClick={onQuickAddAppointment}>
                + Schedule Visit
              </button>
            </div>
          ) : (
            <div className="appointments-mini-list">
              {upcomingAppointments.map((apt) => (
                <div key={apt.id} className="appointment-mini-item">
                  <div className="apt-mini-date-badge">
                    <span className="apt-mini-month">{new Date(apt.date + 'T00:00:00').toLocaleDateString('en-US', { month: 'short' })}</span>
                    <span className="apt-mini-day">{new Date(apt.date + 'T00:00:00').getDate()}</span>
                  </div>
                  <div className="apt-mini-details">
                    <div className="apt-mini-top">
                      <span className="apt-mini-type">{apt.type}</span>
                      <span className="apt-mini-pet">🐾 {apt.petName}</span>
                    </div>
                    <p className="apt-mini-provider">{apt.provider}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

     
      <section className="dashboard-section-card margin-top-lg">
        <div className="section-header-inside">
          <div className="flex-align-center gap-2">
            <FileText size={20} className="text-forest" />
            <h3 className="card-title">Recent Medical & Care Records</h3>
          </div>
          <Link to="/care-records" className="link-muted-small">
            View full history ({careRecords.length})
          </Link>
        </div>

        {recentRecords.length === 0 ? (
          <div className="empty-subcard">
            <p>No medical or care records logged yet.</p>
            <button className="btn btn-sm btn-primary" onClick={onQuickAddRecord}>
              + Log Care Record
            </button>
          </div>
        ) : (
          <div className="recent-records-grid">
            {recentRecords.map((rec) => (
              <div key={rec.id} className="recent-record-item">
                <div className="rec-badge-type">{rec.recordType}</div>
                <h4 className="rec-title">{rec.title}</h4>
                <div className="rec-sub">
                  <span>🐾 {rec.petName}</span>
                  <span>• {rec.date}</span>
                </div>
                {rec.veterinarian && <small className="rec-vet">👨‍⚕️ {rec.veterinarian}</small>}
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
