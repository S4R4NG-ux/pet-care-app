import React from 'react';
import { Link } from 'react-router-dom';
import { Check, Clock, Calendar, Edit3, Trash2, Pill, Utensils, Scissors, Bell, Shield, Sparkles } from 'lucide-react';
import Badge from '../common/Badge';
import { formatDate, formatTime } from '../appointments/AppointmentCard';

/**
 * Check if a date string is today, overdue, or upcoming
 */
export function getDueDateStatus(dueDateString, isCompleted) {
  if (isCompleted) return { label: 'Completed', variant: 'success' };
  if (!dueDateString) return { label: 'No date', variant: 'default' };

  const todayStr = new Date().toISOString().split('T')[0];
  if (dueDateString < todayStr) {
    return { label: 'Overdue', variant: 'danger' };
  } else if (dueDateString === todayStr) {
    return { label: 'Due Today', variant: 'warning' };
  } else {
    return { label: 'Upcoming', variant: 'default' };
  }
}

function getCategoryIcon(category) {
  switch ((category || '').toLowerCase()) {
    case 'medication': return Pill;
    case 'feeding': return Utensils;
    case 'grooming': return Scissors;
    case 'vaccination': return Shield;
    case 'appointment': return Calendar;
    default: return Bell;
  }
}

function getCategoryVariant(category) {
  switch ((category || '').toLowerCase()) {
    case 'medication': return 'blue';
    case 'feeding': return 'yellow';
    case 'grooming': return 'purple';
    case 'vaccination': return 'forest';
    case 'appointment': return 'teal';
    default: return 'coral';
  }
}

/**
 * 🐾 Reminder Item Component
 */
export default function ReminderItem({ reminder, onToggle, onEdit, onDelete }) {
  const status = getDueDateStatus(reminder.dueDate, reminder.completed);
  const Icon = getCategoryIcon(reminder.category);
  const variant = getCategoryVariant(reminder.category);

  return (
    <div className={`reminder-item hover-lift ${reminder.completed ? 'reminder-completed' : ''}`}>
      {/* Checkbox Button */}
      <button
        type="button"
        className={`reminder-checkbox ${reminder.completed ? 'checkbox-checked' : ''}`}
        onClick={() => onToggle(reminder)}
        title={reminder.completed ? 'Mark as pending' : 'Mark as completed'}
        aria-label={reminder.completed ? 'Mark as pending' : 'Mark as completed'}
      >
        {reminder.completed && <Check size={16} strokeWidth={3} />}
      </button>

      {/* Reminder Details */}
      <div className="reminder-body">
        <div className="reminder-main-row">
          <span className={`reminder-title ${reminder.completed ? 'text-strikethrough' : ''}`}>
            {reminder.title}
          </span>
          <Badge variant={variant} icon={Icon}>
            {reminder.category || 'General'}
          </Badge>
        </div>

        <div className="reminder-meta-row">
          <Link to={`/pets/${reminder.petId}`} className="reminder-pet-link">
            🐾 {reminder.petName || 'Pet'}
          </Link>
          <span className="meta-dot">•</span>
          <div className="reminder-date-item">
            <Calendar size={13} className="inline-icon text-forest" />
            <span>{formatDate(reminder.dueDate)}</span>
          </div>
          {reminder.time && (
            <div className="reminder-date-item">
              <Clock size={13} className="inline-icon text-forest" />
              <span>{formatTime(reminder.time)}</span>
            </div>
          )}
          <span className={`due-status-pill due-status-${status.variant}`}>
            {status.label}
          </span>
        </div>

        {reminder.notes && (
          <p className="reminder-notes-text">
            📝 {reminder.notes}
          </p>
        )}
      </div>

      {/* Action Buttons */}
      <div className="reminder-actions">
        <button 
          className="icon-btn" 
          onClick={() => onEdit(reminder)} 
          title="Edit reminder"
          aria-label="Edit reminder"
        >
          <Edit3 size={15} />
        </button>
        <button 
          className="icon-btn icon-btn-danger" 
          onClick={() => onDelete(reminder)} 
          title="Delete reminder"
          aria-label="Delete reminder"
        >
          <Trash2 size={15} />
        </button>
      </div>
    </div>
  );
}
