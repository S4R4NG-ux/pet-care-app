import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, UserCheck, Edit3, Trash2, Shield, Activity, Pill, Stethoscope, Scissors, Heart } from 'lucide-react';
import Badge from '../common/Badge';
import { formatDate } from '../appointments/AppointmentCard';


function getRecordIcon(type) {
  switch ((type || '').toLowerCase()) {
    case 'vaccination': return Shield;
    case 'medication': return Pill;
    case 'checkup': return Stethoscope;
    case 'treatment': return Activity;
    case 'surgery': return Scissors;
    default: return Heart;
  }
}

function getRecordVariant(type) {
  switch ((type || '').toLowerCase()) {
    case 'vaccination': return 'forest';
    case 'medication': return 'blue';
    case 'checkup': return 'teal';
    case 'treatment': return 'yellow';
    case 'surgery': return 'coral';
    default: return 'default';
  }
}


export default function CareRecordCard({ record, onEdit, onDelete }) {
  const Icon = getRecordIcon(record.recordType);
  const variant = getRecordVariant(record.recordType);

  return (
    <div className="care-record-card hover-lift">
      <div className="care-record-header">
        <div className="care-record-title-area">
          <div className={`record-type-icon-box bg-${variant}`}>
            <Icon size={20} />
          </div>
          <div>
            <h3 className="care-record-title">{record.title}</h3>
            <div className="care-record-meta">
              <Link to={`/pets/${record.petId}`} className="record-pet-link">
                🐾 {record.petName || 'Pet'}
              </Link>
              <span className="meta-dot">•</span>
              <Badge variant={variant}>{record.recordType}</Badge>
            </div>
          </div>
        </div>

        <div className="care-record-actions">
          <button 
            className="icon-btn" 
            onClick={() => onEdit(record)} 
            title="Edit record"
            aria-label="Edit record"
          >
            <Edit3 size={15} />
          </button>
          <button 
            className="icon-btn icon-btn-danger" 
            onClick={() => onDelete(record)} 
            title="Delete record"
            aria-label="Delete record"
          >
            <Trash2 size={15} />
          </button>
        </div>
      </div>

      <div className="care-record-body">
        <div className="care-record-info-grid">
          <div className="info-item">
            <Calendar size={14} className="text-forest info-icon" />
            <span>{formatDate(record.date)}</span>
          </div>
          {record.veterinarian && (
            <div className="info-item">
              <UserCheck size={14} className="text-forest info-icon" />
              <span>{record.veterinarian}</span>
            </div>
          )}
        </div>

        {record.notes && (
          <div className="care-record-notes">
            <p>{record.notes}</p>
          </div>
        )}
      </div>
    </div>
  );
}
