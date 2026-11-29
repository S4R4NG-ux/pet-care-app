import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, MapPin, Edit3, Trash2, CheckCircle2, XCircle } from 'lucide-react';
import Badge from '../common/Badge';


export function formatDate(dateString) {
  if (!dateString) return 'No date';
  try {
    const date = new Date(dateString + 'T00:00:00');
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  } catch {
    return dateString;
  }
}


export function formatTime(timeString) {
  if (!timeString) return '';
  try {
    const [hours, minutes] = timeString.split(':');
    const hourNum = parseInt(hours, 10);
    const ampm = hourNum >= 12 ? 'PM' : 'AM';
    const formattedHour = hourNum % 12 || 12;
    return `${formattedHour}:${minutes} ${ampm}`;
  } catch {
    return timeString;
  }
}


export default function AppointmentCard({ appointment, onEdit, onDelete, onStatusChange }) {
  const getBadgeVariant = (type) => {
    switch ((type || '').toLowerCase()) {
      case 'checkup': return 'teal';
      case 'vaccination': return 'forest';
      case 'grooming': return 'purple';
      case 'dental': return 'yellow';
      case 'surgery': return 'coral';
      default: return 'default';
    }
  };

  const getStatusBadgeVariant = (status) => {
    switch ((status || '').toLowerCase()) {
      case 'completed': return 'success';
      case 'cancelled': return 'danger';
      case 'scheduled':
      default: return 'warning';
    }
  };

  return (
    <div className={`appointment-card hover-lift ${appointment.status === 'Completed' ? 'status-card-completed' : ''}`}>
      <div className="appointment-card-top">
        <div className="appointment-pet-info">
          <Link to={`/pets/${appointment.petId}`} className="appointment-pet-link" title="View pet profile">
            <span className="pet-paw-tag">🐾</span>
            <strong className="appointment-pet-name">{appointment.petName || 'Pet'}</strong>
          </Link>
          <Badge variant={getBadgeVariant(appointment.type)}>
            {appointment.type || 'Appointment'}
          </Badge>
        </div>

        <div className="appointment-actions">
          <button 
            className="icon-btn" 
            onClick={() => onEdit(appointment)} 
            title="Edit appointment"
            aria-label="Edit appointment"
          >
            <Edit3 size={15} />
          </button>
          <button 
            className="icon-btn icon-btn-danger" 
            onClick={() => onDelete(appointment)} 
            title="Delete appointment"
            aria-label="Delete appointment"
          >
            <Trash2 size={15} />
          </button>
        </div>
      </div>

      <div className="appointment-details">
        <div className="appointment-datetime-row">
          <div className="datetime-item">
            <Calendar size={15} className="detail-icon text-forest" />
            <span>{formatDate(appointment.date)}</span>
          </div>
          {appointment.time && (
            <div className="datetime-item">
              <Clock size={15} className="detail-icon text-forest" />
              <span>{formatTime(appointment.time)}</span>
            </div>
          )}
        </div>

        {appointment.provider && (
          <div className="appointment-provider-row">
            <MapPin size={15} className="detail-icon text-coral" />
            <span>{appointment.provider}</span>
          </div>
        )}

        {appointment.notes && (
          <div className="appointment-notes-box">
            <p className="appointment-notes-text">{appointment.notes}</p>
          </div>
        )}
      </div>

      <div className="appointment-footer">
        <div className="appointment-status-control">
          <span className="status-label">Status:</span>
          {onStatusChange ? (
            <select
              value={appointment.status || 'Scheduled'}
              onChange={(e) => onStatusChange(appointment, e.target.value)}
              className={`status-select status-select-${(appointment.status || 'scheduled').toLowerCase()}`}
            >
              <option value="Scheduled">🟡 Scheduled</option>
              <option value="Completed">🟢 Completed</option>
              <option value="Cancelled">🔴 Cancelled</option>
            </select>
          ) : (
            <Badge variant={getStatusBadgeVariant(appointment.status)}>
              {appointment.status || 'Scheduled'}
            </Badge>
          )}
        </div>
      </div>
    </div>
  );
}
