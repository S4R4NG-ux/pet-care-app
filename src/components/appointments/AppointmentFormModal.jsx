import React, { useState, useEffect } from 'react';
import Modal from '../common/Modal';

const INITIAL_APPOINTMENT_STATE = {
  petId: '',
  petName: '',
  date: '',
  time: '10:00',
  type: 'Checkup',
  provider: '',
  status: 'Scheduled',
  notes: ''
};

const APPOINTMENT_TYPES = [
  'Checkup',
  'Vaccination',
  'Grooming',
  'Dental',
  'Surgery',
  'Emergency',
  'Training',
  'Other'
];


export default function AppointmentFormModal({ 
  isOpen, 
  onClose, 
  onSave, 
  appointmentToEdit = null, 
  pets = [], 
  defaultPetId = '' 
}) {
  const [formData, setFormData] = useState(INITIAL_APPOINTMENT_STATE);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (appointmentToEdit) {
      setFormData({
        ...INITIAL_APPOINTMENT_STATE,
        ...appointmentToEdit
      });
    } else {
      
      const targetPetId = defaultPetId || (pets.length > 0 ? pets[0].id : '');
      const selectedPet = pets.find((p) => p.id === targetPetId);
      
   
      const today = new Date().toISOString().split('T')[0];

      setFormData({
        ...INITIAL_APPOINTMENT_STATE,
        petId: targetPetId,
        petName: selectedPet ? selectedPet.name : '',
        date: today,
        time: '10:00',
        type: 'Checkup',
        status: 'Scheduled'
      });
    }
    setErrors({});
  }, [appointmentToEdit, defaultPetId, pets, isOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    if (name === 'petId') {
      const selectedPet = pets.find((p) => p.id === value);
      setFormData((prev) => ({
        ...prev,
        petId: value,
        petName: selectedPet ? selectedPet.name : ''
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value
      }));
    }

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.petId) newErrors.petId = 'Please select a pet';
    if (!formData.date) newErrors.date = 'Appointment date is required';
    if (!formData.provider.trim()) newErrors.provider = 'Clinic / Provider name is required';
    if (!formData.type) newErrors.type = 'Please select appointment type';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      await onSave(formData);
      onClose();
    } catch (err) {
      setErrors({ form: err.message || 'Failed to save appointment' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={appointmentToEdit ? '📅 Edit Appointment' : '📅 Schedule Appointment'}
      subtitle={appointmentToEdit ? 'Update appointment information' : 'Book a vet visit, grooming session, or checkup'}
      maxWidth="600px"
    >
      <form onSubmit={handleSubmit} className="form-layout">
        {errors.form && <div className="form-error-banner">{errors.form}</div>}

       
        <div className="form-group">
          <label className="form-label" htmlFor="apt-pet">
            Select Pet <span className="required-star">*</span>
          </label>
          <select
            id="apt-pet"
            name="petId"
            className={`form-select ${errors.petId ? 'input-error' : ''}`}
            value={formData.petId}
            onChange={handleChange}
          >
            <option value="">-- Choose a pet --</option>
            {pets.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} ({p.species} • {p.breed})
              </option>
            ))}
          </select>
          {errors.petId && <span className="field-error">{errors.petId}</span>}
        </div>

        
        <div className="form-row">
          <div className="form-group">
            <label className="form-label" htmlFor="apt-date">
              Date <span className="required-star">*</span>
            </label>
            <input
              id="apt-date"
              name="date"
              type="date"
              className={`form-input ${errors.date ? 'input-error' : ''}`}
              value={formData.date}
              onChange={handleChange}
            />
            {errors.date && <span className="field-error">{errors.date}</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="apt-time">Time</label>
            <input
              id="apt-time"
              name="time"
              type="time"
              className="form-input"
              value={formData.time}
              onChange={handleChange}
            />
          </div>
        </div>

       
        <div className="form-row">
          <div className="form-group">
            <label className="form-label" htmlFor="apt-type">
              Appointment Type <span className="required-star">*</span>
            </label>
            <select
              id="apt-type"
              name="type"
              className="form-select"
              value={formData.type}
              onChange={handleChange}
            >
              {APPOINTMENT_TYPES.map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="apt-status">Status</label>
            <select
              id="apt-status"
              name="status"
              className="form-select"
              value={formData.status}
              onChange={handleChange}
            >
              <option value="Scheduled">Scheduled</option>
              <option value="Completed">Completed</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>
        </div>

       
        <div className="form-group">
          <label className="form-label" htmlFor="apt-provider">
            Clinic / Provider / Doctor <span className="required-star">*</span>
          </label>
          <input
            id="apt-provider"
            name="provider"
            type="text"
            className={`form-input ${errors.provider ? 'input-error' : ''}`}
            placeholder="e.g. Paws & Whiskers Vet Clinic - Dr. Emily Ross"
            value={formData.provider}
            onChange={handleChange}
          />
          {errors.provider && <span className="field-error">{errors.provider}</span>}
        </div>

       
        <div className="form-group">
          <label className="form-label" htmlFor="apt-notes">Appointment Purpose & Notes</label>
          <textarea
            id="apt-notes"
            name="notes"
            rows="3"
            className="form-textarea"
            placeholder="Reason for visit, symptoms to discuss, pre-visit instructions, etc."
            value={formData.notes}
            onChange={handleChange}
          />
        </div>

       
        <div className="modal-actions">
          <button type="button" className="btn btn-secondary" onClick={onClose} disabled={isSubmitting}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
            {isSubmitting ? 'Saving...' : appointmentToEdit ? 'Save Changes' : '📅 Schedule Appointment'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
