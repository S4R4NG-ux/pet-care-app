import React, { useState, useEffect } from 'react';
import Modal from '../common/Modal';

const INITIAL_RECORD_STATE = {
  petId: '',
  petName: '',
  recordType: 'Vaccination',
  title: '',
  date: '',
  veterinarian: '',
  notes: ''
};

const RECORD_TYPES = [
  'Vaccination',
  'Medication',
  'Checkup',
  'Treatment',
  'Surgery',
  'Lab Test',
  'Other'
];

export default function CareRecordFormModal({
  isOpen,
  onClose,
  onSave,
  recordToEdit = null,
  pets = [],
  defaultPetId = ''
}) {
  const [formData, setFormData] = useState(INITIAL_RECORD_STATE);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (recordToEdit) {
      setFormData({
        ...INITIAL_RECORD_STATE,
        ...recordToEdit
      });
    } else {
      const targetPetId = defaultPetId || (pets.length > 0 ? pets[0].id : '');
      const selectedPet = pets.find((p) => p.id === targetPetId);
      const today = new Date().toISOString().split('T')[0];

      setFormData({
        ...INITIAL_RECORD_STATE,
        petId: targetPetId,
        petName: selectedPet ? selectedPet.name : '',
        recordType: 'Vaccination',
        date: today
      });
    }
    setErrors({});
  }, [recordToEdit, defaultPetId, pets, isOpen]);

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
    if (!formData.title.trim()) newErrors.title = 'Record title or vaccine name is required';
    if (!formData.recordType) newErrors.recordType = 'Please select a record type';
    if (!formData.date) newErrors.date = 'Record date is required';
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
      setErrors({ form: err.message || 'Failed to save care record' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={recordToEdit ? '🩺 Edit Care Record' : '🩺 Log Care & Health Record'}
      subtitle={recordToEdit ? 'Update medical history entry' : 'Log a vaccine, treatment, medication or checkup'}
      maxWidth="600px"
    >
      <form onSubmit={handleSubmit} className="form-layout">
        {errors.form && <div className="form-error-banner">{errors.form}</div>}

      
        <div className="form-group">
          <label className="form-label" htmlFor="rec-pet">
            Select Pet <span className="required-star">*</span>
          </label>
          <select
            id="rec-pet"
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
            <label className="form-label" htmlFor="rec-type">
              Record Type <span className="required-star">*</span>
            </label>
            <select
              id="rec-type"
              name="recordType"
              className="form-select"
              value={formData.recordType}
              onChange={handleChange}
            >
              {RECORD_TYPES.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="rec-date">
              Date Administered <span className="required-star">*</span>
            </label>
            <input
              id="rec-date"
              name="date"
              type="date"
              className={`form-input ${errors.date ? 'input-error' : ''}`}
              value={formData.date}
              onChange={handleChange}
            />
            {errors.date && <span className="field-error">{errors.date}</span>}
          </div>
        </div>

        
        <div className="form-group">
          <label className="form-label" htmlFor="rec-title">
            Record Title / Procedure <span className="required-star">*</span>
          </label>
          <input
            id="rec-title"
            name="title"
            type="text"
            className={`form-input ${errors.title ? 'input-error' : ''}`}
            placeholder="e.g. Rabies 3-Year Booster, Annual Bloodwork, Antibiotic Course"
            value={formData.title}
            onChange={handleChange}
          />
          {errors.title && <span className="field-error">{errors.title}</span>}
        </div>

      
        <div className="form-group">
          <label className="form-label" htmlFor="rec-vet">Veterinarian / Clinic Name</label>
          <input
            id="rec-vet"
            name="veterinarian"
            type="text"
            className="form-input"
            placeholder="e.g. Dr. Emily Ross (Paws & Whiskers)"
            value={formData.veterinarian}
            onChange={handleChange}
          />
        </div>

        
        <div className="form-group">
          <label className="form-label" htmlFor="rec-notes">Clinical Notes, Dosages or Next Due Date</label>
          <textarea
            id="rec-notes"
            name="notes"
            rows="3"
            className="form-textarea"
            placeholder="Batch number, reaction observations, instructions, dosage, etc."
            value={formData.notes}
            onChange={handleChange}
          />
        </div>

       
        <div className="modal-actions">
          <button type="button" className="btn btn-secondary" onClick={onClose} disabled={isSubmitting}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
            {isSubmitting ? 'Saving...' : recordToEdit ? 'Save Changes' : '🩺 Log Record'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
