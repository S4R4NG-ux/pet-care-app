import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ToastProvider, useToast } from './context/ToastContext';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import Dashboard from './pages/Dashboard';
import PetsList from './pages/PetsList';
import PetDetail from './pages/PetDetail';
import AppointmentsList from './pages/AppointmentsList';
import CareRecordsList from './pages/CareRecordsList';
import RemindersList from './pages/RemindersList';
import Profile from './pages/Profile';
import Login from './pages/Login';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import AdminRoute from './components/admin/AdminRoute';
import NotFound from './pages/NotFound';


import PetFormModal from './components/pets/PetFormModal';
import AppointmentFormModal from './components/appointments/AppointmentFormModal';
import CareRecordFormModal from './components/care/CareRecordFormModal';
import ReminderFormModal from './components/reminders/ReminderFormModal';

import { 
  getPets, 
  createPet, 
  createAppointment, 
  createCareRecord, 
  createReminder 
} from './services/api';

import './App.css';


function AppContent() {
  const toast = useToast();
  const [pets, setPets] = useState([]);

 
  const [isPetModalOpen, setIsPetModalOpen] = useState(false);
  const [isAptModalOpen, setIsAptModalOpen] = useState(false);
  const [isRecordModalOpen, setIsRecordModalOpen] = useState(false);
  const [isReminderModalOpen, setIsReminderModalOpen] = useState(false);

 
  const refreshPets = async () => {
    try {
      const data = await getPets();
      setPets(data || []);
    } catch {
      
    }
  };

  useEffect(() => {
    refreshPets();
  }, []);

 
  const handleQuickAddPet = async (petData) => {
    try {
      const created = await createPet(petData);
      setPets((prev) => [created, ...prev]);
      toast.success(`Welcome ${created.name}! 🐾`);
      
      window.location.reload();
    } catch (err) {
      toast.error('Failed to create pet.');
    }
  };

  const handleQuickAddAppointment = async (aptData) => {
    try {
      await createAppointment(aptData);
      toast.success(`Appointment scheduled for ${aptData.petName}! 📅`);
      window.location.reload();
    } catch (err) {
      toast.error('Failed to schedule appointment.');
    }
  };

  const handleQuickAddRecord = async (recordData) => {
    try {
      await createCareRecord(recordData);
      toast.success(`Care record logged for ${recordData.petName}! 🩺`);
      window.location.reload();
    } catch (err) {
      toast.error('Failed to log care record.');
    }
  };

  const handleQuickAddReminder = async (reminderData) => {
    try {
      await createReminder(reminderData);
      toast.success(`Reminder set for ${reminderData.petName}! ⏰`);
      window.location.reload();
    } catch (err) {
      toast.error('Failed to set reminder.');
    }
  };

  return (
    <div className="app-shell">
      
      <Navbar
        onQuickAddPet={() => setIsPetModalOpen(true)}
        onQuickAddAppointment={() => {
          refreshPets();
          setIsAptModalOpen(true);
        }}
        onQuickAddRecord={() => {
          refreshPets();
          setIsRecordModalOpen(true);
        }}
        onQuickAddReminder={() => {
          refreshPets();
          setIsReminderModalOpen(true);
        }}
      />

     
      <main className="main-content">
        <Routes>
          <Route
            path="/"
            element={
              <Dashboard
                onQuickAddPet={() => setIsPetModalOpen(true)}
                onQuickAddAppointment={() => {
                  refreshPets();
                  setIsAptModalOpen(true);
                }}
                onQuickAddRecord={() => {
                  refreshPets();
                  setIsRecordModalOpen(true);
                }}
                onQuickAddReminder={() => {
                  refreshPets();
                  setIsReminderModalOpen(true);
                }}
              />
            }
          />
          <Route path="/pets" element={<PetsList />} />
          <Route path="/pets/:id" element={<PetDetail />} />
          <Route path="/appointments" element={<AppointmentsList />} />
          <Route path="/care-records" element={<CareRecordsList />} />
          <Route path="/reminders" element={<RemindersList />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Login />} />
          
       
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route
            path="/admin"
            element={
              <AdminRoute>
                <AdminDashboard
                  onQuickAddPet={() => setIsPetModalOpen(true)}
                  onQuickAddAppointment={() => {
                    refreshPets();
                    setIsAptModalOpen(true);
                  }}
                  onQuickAddRecord={() => {
                    refreshPets();
                    setIsRecordModalOpen(true);
                  }}
                  onQuickAddReminder={() => {
                    refreshPets();
                    setIsReminderModalOpen(true);
                  }}
                />
              </AdminRoute>
            }
          />
          <Route
            path="/admin/dashboard"
            element={
              <AdminRoute>
                <AdminDashboard
                  onQuickAddPet={() => setIsPetModalOpen(true)}
                  onQuickAddAppointment={() => {
                    refreshPets();
                    setIsAptModalOpen(true);
                  }}
                  onQuickAddRecord={() => {
                    refreshPets();
                    setIsRecordModalOpen(true);
                  }}
                  onQuickAddReminder={() => {
                    refreshPets();
                    setIsReminderModalOpen(true);
                  }}
                />
              </AdminRoute>
            }
          />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

     
      <Footer />

      
      <PetFormModal
        isOpen={isPetModalOpen}
        onClose={() => setIsPetModalOpen(false)}
        onSave={handleQuickAddPet}
      />

      <AppointmentFormModal
        isOpen={isAptModalOpen}
        onClose={() => setIsAptModalOpen(false)}
        onSave={handleQuickAddAppointment}
        pets={pets}
      />

      <CareRecordFormModal
        isOpen={isRecordModalOpen}
        onClose={() => setIsRecordModalOpen(false)}
        onSave={handleQuickAddRecord}
        pets={pets}
      />

      <ReminderFormModal
        isOpen={isReminderModalOpen}
        onClose={() => setIsReminderModalOpen(false)}
        onSave={handleQuickAddReminder}
        pets={pets}
      />
    </div>
  );
}


export default function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <AuthProvider>
          <AppContent />
        </AuthProvider>
      </ToastProvider>
    </BrowserRouter>
  );
}
