import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Heart, 
  Calendar, 
  Bell, 
  Shield, 
  Edit3, 
  Check, 
  X, 
  Camera, 
  Plus, 
  ExternalLink, 
  LogOut, 
  Building, 
  Activity, 
  AlertCircle,
  Clock,
  Sparkles,
  Lock,
  Smartphone,
  Save,
  Trash2,
  RefreshCw,
  Copy
} from 'lucide-react';
import { useAuth, DEMO_ACCOUNTS } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { getPets, getAppointments, getReminders } from '../services/api';
import { calculateAge, getSpeciesEmoji } from '../components/pets/PetCard';
import LoadingSpinner from '../components/common/LoadingSpinner';


const AVATAR_PRESETS = [
  'https://imgs.search.brave.com/fRlimzUV5hTYPirdsyrCuDdWKqjxjMC54sZzm-kbnfY/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvNTA5/NDMzODEvcGhvdG8v/bGEtY29ydW5hLXNw/YWluLXBvcnRyYWl0/LW9mLWFsZXNzYW5k/cm8tbmVzdGEtb2Yt/YWMtbWlsYW4tZHVy/aW5nLXRoZS11ZWZh/LWNoYW1waW9ucy1s/ZWFndWUtbWF0Y2gu/anBnP3M9NjEyeDYx/MiZ3PTAmaz0yMCZj/PVhzU2ZhRlNjSVVx/dUdpRTZLT1Y0aVJY/bjNvZnB1RW9IMUp3/ckotc05fR0E9',
  'https://imgs.search.brave.com/2MHLMhs96zhhZtJbmYM2IPpHjFNPGmKutKda5-t3WvU/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/c2h1dHRlcnN0b2Nr/LmNvbS9lZGl0b3Jp/YWwvaW1hZ2UtZWRp/dG9yaWFsL00wVDNV/NHo5TWNUYVkxMjNP/RGMwTVRrPS9sYW1p/bmUteWFtYWwtZHVy/aW5nLWNvcGEtZGVs/LXJleS1zZW1pLTQ0/MG53LTE1MTY4NDg0/ZXUuanBn',
  'https://imgs.search.brave.com/zS6p8POPY0j716Sf6K17Yslt1LFUBbLXUjBn2SEe2l0/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMjI0/NTM4MzgzMi9waG90/by9yaW8tZGUtamFu/ZWlyby1icmF6aWwt/bmV5bWFyLWpyLW9m/LXNhbnRvcy1zbWls/ZXMtcHJpb3ItdG8t/dGhlLW1hdGNoLWJl/dHdlZW4tZmxhbWVu/Z28tYW5kLmpwZz9z/PTYxMng2MTImdz0w/Jms9MjAmYz1jakUw/Tkp2U1BMeUNYLW82/cng4bXJBZ0FFUy0x/Nm1qOXFOVzV6ZzI3/MmdFPQ',
  'https://imgs.search.brave.com/Bp1v70RHX6Mu-DwKt0VksL1PE97nZwDjeZqucI-7H88/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9taXIt/czMtY2RuLWNmLmJl/aGFuY2UubmV0L3By/b2plY3RzLzQwNC8y/NDk0ODMyMTI4OTU0/NDMuWTNKdmNDd3hO/REF3TERFd09UVXNN/Q3d4T0RjLnBuZw',
  'https://imgs.search.brave.com/ToIylkQSjHxJaiBbKQMirFw5dO1ZFCnaEm2jJzAd-rY/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL00v/TVY1Qk1ETTVNemxs/TnpNdE4yUXhOaTAw/WVdKaUxUaGtOekF0/WXpJM1pXRTRNV1ps/TmpOa1hrRXlYa0Zx/Y0djQC5qcGc',
  'https://imgs.search.brave.com/2YTCAdOMUi_QcUSDDQIv1d73gzuTzWX1_Si8cDtbyYY/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWcu/b2x5bXBpY3MuY29t/L2ltYWdlcy9pbWFn/ZS9wcml2YXRlL3Rf/MS0xXzMwMC9mX2F1/dG8vcHJpbWFyeS9w/Y3hnd2hvd2Vxenpo/aXVxYndxdw',
];

export default function Profile() {
  const { user, updateProfile, updatePreference, logout } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('personal');
  const [isEditingPersonal, setIsEditingPersonal] = useState(false);
  const [isEditingVet, setIsEditingVet] = useState(false);
  const [avatarModalOpen, setAvatarModalOpen] = useState(false);
  const [customAvatarUrl, setCustomAvatarUrl] = useState('');

 
  const [pets, setPets] = useState([]);
  const [appointmentsCount, setAppointmentsCount] = useState(0);
  const [remindersCount, setRemindersCount] = useState(0);
  const [loadingData, setLoadingData] = useState(true);


  const [personalForm, setPersonalForm] = useState({
    name: '',
    email: '',
    phone: '',
    secondaryPhone: '',
    address: '',
    bio: '',
    role: '',
    emergencyName: '',
    emergencyPhone: '',
    emergencyRelation: '',
  });

  const [vetForm, setVetForm] = useState({
    primaryClinic: '',
    primaryDoctor: '',
    clinicPhone: '',
    emergencyHospital: '',
    emergencyPhone: '',
    insuranceProvider: '',
    policyNumber: '',
  });

  
  const [currentPass, setCurrentPass] = useState('');
  const [newPass, setNewPass] = useState('');
  const [confirmPass, setConfirmPass] = useState('');

  
  useEffect(() => {
    if (user) {
      setPersonalForm({
        name: user.name || '',
        email: user.email || '',
        phone: user.phone || '',
        secondaryPhone: user.secondaryPhone || '',
        address: user.address || '',
        bio: user.bio || '',
        role: user.role || 'Pet Parent & Guardian',
        emergencyName: user.emergencyContact?.name || '',
        emergencyPhone: user.emergencyContact?.phone || '',
        emergencyRelation: user.emergencyContact?.relation || '',
      });

      setVetForm({
        primaryClinic: user.vetNetwork?.primaryClinic || '',
        primaryDoctor: user.vetNetwork?.primaryDoctor || '',
        clinicPhone: user.vetNetwork?.clinicPhone || '',
        emergencyHospital: user.vetNetwork?.emergencyHospital || '',
        emergencyPhone: user.vetNetwork?.emergencyPhone || '',
        insuranceProvider: user.vetNetwork?.insuranceProvider || '',
        policyNumber: user.vetNetwork?.policyNumber || '',
      });
    }
  }, [user]);

 
  useEffect(() => {
    async function loadStats() {
      try {
        setLoadingData(true);
        const [petsList, aptsList, remList] = await Promise.all([
          getPets(),
          getAppointments(),
          getReminders(),
        ]);
        setPets(petsList || []);
        setAppointmentsCount(aptsList?.length || 0);
        setRemindersCount(remList?.filter((r) => !r.completed)?.length || 0);
      } catch (err) {
        console.warn('Could not load profile statistics:', err);
      } finally {
        setLoadingData(false);
      }
    }
    loadStats();
  }, []);

  if (!user) {
    return (
      <div className="empty-state-card">
        <AlertCircle size={48} className="text-coral" />
        <h2>You are not signed in</h2>
        <p>Please log in or register to access your pet parent profile.</p>
        <Link to="/login" className="btn btn-primary">Go to Sign In</Link>
      </div>
    );
  }


  const handleSavePersonal = (e) => {
    e.preventDefault();
    if (!personalForm.name.trim()) {
      toast.error('Name cannot be empty');
      return;
    }

    updateProfile({
      name: personalForm.name,
      email: personalForm.email,
      phone: personalForm.phone,
      secondaryPhone: personalForm.secondaryPhone,
      address: personalForm.address,
      bio: personalForm.bio,
      role: personalForm.role,
      emergencyContact: {
        name: personalForm.emergencyName,
        phone: personalForm.emergencyPhone,
        relation: personalForm.emergencyRelation,
      }
    });

    setIsEditingPersonal(false);
    toast.success('Profile details updated successfully! ✨');
  };

 
  const handleSaveVet = (e) => {
    e.preventDefault();
    updateProfile({
      vetNetwork: {
        ...vetForm
      }
    });
    setIsEditingVet(false);
    toast.success('Veterinary & clinic network updated! 🏥');
  };

  
  const handleSelectAvatar = (url) => {
    updateProfile({ avatar: url });
    setAvatarModalOpen(false);
    toast.success('Profile photo updated! 📸');
  };

  const handleCustomAvatarSubmit = (e) => {
    e.preventDefault();
    if (!customAvatarUrl.trim()) return;
    updateProfile({ avatar: customAvatarUrl.trim() });
    setAvatarModalOpen(false);
    setCustomAvatarUrl('');
    toast.success('Custom avatar applied! 📸');
  };

  
  const handlePasswordChange = (e) => {
    e.preventDefault();
    if (!currentPass) {
      toast.error('Please enter your current password');
      return;
    }
    if (newPass.length < 6) {
      toast.error('New password must be at least 6 characters');
      return;
    }
    if (newPass !== confirmPass) {
      toast.error('New passwords do not match');
      return;
    }

    toast.success('Security password changed successfully! 🔒');
    setCurrentPass('');
    setNewPass('');
    setConfirmPass('');
  };

  const handleCopy = (text, label) => {
    navigator.clipboard.writeText(text);
    toast.info(`${label} copied to clipboard! 📋`);
  };

  const handleLogout = () => {
    logout();
    toast.info('You have been signed out.');
    navigate('/login');
  };

  return (
    <div className="profile-page-container">
      
      {/* 🌟 Profile Hero Card */}
      <section className="profile-hero-card">
        <div className="profile-hero-banner-pattern" />
        
        <div className="profile-hero-body">
          
          <div className="profile-header-top-row">
            <div className="profile-avatar-wrapper">
              <img 
                src={user.avatar || AVATAR_PRESETS[0]} 
                alt={user.name} 
                className="profile-hero-avatar"
              />
              <button 
                className="avatar-edit-overlay-btn"
                onClick={() => setAvatarModalOpen(true)}
                title="Change Profile Photo"
              >
                <Camera size={16} />
              </button>
            </div>

            
            <div className="profile-hero-actions">
              <button 
                className="btn btn-secondary btn-sm"
                onClick={() => {
                  setActiveTab('personal');
                  setIsEditingPersonal(true);
                }}
              >
                <Edit3 size={15} />
                <span>Edit Profile</span>
              </button>
              <button 
                className="btn btn-danger-outline btn-sm"
                onClick={handleLogout}
                title="Sign Out"
              >
                <LogOut size={15} />
                <span>Sign Out</span>
              </button>
            </div>
          </div>

        
          <div className="profile-hero-info">
            <div className="profile-badge-row">
              <span className="badge badge-forest">
                <Sparkles size={12} />
                {user.role || 'Pet Parent & Guardian'}
              </span>
              <span className="badge badge-neutral">
                Member since {user.memberSince || 'March 2024'}
              </span>
            </div>

            <h1 className="profile-user-name">{user.name}</h1>
            <p className="profile-user-bio">{user.bio || 'Dedicated pet lover and protector.'}</p>

            <div className="profile-meta-tags">
              {user.email && (
                <div className="meta-tag">
                  <Mail size={14} className="text-forest" />
                  <span>{user.email}</span>
                </div>
              )}
              {user.phone && (
                <div className="meta-tag">
                  <Phone size={14} className="text-forest" />
                  <span>{user.phone}</span>
                </div>
              )}
              {user.address && (
                <div className="meta-tag">
                  <MapPin size={14} className="text-coral" />
                  <span>{user.address}</span>
                </div>
              )}
            </div>
          </div>
        </div>

       
        <div className="profile-stats-strip">
          <div className="profile-stat-box" onClick={() => setActiveTab('pets')}>
            <div className="stat-icon-wrap bg-coral-soft">
              <Heart size={20} className="text-coral" />
            </div>
            <div>
              <div className="stat-number">{pets.length}</div>
              <div className="stat-label">Registered Pets</div>
            </div>
          </div>

          <div className="profile-stat-box" onClick={() => navigate('/appointments')}>
            <div className="stat-icon-wrap bg-forest-soft">
              <Calendar size={20} className="text-forest" />
            </div>
            <div>
              <div className="stat-number">{appointmentsCount}</div>
              <div className="stat-label">Appointments</div>
            </div>
          </div>

          <div className="profile-stat-box" onClick={() => navigate('/reminders')}>
            <div className="stat-icon-wrap bg-yellow-soft">
              <Bell size={20} className="text-yellow" />
            </div>
            <div>
              <div className="stat-number">{remindersCount}</div>
              <div className="stat-label">Pending Reminders</div>
            </div>
          </div>

          <div className="profile-stat-box" onClick={() => setActiveTab('vet')}>
            <div className="stat-icon-wrap bg-blue-soft">
              <Building size={20} className="text-blue" />
            </div>
            <div>
              <div className="stat-number">
                {user.vetNetwork?.primaryClinic ? 'Active' : 'Unset'}
              </div>
              <div className="stat-label">Vet Clinic Linked</div>
            </div>
          </div>
        </div>
      </section>

    
      <div className="profile-tabs-bar">
        <button
          className={`profile-tab-item ${activeTab === 'personal' ? 'active' : ''}`}
          onClick={() => setActiveTab('personal')}
        >
          <User size={17} />
          <span>Personal Info</span>
        </button>

        <button
          className={`profile-tab-item ${activeTab === 'pets' ? 'active' : ''}`}
          onClick={() => setActiveTab('pets')}
        >
          <Heart size={17} />
          <span>My Pets ({pets.length})</span>
        </button>

        <button
          className={`profile-tab-item ${activeTab === 'vet' ? 'active' : ''}`}
          onClick={() => setActiveTab('vet')}
        >
          <Building size={17} />
          <span>Vet & Emergency</span>
        </button>

        <button
          className={`profile-tab-item ${activeTab === 'preferences' ? 'active' : ''}`}
          onClick={() => setActiveTab('preferences')}
        >
          <Bell size={17} />
          <span>Preferences</span>
        </button>

        <button
          className={`profile-tab-item ${activeTab === 'security' ? 'active' : ''}`}
          onClick={() => setActiveTab('security')}
        >
          <Shield size={17} />
          <span>Security</span>
        </button>
      </div>

    
      <div className="profile-tab-content">
        
      
        {activeTab === 'personal' && (
          <div className="tab-pane slide-in">
            <div className="pane-header-row">
              <div>
                <h2>Personal & Guardian Details</h2>
                <p>Your primary contact information for appointments and emergency pet identification.</p>
              </div>
              {!isEditingPersonal ? (
                <button 
                  className="btn btn-primary btn-sm"
                  onClick={() => setIsEditingPersonal(true)}
                >
                  <Edit3 size={15} />
                  <span>Edit Information</span>
                </button>
              ) : (
                <button 
                  className="btn btn-secondary btn-sm"
                  onClick={() => setIsEditingPersonal(false)}
                >
                  <X size={15} />
                  <span>Cancel</span>
                </button>
              )}
            </div>

            {!isEditingPersonal ? (
           
              <div className="profile-details-grid">
                <div className="detail-card">
                  <h3 className="detail-card-title">
                    <User size={18} className="text-forest" />
                    <span>Basic Details</span>
                  </h3>
                  <div className="detail-list">
                    <div className="detail-item">
                      <span className="detail-key">Full Name</span>
                      <strong className="detail-val">{user.name}</strong>
                    </div>
                    <div className="detail-item">
                      <span className="detail-key">Email Address</span>
                      <span className="detail-val">{user.email}</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-key">Primary Phone</span>
                      <span className="detail-val">{user.phone || 'Not provided'}</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-key">Secondary Phone</span>
                      <span className="detail-val">{user.secondaryPhone || 'Not provided'}</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-key">Home Address</span>
                      <span className="detail-val">{user.address || 'Not provided'}</span>
                    </div>
                  </div>
                </div>

                <div className="detail-card">
                  <h3 className="detail-card-title">
                    <AlertCircle size={18} className="text-coral" />
                    <span>Emergency Pet Contact</span>
                  </h3>
                  <p className="card-subtext">
                    This person will be called if you cannot be reached during a veterinary emergency.
                  </p>
                  <div className="detail-list">
                    <div className="detail-item">
                      <span className="detail-key">Emergency Contact</span>
                      <strong className="detail-val">{user.emergencyContact?.name || 'Not set'}</strong>
                    </div>
                    <div className="detail-item">
                      <span className="detail-key">Phone Number</span>
                      <span className="detail-val">
                        {user.emergencyContact?.phone ? (
                          <a href={`tel:${user.emergencyContact.phone}`} className="text-coral font-bold">
                            {user.emergencyContact.phone}
                          </a>
                        ) : (
                          'Not set'
                        )}
                      </span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-key">Relationship</span>
                      <span className="detail-val">{user.emergencyContact?.relation || 'Family / Friend'}</span>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
            
              <form onSubmit={handleSavePersonal} className="profile-edit-form">
                <div className="form-section-box">
                  <h4>Guardian Information</h4>
                  <div className="form-grid-2">
                    <div className="form-group">
                      <label className="form-label" htmlFor="editName">Full Name *</label>
                      <input
                        id="editName"
                        type="text"
                        className="form-input"
                        value={personalForm.name}
                        onChange={(e) => setPersonalForm({ ...personalForm, name: e.target.value })}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label" htmlFor="editEmail">Email Address *</label>
                      <input
                        id="editEmail"
                        type="email"
                        className="form-input"
                        value={personalForm.email}
                        onChange={(e) => setPersonalForm({ ...personalForm, email: e.target.value })}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label" htmlFor="editPhone">Primary Phone</label>
                      <input
                        id="editPhone"
                        type="tel"
                        className="form-input"
                        placeholder="+1 (555) 000-0000"
                        value={personalForm.phone}
                        onChange={(e) => setPersonalForm({ ...personalForm, phone: e.target.value })}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label" htmlFor="editSecondaryPhone">Secondary Phone</label>
                      <input
                        id="editSecondaryPhone"
                        type="tel"
                        className="form-input"
                        placeholder="+1 (555) 000-0000"
                        value={personalForm.secondaryPhone}
                        onChange={(e) => setPersonalForm({ ...personalForm, secondaryPhone: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="editAddress">Home Address</label>
                    <input
                      id="editAddress"
                      type="text"
                      className="form-input"
                      placeholder="Street address, City, State, ZIP"
                      value={personalForm.address}
                      onChange={(e) => setPersonalForm({ ...personalForm, address: e.target.value })}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="editBio">About You & Pets</label>
                    <textarea
                      id="editBio"
                      className="form-textarea"
                      rows={3}
                      value={personalForm.bio}
                      onChange={(e) => setPersonalForm({ ...personalForm, bio: e.target.value })}
                      placeholder="Share a short note about your pet family..."
                    />
                  </div>
                </div>

                <div className="form-section-box">
                  <h4>Emergency Contact Details</h4>
                  <div className="form-grid-3">
                    <div className="form-group">
                      <label className="form-label" htmlFor="editEmergName">Contact Name</label>
                      <input
                        id="editEmergName"
                        type="text"
                        className="form-input"
                        placeholder="e.g. David Jenkins"
                        value={personalForm.emergencyName}
                        onChange={(e) => setPersonalForm({ ...personalForm, emergencyName: e.target.value })}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label" htmlFor="editEmergPhone">Contact Phone</label>
                      <input
                        id="editEmergPhone"
                        type="tel"
                        className="form-input"
                        placeholder="+1 (555) 000-0000"
                        value={personalForm.emergencyPhone}
                        onChange={(e) => setPersonalForm({ ...personalForm, emergencyPhone: e.target.value })}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label" htmlFor="editEmergRel">Relationship</label>
                      <input
                        id="editEmergRel"
                        type="text"
                        className="form-input"
                        placeholder="Spouse / Friend / Neighbor"
                        value={personalForm.emergencyRelation}
                        onChange={(e) => setPersonalForm({ ...personalForm, emergencyRelation: e.target.value })}
                      />
                    </div>
                  </div>
                </div>

                <div className="form-actions-right">
                  <button 
                    type="button" 
                    className="btn btn-secondary" 
                    onClick={() => setIsEditingPersonal(false)}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary">
                    <Save size={16} />
                    <span>Save Changes</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {/* ====================================================================
            TAB 2: MY REGISTERED PETS
            ==================================================================== */}
        {activeTab === 'pets' && (
          <div className="tab-pane slide-in">
            <div className="pane-header-row">
              <div>
                <h2>Family Pets ({pets.length})</h2>
                <p>All pets currently under your guardianship in PawPal.</p>
              </div>
              <Link to="/pets" className="btn btn-coral btn-sm">
                <Plus size={15} />
                <span>Add / Manage Pets</span>
              </Link>
            </div>

            {pets.length === 0 ? (
              <div className="empty-state-mini">
                <Heart size={36} className="text-coral" />
                <p>No pets registered yet. Add your first companion!</p>
                <Link to="/pets" className="btn btn-primary btn-sm">Add Pet</Link>
              </div>
            ) : (
              <div className="profile-pets-grid">
                {pets.map((pet) => (
                  <div key={pet.id} className="profile-pet-card">
                    <div className="profile-pet-image-wrap">
                      <img 
                        src={pet.photo || 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=400&q=80'} 
                        alt={pet.name} 
                        className="profile-pet-photo"
                      />
                      <span className="pet-species-badge">
                        {getSpeciesEmoji(pet.species)} {pet.species}
                      </span>
                    </div>

                    <div className="profile-pet-body">
                      <div className="profile-pet-header">
                        <h3>{pet.name}</h3>
                        <span className="pet-age-text">{calculateAge(pet.birthDate)}</span>
                      </div>
                      <p className="profile-pet-breed">{pet.breed || 'Companion'}</p>

                      <div className="profile-pet-meta">
                        <div className="pet-meta-pill">
                          <span>Weight:</span>
                          <strong>{pet.weight ? `${pet.weight} ${pet.weightUnit || 'kg'}` : '—'}</strong>
                        </div>
                        {pet.allergies && (
                          <div className="pet-meta-pill text-danger">
                            <span>Allergies:</span>
                            <strong>{pet.allergies}</strong>
                          </div>
                        )}
                        {pet.microchipId && (
                          <div className="pet-meta-pill">
                            <span>Microchip:</span>
                            <strong>#{pet.microchipId}</strong>
                          </div>
                        )}
                      </div>

                      <div className="profile-pet-footer">
                        <Link to={`/pets/${pet.id}`} className="btn btn-sm btn-secondary w-full">
                          <span>View Full Profile</span>
                          <ExternalLink size={14} />
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

       
        {activeTab === 'vet' && (
          <div className="tab-pane slide-in">
            <div className="pane-header-row">
              <div>
                <h2>Veterinary & Emergency Care Network</h2>
                <p>Quick reference for primary clinics, emergency 24/7 care, and insurance policies.</p>
              </div>
              {!isEditingVet ? (
                <button 
                  className="btn btn-primary btn-sm"
                  onClick={() => setIsEditingVet(true)}
                >
                  <Edit3 size={15} />
                  <span>Edit Clinic Network</span>
                </button>
              ) : (
                <button 
                  className="btn btn-secondary btn-sm"
                  onClick={() => setIsEditingVet(false)}
                >
                  <X size={15} />
                  <span>Cancel</span>
                </button>
              )}
            </div>

            {!isEditingVet ? (
              <div className="profile-details-grid">
                
                {/* Primary Clinic */}
                <div className="detail-card vet-highlight-card">
                  <div className="vet-card-header">
                    <div className="vet-badge-icon forest-bg">
                      <Building size={20} />
                    </div>
                    <div>
                      <span className="card-tag">Primary Veterinary Care</span>
                      <h3>{user.vetNetwork?.primaryClinic || 'No Primary Clinic Added'}</h3>
                    </div>
                  </div>
                  <div className="detail-list">
                    <div className="detail-item">
                      <span className="detail-key">Primary Doctor</span>
                      <strong className="detail-val">{user.vetNetwork?.primaryDoctor || 'Unassigned'}</strong>
                    </div>
                    <div className="detail-item">
                      <span className="detail-key">Clinic Phone</span>
                      <span className="detail-val">
                        {user.vetNetwork?.clinicPhone ? (
                          <a href={`tel:${user.vetNetwork.clinicPhone}`} className="text-forest font-bold">
                            {user.vetNetwork.clinicPhone}
                          </a>
                        ) : (
                          'Not provided'
                        )}
                      </span>
                    </div>
                  </div>
                </div>

                {/* 24/7 Emergency Hospital */}
                <div className="detail-card emergency-highlight-card">
                  <div className="vet-card-header">
                    <div className="vet-badge-icon coral-bg">
                      <Activity size={20} />
                    </div>
                    <div>
                      <span className="card-tag text-coral font-bold">24/7 Emergency Hospital</span>
                      <h3>{user.vetNetwork?.emergencyHospital || 'No Emergency Hospital Added'}</h3>
                    </div>
                  </div>
                  <div className="detail-list">
                    <div className="detail-item">
                      <span className="detail-key">Emergency Hotline</span>
                      <span className="detail-val">
                        {user.vetNetwork?.emergencyPhone ? (
                          <a href={`tel:${user.vetNetwork.emergencyPhone}`} className="text-coral font-bold font-lg">
                            {user.vetNetwork.emergencyPhone}
                          </a>
                        ) : (
                          'Not provided'
                        )}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Pet Insurance */}
                <div className="detail-card full-width-card">
                  <div className="vet-card-header">
                    <div className="vet-badge-icon yellow-bg">
                      <Shield size={20} />
                    </div>
                    <div>
                      <span className="card-tag">Health Coverage</span>
                      <h3>Pet Insurance & Policy</h3>
                    </div>
                  </div>
                  <div className="detail-list-grid">
                    <div className="detail-item">
                      <span className="detail-key">Insurance Provider</span>
                      <strong className="detail-val">{user.vetNetwork?.insuranceProvider || 'No Insurance Linked'}</strong>
                    </div>
                    <div className="detail-item">
                      <span className="detail-key">Policy Number</span>
                      <div className="policy-val-wrap">
                        <strong className="detail-val">{user.vetNetwork?.policyNumber || 'N/A'}</strong>
                        {user.vetNetwork?.policyNumber && (
                          <button 
                            className="icon-btn-sm" 
                            onClick={() => handleCopy(user.vetNetwork.policyNumber, 'Policy number')}
                            title="Copy Policy Number"
                          >
                            <Copy size={14} />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            ) : (
              /* EDIT VET FORM */
              <form onSubmit={handleSaveVet} className="profile-edit-form">
                <div className="form-section-box">
                  <h4>Primary Clinic</h4>
                  <div className="form-grid-3">
                    <div className="form-group">
                      <label className="form-label">Clinic Name</label>
                      <input
                        type="text"
                        className="form-input"
                        placeholder="e.g. Paws & Whiskers Clinic"
                        value={vetForm.primaryClinic}
                        onChange={(e) => setVetForm({ ...vetForm, primaryClinic: e.target.value })}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Primary Veterinarian</label>
                      <input
                        type="text"
                        className="form-input"
                        placeholder="e.g. Dr. Emily Ross"
                        value={vetForm.primaryDoctor}
                        onChange={(e) => setVetForm({ ...vetForm, primaryDoctor: e.target.value })}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Clinic Phone</label>
                      <input
                        type="tel"
                        className="form-input"
                        placeholder="+1 (555) 000-0000"
                        value={vetForm.clinicPhone}
                        onChange={(e) => setVetForm({ ...vetForm, clinicPhone: e.target.value })}
                      />
                    </div>
                  </div>
                </div>

                <div className="form-section-box">
                  <h4>Emergency & Insurance</h4>
                  <div className="form-grid-2">
                    <div className="form-group">
                      <label className="form-label">24/7 Emergency Hospital</label>
                      <input
                        type="text"
                        className="form-input"
                        placeholder="e.g. Metro 24/7 Animal Emergency Center"
                        value={vetForm.emergencyHospital}
                        onChange={(e) => setVetForm({ ...vetForm, emergencyHospital: e.target.value })}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Emergency Phone</label>
                      <input
                        type="tel"
                        className="form-input"
                        placeholder="+1 (555) 999-0000"
                        value={vetForm.emergencyPhone}
                        onChange={(e) => setVetForm({ ...vetForm, emergencyPhone: e.target.value })}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Insurance Provider</label>
                      <input
                        type="text"
                        className="form-input"
                        placeholder="e.g. Healthy Paws, Trupanion, Nationwide"
                        value={vetForm.insuranceProvider}
                        onChange={(e) => setVetForm({ ...vetForm, insuranceProvider: e.target.value })}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Policy Number</label>
                      <input
                        type="text"
                        className="form-input"
                        placeholder="e.g. HP-904821-B"
                        value={vetForm.policyNumber}
                        onChange={(e) => setVetForm({ ...vetForm, policyNumber: e.target.value })}
                      />
                    </div>
                  </div>
                </div>

                <div className="form-actions-right">
                  <button 
                    type="button" 
                    className="btn btn-secondary" 
                    onClick={() => setIsEditingVet(false)}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary">
                    <Save size={16} />
                    <span>Save Vet Network</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {activeTab === 'preferences' && (
          <div className="tab-pane slide-in">
            <div className="pane-header-row">
              <div>
                <h2>Notification & Display Preferences</h2>
                <p>Customize how and when you receive pet care alerts and reminders.</p>
              </div>
            </div>

            <div className="preferences-stack">
              
             
              <div className="preference-card">
                <h3>🔔 Alert Channels</h3>
                <div className="preference-item">
                  <div className="pref-info">
                    <strong>Email Vaccination & Health Alerts</strong>
                    <p>Receive email reminders 7 days and 1 day prior to pet vaccinations and vet checkups.</p>
                  </div>
                  <label className="switch">
                    <input 
                      type="checkbox" 
                      checked={Boolean(user.preferences?.emailAlerts)} 
                      onChange={(e) => {
                        updatePreference('emailAlerts', e.target.checked);
                        toast.success(`Email alerts ${e.target.checked ? 'enabled' : 'disabled'}`);
                      }}
                    />
                    <span className="slider round"></span>
                  </label>
                </div>

                <div className="preference-item">
                  <div className="pref-info">
                    <strong>SMS Medication Reminders</strong>
                    <p>Get instant text message notifications for daily morning/evening pet medications.</p>
                  </div>
                  <label className="switch">
                    <input 
                      type="checkbox" 
                      checked={Boolean(user.preferences?.smsAlerts)} 
                      onChange={(e) => {
                        updatePreference('smsAlerts', e.target.checked);
                        toast.success(`SMS reminders ${e.target.checked ? 'enabled' : 'disabled'}`);
                      }}
                    />
                    <span className="slider round"></span>
                  </label>
                </div>

                <div className="preference-item">
                  <div className="pref-info">
                    <strong>Weekly Pet Wellness Digest</strong>
                    <p>Receive a weekly recap of upcoming tasks, completed care milestones, and health tips.</p>
                  </div>
                  <label className="switch">
                    <input 
                      type="checkbox" 
                      checked={Boolean(user.preferences?.weeklyDigest)} 
                      onChange={(e) => {
                        updatePreference('weeklyDigest', e.target.checked);
                        toast.success(`Weekly digest ${e.target.checked ? 'enabled' : 'disabled'}`);
                      }}
                    />
                    <span className="slider round"></span>
                  </label>
                </div>
              </div>

            
              <div className="preference-card">
                <h3>⚖️ Measurement Units</h3>
                <div className="preference-item">
                  <div className="pref-info">
                    <strong>Weight Measurement Unit</strong>
                    <p>Default unit displayed on pet weight logs and growth charts.</p>
                  </div>
                  <select 
                    className="form-select pref-select"
                    value={user.preferences?.weightUnit || 'kg'}
                    onChange={(e) => {
                      updatePreference('weightUnit', e.target.value);
                      toast.success(`Default weight unit set to ${e.target.value.toUpperCase()}`);
                    }}
                  >
                    <option value="kg">Kilograms (kg)</option>
                    <option value="lbs">Pounds (lbs)</option>
                  </select>
                </div>

                <div className="preference-item">
                  <div className="pref-info">
                    <strong>Temperature Unit</strong>
                    <p>Unit for veterinary vitals and clinical thermometer records.</p>
                  </div>
                  <select 
                    className="form-select pref-select"
                    value={user.preferences?.tempUnit || 'Celsius'}
                    onChange={(e) => {
                      updatePreference('tempUnit', e.target.value);
                      toast.success(`Temperature unit set to ${e.target.value}`);
                    }}
                  >
                    <option value="Celsius">Celsius (°C)</option>
                    <option value="Fahrenheit">Fahrenheit (°F)</option>
                  </select>
                </div>
              </div>

            </div>
          </div>
        )}

      
        {activeTab === 'security' && (
          <div className="tab-pane slide-in">
            <div className="pane-header-row">
              <div>
                <h2>Security & Account Access</h2>
                <p>Manage passwords, active sessions, and demo accounts.</p>
              </div>
            </div>

            <div className="security-grid">
            
              <div className="detail-card">
                <h3 className="detail-card-title">
                  <Lock size={18} className="text-forest" />
                  <span>Update Password</span>
                </h3>
                <form onSubmit={handlePasswordChange} className="password-change-form">
                  <div className="form-group">
                    <label className="form-label">Current Password</label>
                    <input
                      type="password"
                      className="form-input"
                      placeholder="••••••••"
                      value={currentPass}
                      onChange={(e) => setCurrentPass(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">New Password</label>
                    <input
                      type="password"
                      className="form-input"
                      placeholder="Min 6 characters"
                      value={newPass}
                      onChange={(e) => setNewPass(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Confirm New Password</label>
                    <input
                      type="password"
                      className="form-input"
                      placeholder="Repeat new password"
                      value={confirmPass}
                      onChange={(e) => setConfirmPass(e.target.value)}
                    />
                  </div>
                  <button type="submit" className="btn btn-primary btn-sm">
                    <span>Update Password</span>
                  </button>
                </form>
              </div>

              {/* Active Sessions */}
              <div className="detail-card">
                <h3 className="detail-card-title">
                  <Smartphone size={18} className="text-forest" />
                  <span>Active Session</span>
                </h3>
                <div className="session-item">
                  <div className="session-icon">💻</div>
                  <div className="session-info">
                    <strong>Current Browser & Device</strong>
                    <p>PawPal Web Client · Active now · Local Workspace</p>
                  </div>
                  <span className="badge badge-forest">Current</span>
                </div>

                <hr className="divider-subtle" />

                <div className="danger-zone-box">
                  <h4>Account Actions</h4>
                  <p>Need to switch user profiles or sign out of this device?</p>
                  <div className="account-action-buttons">
                    <button onClick={handleLogout} className="btn btn-danger-outline btn-sm">
                      <LogOut size={15} />
                      <span>Log Out of PawPal</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>

      {/* 🖼️ Avatar Selector Modal */}
      {avatarModalOpen && (
        <div className="modal-backdrop fade-in" onClick={() => setAvatarModalOpen(false)}>
          <div className="modal-dialog scale-in" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-title-wrap">
                <Camera size={20} className="text-forest" />
                <h3>Choose Profile Photo</h3>
              </div>
              <button 
                type="button" 
                className="modal-close-btn" 
                onClick={() => setAvatarModalOpen(false)}
              >
                &times;
              </button>
            </div>

            <div className="modal-body">
              <p className="avatar-modal-desc">
                Select a preset pet parent portrait or paste your own custom photo link:
              </p>

              {/* Preset avatars */}
              <div className="preset-avatars-grid">
                {AVATAR_PRESETS.map((preset, idx) => (
                  <button
                    key={idx}
                    type="button"
                    className={`preset-avatar-btn ${user.avatar === preset ? 'active' : ''}`}
                    onClick={() => handleSelectAvatar(preset)}
                  >
                    <img src={preset} alt={`Avatar preset ${idx + 1}`} />
                    {user.avatar === preset && (
                      <span className="preset-check-badge">
                        <Check size={12} />
                      </span>
                    )}
                  </button>
                ))}
              </div>

              <div className="avatar-modal-divider">
                <span>OR PASTE IMAGE URL</span>
              </div>

              {/* Custom URL form */}
              <form onSubmit={handleCustomAvatarSubmit} className="custom-avatar-form">
                <div className="form-group">
                  <input
                    type="url"
                    className="form-input"
                    placeholder="https://example.com/photo.jpg"
                    value={customAvatarUrl}
                    onChange={(e) => setCustomAvatarUrl(e.target.value)}
                  />
                </div>
                <button type="submit" className="btn btn-primary w-full">
                  Use Custom Photo
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
