
export const API_BASE_URL = 'http://localhost:5000';


async function apiRequest(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const defaultHeaders = {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  };

  const config = {
    ...options,
    headers: {
      ...defaultHeaders,
      ...options.headers,
    },
  };

  try {
    const response = await fetch(url, config);

    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }

    
    if (response.status === 204) {
      return true;
    }

    return await response.json();
  } catch (error) {
    console.warn(`[API Network Notice]: Could not reach ${url}.`, error.message);
    throw error;
  }
}


export async function getPets() {
  return await apiRequest('/pets');
}


export async function getPetById(id) {
  return await apiRequest(`/pets/${id}`);
}


export async function createPet(petData) {
  const newPet = {
    ...petData,
    id: petData.id || `pet-${Date.now()}`
  };
  return await apiRequest('/pets', {
    method: 'POST',
    body: JSON.stringify(newPet),
  });
}


export async function updatePet(id, petData) {
  return await apiRequest(`/pets/${id}`, {
    method: 'PUT',
    body: JSON.stringify(petData),
  });
}


export async function deletePet(id) {
  return await apiRequest(`/pets/${id}`, {
    method: 'DELETE',
  });
}



export async function getAppointments() {
  return await apiRequest('/appointments');
}


export async function getAppointmentsByPetId(petId) {
  return await apiRequest(`/appointments?petId=${petId}`);
}


export async function createAppointment(aptData) {
  const newAppointment = {
    ...aptData,
    id: aptData.id || `apt-${Date.now()}`
  };
  return await apiRequest('/appointments', {
    method: 'POST',
    body: JSON.stringify(newAppointment),
  });
}


export async function updateAppointment(id, aptData) {
  return await apiRequest(`/appointments/${id}`, {
    method: 'PUT',
    body: JSON.stringify(aptData),
  });
}


export async function deleteAppointment(id) {
  return await apiRequest(`/appointments/${id}`, {
    method: 'DELETE',
  });
}


export async function getCareRecords() {
  return await apiRequest('/careRecords');
}


export async function getCareRecordsByPetId(petId) {
  return await apiRequest(`/careRecords?petId=${petId}`);
}


export async function createCareRecord(recordData) {
  const newRecord = {
    ...recordData,
    id: recordData.id || `cr-${Date.now()}`
  };
  return await apiRequest('/careRecords', {
    method: 'POST',
    body: JSON.stringify(newRecord),
  });
}


export async function updateCareRecord(id, recordData) {
  return await apiRequest(`/careRecords/${id}`, {
    method: 'PUT',
    body: JSON.stringify(recordData),
  });
}


export async function deleteCareRecord(id) {
  return await apiRequest(`/careRecords/${id}`, {
    method: 'DELETE',
  });
}


export async function getReminders() {
  return await apiRequest('/reminders');
}

export async function getRemindersByPetId(petId) {
  return await apiRequest(`/reminders?petId=${petId}`);
}


export async function createReminder(remData) {
  const newReminder = {
    ...remData,
    id: remData.id || `rem-${Date.now()}`,
    completed: remData.completed || false,
  };
  return await apiRequest('/reminders', {
    method: 'POST',
    body: JSON.stringify(newReminder),
  });
}


export async function updateReminder(id, remData) {
  return await apiRequest(`/reminders/${id}`, {
    method: 'PUT',
    body: JSON.stringify(remData),
  });
}


export async function toggleReminderStatus(id, completed) {
  return await apiRequest(`/reminders/${id}`, {
    method: 'PATCH',
    body: JSON.stringify({ completed }),
  });
}


export async function deleteReminder(id) {
  return await apiRequest(`/reminders/${id}`, {
    method: 'DELETE',
  });
}
