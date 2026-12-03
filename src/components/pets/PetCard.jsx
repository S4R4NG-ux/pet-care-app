import React from 'react';
import { Link } from 'react-router-dom';
import { Edit3, Trash2, Calendar, Weight, AlertCircle, ArrowRight } from 'lucide-react';
import Badge from '../common/Badge';


export function calculateAge(birthDateString) {
  if (!birthDateString) return 'Unknown age';
  const birthDate = new Date(birthDateString);
  const now = new Date();
  
  let years = now.getFullYear() - birthDate.getFullYear();
  let months = now.getMonth() - birthDate.getMonth();
  
  if (months < 0 || (months === 0 && now.getDate() < birthDate.getDate())) {
    years--;
    months += 12;
  }
  
  if (years > 0) {
    return `${years} yr${years > 1 ? 's' : ''}${months > 0 ? ` ${months} mo` : ''}`;
  }
  return `${Math.max(1, months)} mo${months > 1 ? 's' : ''}`;
}


export function getSpeciesEmoji(species) {
  switch ((species || '').toLowerCase()) {
    case 'dog': return '🐕';
    case 'cat': return '🐈';
    case 'rabbit': return '🐇';
    case 'bird': return '🦜';
    case 'fish': return '🐠';
    case 'hamster': return '🐹';
    default: return '🐾';
  }
}


export default function PetCard({ pet, onEdit, onDelete }) {
  const age = calculateAge(pet.birthDate);
  const speciesEmoji = getSpeciesEmoji(pet.species);

 
  const defaultPhoto = "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=800&q=80";

  return (
    <div className="pet-card hover-lift">
      <div className="pet-card-image-wrapper">
        <img 
          src={pet.photo || defaultPhoto} 
          alt={pet.name} 
          className="pet-card-img"
          onError={(e) => { e.target.src = defaultPhoto; }}
        />
        <div className="pet-card-species-badge">
          <span className="species-emoji">{speciesEmoji}</span>
          <span className="species-text">{pet.species}</span>
        </div>
        {pet.gender && (
          <div className="pet-card-gender-badge">
            {pet.gender === 'Male' ? '♂' : '♀'} {pet.gender}
          </div>
        )}
      </div>

      <div className="pet-card-content">
        <div className="pet-card-header">
          <div>
            <h3 className="pet-card-name">{pet.name}</h3>
            <p className="pet-card-breed">{pet.breed || 'Mixed Breed'}</p>
          </div>
          <div className="pet-card-actions">
            <button 
              className="icon-btn" 
              onClick={() => onEdit(pet)} 
              title={`Edit ${pet.name}`}
              aria-label={`Edit ${pet.name}`}
            >
              <Edit3 size={16} />
            </button>
            <button 
              className="icon-btn icon-btn-danger" 
              onClick={() => onDelete(pet)} 
              title={`Delete ${pet.name}`}
              aria-label={`Delete ${pet.name}`}
            >
              <Trash2 size={16} />
            </button>
          </div>
        </div>

        
        <div className="pet-card-stats">
          <div className="pet-stat-item">
            <Calendar size={14} className="stat-icon" />
            <span>{age}</span>
          </div>
          {pet.weight && (
            <div className="pet-stat-item">
              <Weight size={14} className="stat-icon" />
              <span>{pet.weight} {pet.weightUnit || 'kg'}</span>
            </div>
          )}
        </div>

       
        {pet.allergies && pet.allergies.toLowerCase() !== 'none' && pet.allergies.toLowerCase() !== 'none known' && (
          <div className="pet-allergy-alert">
            <AlertCircle size={13} className="text-coral" />
            <span>Allergies: {pet.allergies}</span>
          </div>
        )}

        <Link to={`/pets/${pet.id}`} className="pet-card-footer-link">
          <span>View Care Profile</span>
          <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
}
