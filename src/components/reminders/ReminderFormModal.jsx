import React, { useState, useEffect } from 'react';
import Modal from '../common/Modal';

const INITIAL_REMINDER_STATE = {
  petId: '',
  petName: '',
  title: '',
  dueDate: '',
  time: '09:00',
  category: 'Medication',
  completed: false,
  notes: ''
};

const REMINDER_CATEGORIES = [
  'Medication',
  'Feeding',
  'Vaccination',
  'Appointment',
  'Grooming',
  'Flea & Tick',
  'Exercise',
  'Other'
];

/**
 * 🐾 Reminder Form Modal (Create / Edit)
 */
export default function ReminderFormModal({
  isOpen,
  onClose,
  onSave,
  reminderToEdit = null,
  pets = [],
  defaultPetId = ''
}) {
  const [formData, setFormData] = useState(INITIAL_REMINDER_STATE);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (reminderToEdit) {
      setFormData({
        ...INITIAL_REMINDER_STATE,
        ...reminderToEdit
      });
    } else {
      const targetPetId = defaultPetId || (pets.length > 0 ? pets[0].id : '');
      const selectedPet = pets.find((p) => p.id === targetPetId);
      const today = new Date().toISOString().split('T')[0];

      setFormData({
        ...INITIAL_REMINDER_STATE,
        petId: targetPetId,
        petName: selectedPet ? selectedPet.name : '',
        dueDate: today,
        time: '09:00',
        category: 'Medication',
        completed: false
      });
    }
    setErrors({});
  }, [reminderToEdit, defaultPetId, pets, isOpen]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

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
        [name]: type === 'checkbox' ? checked : value
      }));
    }

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.petId) newErrors.petId = 'Please select a pet';
    if (!formData.title.trim()) newErrors.title = 'Reminder task title is required';
    if (!formData.dueDate) newErrors.dueDate = 'Due date is required';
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
      setErrors({ form: err.message || 'Failed to save reminder' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={reminderToEdit ? '⏰ Edit Reminder' : '⏰ Create a New Reminder'}
      subtitle={reminderToEdit ? 'Update reminder details' : 'Keep track of daily medications, meals, flea drops and care'}
      maxWidth="580px"
    >
      <form onSubmit={handleSubmit} className="form-layout">
        {errors.form && <div className="form-error-banner">{errors.form}</div>}

        {/* Pet Selector */}
        <div className="form-group">
          <label className="form-label" htmlFor="rem-pet">
            Select Pet <span className="required-star">*</span>
          </label>
          <select
            id="rem-pet"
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

        {/* Reminder Title */}
        <div className="form-group">
          <label className="form-label" htmlFor="rem-title">
            Reminder Title <span className="required-star">*</span>
          </label>
          <input
            id="rem-title"
            name="title"
            type="text"
            className={`form-input ${errors.title ? 'input-error' : ''}`}
            placeholder="e.g. Heartworm Chew, 6:00 PM Dinner, Ear Drops"
            value={formData.title}
            onChange={handleChange}
          />
          {errors.title && <span className="field-error">{errors.title}</span>}
        </div>

        {/* Category & Due Date */}
        <div className="form-row">
          <div className="form-group">
            <label className="form-label" htmlFor="rem-category">Category</label>
            <select
              id="rem-category"
              name="category"
              className="form-select"
              value={formData.category}
              onChange={handleChange}
            >
              {REMINDER_CATEGORIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="rem-dueDate">
              Due Date <span className="required-star">*</span>
            </label>
            <input
              id="rem-dueDate"
              name="dueDate"
              type="date"
              className={`form-input ${errors.dueDate ? 'input-error' : ''}`}
              value={formData.dueDate}
              onChange={handleChange}
            />
            {errors.dueDate && <span className="field-error">{errors.dueDate}</span>}
          </div>
        </div>

        {/* Time */}
        <div className="form-group">
          <label className="form-label" htmlFor="rem-time">Time</label>
          <input
            id="rem-time"
            name="time"
            type="time"
            className="form-input"
            value={formData.time}
            onChange={handleChange}
          />
        </div>

        {/* Notes */}
        <div className="form-group">
          <label className="form-label" htmlFor="rem-notes">Instructions & Notes</label>
          <textarea
            id="rem-notes"
            name="notes"
            rows="2"
            className="form-textarea"
            placeholder="Give with wet food, double check water bowl, etc."
            value={formData.notes}
            onChange={handleChange}
          />
        </div>

        {/* Completion Checkbox for Edit */}
        {reminderToEdit && (
          <div className="form-group form-checkbox-group">
            <label className="checkbox-label">
              <input
                type="checkbox"
                name="completed"
                checked={formData.completed}
                onChange={handleChange}
              />
              <span>Mark this reminder as already completed</span>
            </label>
          </div>
        )}

        {/* Actions */}
        <div className="modal-actions">
          <button type="button" className="btn btn-secondary" onClick={onClose} disabled={isSubmitting}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
            {isSubmitting ? 'Saving...' : reminderToEdit ? 'Save Changes' : '⏰ Set Reminder'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
