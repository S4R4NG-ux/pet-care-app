import React, { useState, useEffect } from 'react';
import Modal from '../common/Modal';
import { Sparkles } from 'lucide-react';

const INITIAL_PET_STATE = {
  name: '',
  species: 'Dog',
  breed: '',
  birthDate: '',
  gender: 'Male',
  weight: '',
  weightUnit: 'kg',
  photo: '',
  allergies: '',
  microchipId: '',
  notes: ''
};


const PHOTO_SUGGESTIONS = {
  Dog: [
    'https://imgs.search.brave.com/As0a7NS8b1wfWhGtY0gkXBn8L1ZA9FgJpuQ-xLUrHNk/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9jZG4u/cGl4YWJheS5jb20v/cGhvdG8vMjAxOS8w/My8yMy8wNS8xNS9z/Y2hhZmVyLWRvZy00/MDc0Njk5XzY0MC5q/cGc',
    'https://imgs.search.brave.com/b0xdZHQd8mIu4RIN8rKmbq_RmxigmUIBUNHEOU3bOtc/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wMDcv/NDE2LzYwNy9zbWFs/bC9zaWJlcmlhbi1o/dXNreS1kb2dzLWlu/LXRoYWlsYW5kLWZy/ZWUtcGhvdG8uanBn',
    'https://imgs.search.brave.com/r17nXlv7ogaDwUohd_YnfHwAdE6cLHStRWoatCK5DBw/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9hLXot/YW5pbWFscy5jb20v/bWVkaWEvMjAyMS8x/MC9UeXBlcy1vZi1C/aWctRG9ncy1HcmVh/dC1EYW5lLTEwMjR4/NTM1LmpwZw',
    'https://imgs.search.brave.com/jxwA-D7Hubj6EbJHHr_4ywQJdhUcJVXBexnJYYS2Dyo/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9jZG4t/cHJkLmNvbnRlbnQu/bWV0YW1vcnBob3Np/cy5jb20vd3AtY29u/dGVudC91cGxvYWRz/L3NpdGVzLzIvMjAy/MC8xMS9zaHV0dGVy/c3RvY2tfMTY4Mjcy/MjkyNC0yLmpwZw'
  ],
  Cat: [
    'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&w=800&q=80'
  ],
  Rabbit: [
    'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1535241749838-299277b6305f?auto=format&fit=crop&w=800&q=80'
  ],
  Bird: [
    'https://images.unsplash.com/photo-1552728089-57bdde30beb3?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1522858547137-f1dcec554f55?auto=format&fit=crop&w=800&q=80'
  ],
  Other: [
    'https://images.unsplash.com/photo-1425082661705-1834bfd09dca?auto=format&fit=crop&w=800&q=80'
  ]
};


export default function PetFormModal({ isOpen, onClose, onSave, petToEdit = null }) {
  const [formData, setFormData] = useState(INITIAL_PET_STATE);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (petToEdit) {
      setFormData({
        ...INITIAL_PET_STATE,
        ...petToEdit
      });
    } else {
     
      const defaultPhotos = PHOTO_SUGGESTIONS['Dog'];
      setFormData({
        ...INITIAL_PET_STATE,
        photo: defaultPhotos[Math.floor(Math.random() * defaultPhotos.length)]
      });
    }
    setErrors({});
  }, [petToEdit, isOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));

   
    if (name === 'species' && !petToEdit) {
      const suggestions = PHOTO_SUGGESTIONS[value] || PHOTO_SUGGESTIONS['Other'];
      setFormData((prev) => ({
        ...prev,
        species: value,
        photo: suggestions[0]
      }));
    }

    
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSelectSamplePhoto = (url) => {
    setFormData((prev) => ({ ...prev, photo: url }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Pet name is required';
    if (!formData.species.trim()) newErrors.species = 'Please select a species';
    if (!formData.breed.trim()) newErrors.breed = 'Breed is required (or write Mixed)';
    if (formData.weight && isNaN(Number(formData.weight))) {
      newErrors.weight = 'Weight must be a valid number';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      const formattedData = {
        ...formData,
        weight: formData.weight ? parseFloat(formData.weight) : ''
      };
      await onSave(formattedData);
      onClose();
    } catch (err) {
      setErrors({ form: err.message || 'Failed to save pet details' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const speciesOptions = ['Dog', 'Cat', 'Rabbit', 'Bird', 'Fish', 'Hamster', 'Reptile', 'Other'];
  const suggestedPhotos = PHOTO_SUGGESTIONS[formData.species] || PHOTO_SUGGESTIONS['Other'];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={petToEdit ? `Edit ${petToEdit.name}'s Profile` : '🐾 Add a New Pet'}
      subtitle={petToEdit ? 'Update your pet information below' : 'Fill in the details to start managing your pet'}
      maxWidth="680px"
    >
      <form onSubmit={handleSubmit} className="form-layout">
        {errors.form && <div className="form-error-banner">{errors.form}</div>}

        {/* Row 1: Name and Species */}
        <div className="form-row">
          <div className="form-group">
            <label className="form-label" htmlFor="pet-name">
              Pet Name <span className="required-star">*</span>
            </label>
            <input
              id="pet-name"
              name="name"
              type="text"
              className={`form-input ${errors.name ? 'input-error' : ''}`}
              placeholder="e.g. Milo, Luna, Bella"
              value={formData.name}
              onChange={handleChange}
            />
            {errors.name && <span className="field-error">{errors.name}</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="pet-species">
              Species <span className="required-star">*</span>
            </label>
            <select
              id="pet-species"
              name="species"
              className="form-select"
              value={formData.species}
              onChange={handleChange}
            >
              {speciesOptions.map((sp) => (
                <option key={sp} value={sp}>{sp}</option>
              ))}
            </select>
          </div>
        </div>

        
        <div className="form-row">
          <div className="form-group">
            <label className="form-label" htmlFor="pet-breed">
              Breed <span className="required-star">*</span>
            </label>
            <input
              id="pet-breed"
              name="breed"
              type="text"
              className={`form-input ${errors.breed ? 'input-error' : ''}`}
              placeholder="e.g. Golden Retriever, Siamese, Mixed"
              value={formData.breed}
              onChange={handleChange}
            />
            {errors.breed && <span className="field-error">{errors.breed}</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="pet-gender">Gender</label>
            <select
              id="pet-gender"
              name="gender"
              className="form-select"
              value={formData.gender}
              onChange={handleChange}
            >
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Unknown">Unknown</option>
            </select>
          </div>
        </div>

       
        <div className="form-row">
          <div className="form-group">
            <label className="form-label" htmlFor="pet-birthDate">Birth Date / Adoption Date</label>
            <input
              id="pet-birthDate"
              name="birthDate"
              type="date"
              className="form-input"
              value={formData.birthDate}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="pet-weight">Weight & Unit</label>
            <div className="input-group">
              <input
                id="pet-weight"
                name="weight"
                type="number"
                step="0.1"
                min="0"
                className={`form-input ${errors.weight ? 'input-error' : ''}`}
                placeholder="e.g. 14.5"
                value={formData.weight}
                onChange={handleChange}
              />
              <select
                name="weightUnit"
                className="form-select input-group-select"
                value={formData.weightUnit}
                onChange={handleChange}
              >
                <option value="kg">kg</option>
                <option value="lbs">lbs</option>
                <option value="g">g</option>
              </select>
            </div>
            {errors.weight && <span className="field-error">{errors.weight}</span>}
          </div>
        </div>

       
        <div className="form-group">
          <label className="form-label" htmlFor="pet-photo">Photo Image URL</label>
          <input
            id="pet-photo"
            name="photo"
            type="url"
            className="form-input"
            placeholder="https://example.com/pet.jpg"
            value={formData.photo}
            onChange={handleChange}
          />
          <div className="photo-suggestions-bar">
            <span className="suggestion-label"><Sparkles size={12} /> Or pick a sample photo:</span>
            <div className="photo-thumbnails">
              {suggestedPhotos.map((url, idx) => (
                <img
                  key={idx}
                  src={url}
                  alt="Sample option"
                  className={`photo-thumb ${formData.photo === url ? 'photo-thumb-active' : ''}`}
                  onClick={() => handleSelectSamplePhoto(url)}
                />
              ))}
            </div>
          </div>
        </div>

       
        <div className="form-row">
          <div className="form-group">
            <label className="form-label" htmlFor="pet-allergies">Known Allergies / Sensitivities</label>
            <input
              id="pet-allergies"
              name="allergies"
              type="text"
              className="form-input"
              placeholder="e.g. Chicken, Beef, Fleas, None"
              value={formData.allergies}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="pet-microchip">Microchip ID</label>
            <input
              id="pet-microchip"
              name="microchipId"
              type="text"
              className="form-input"
              placeholder="e.g. 985141002847291"
              value={formData.microchipId}
              onChange={handleChange}
            />
          </div>
        </div>

       
        <div className="form-group">
          <label className="form-label" htmlFor="pet-notes">Special Care Notes & Personality</label>
          <textarea
            id="pet-notes"
            name="notes"
            rows="3"
            className="form-textarea"
            placeholder="Favorite games, behavioral quirks, dietary requirements, etc."
            value={formData.notes}
            onChange={handleChange}
          />
        </div>

        
        <div className="modal-actions">
          <button type="button" className="btn btn-secondary" onClick={onClose} disabled={isSubmitting}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
            {isSubmitting ? 'Saving...' : petToEdit ? 'Save Changes' : '🐾 Add Pet'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
