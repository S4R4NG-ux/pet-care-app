import React, { useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { 
  Heart, 
  Calendar, 
  FileText, 
  Bell, 
  Plus, 
  Menu, 
  X, 
  Home,
  Sparkles, 
  User, 
  LogOut, 
  Settings, 
  ChevronDown, 
  LogIn,
  ShieldCheck,
  Shield,
  Activity
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

export default function Navbar({ onQuickAddPet, onQuickAddAppointment, onQuickAddReminder, onQuickAddRecord }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [quickAddOpen, setQuickAddOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  
  const { user, isAdmin, isAuthenticated, logout, switchRole } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  const navLinks = [
    { to: '/', label: 'Dashboard', icon: Home, end: true },
    { to: '/pets', label: 'My Pets', icon: Heart },
    { to: '/appointments', label: 'Appointments', icon: Calendar },
    { to: '/care-records', label: 'Care Records', icon: FileText },
    { to: '/reminders', label: 'Reminders', icon: Bell },
    ...(isAdmin ? [{ to: '/admin', label: 'Admin Console', icon: ShieldCheck }] : []),
  ];

  const handleQuickAction = (action) => {
    setQuickAddOpen(false);
    setMobileMenuOpen(false);
    if (action === 'pet' && onQuickAddPet) onQuickAddPet();
    if (action === 'appointment' && onQuickAddAppointment) onQuickAddAppointment();
    if (action === 'record' && onQuickAddRecord) onQuickAddRecord();
    if (action === 'reminder' && onQuickAddReminder) onQuickAddReminder();
  };

  const handleSignOut = () => {
    setProfileDropdownOpen(false);
    setMobileMenuOpen(false);
    logout();
    toast.info('Signed out successfully.');
    navigate('/login');
  };

  return (
    <header className="navbar-header">
      <div className="navbar-container">
       
        <Link to="/" className="navbar-brand">
          <div className="brand-icon-wrapper">
            <svg viewBox="0 0 100 100" className="brand-paw-svg">
              <ellipse cx="50" cy="60" rx="22" ry="17" fill="#E06D53" />
              <circle cx="28" cy="38" r="9" fill="#E06D53" />
              <circle cx="43" cy="26" r="9" fill="#F5B700" />
              <circle cx="57" cy="26" r="9" fill="#F5B700" />
              <circle cx="72" cy="38" r="9" fill="#E06D53" />
            </svg>
          </div>
          <div className="brand-text">
            <span className="brand-title">Paw-Nation</span>
            <span className="brand-subtitle">Pet Care Hub</span>
          </div>
        </Link>

       
        <nav className="navbar-links" aria-label="Main Navigation">
          {navLinks.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                isActive ? 'nav-link nav-link-active' : 'nav-link'
              }
            >
              <Icon size={18} className="nav-icon" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

       
        <div className="navbar-actions">
        
         
          <div className="quick-add-wrapper">
            <button
              className="btn btn-coral btn-quick-add"
              onClick={() => {
                setQuickAddOpen(!quickAddOpen);
                setProfileDropdownOpen(false);
              }}
              aria-expanded={quickAddOpen}
              title="Quick Add Menu"
            >
              <Plus size={18} className="btn-icon" />
              <span className="hide-mobile">Quick Add</span>
            </button>

            {quickAddOpen && (
              <>
                <div 
                  className="dropdown-overlay" 
                  onClick={() => setQuickAddOpen(false)} 
                />
                <div className="quick-add-dropdown scale-in">
                  <div className="dropdown-header">
                    <Sparkles size={14} className="text-yellow" />
                    <span>Quick Create</span>
                  </div>
                  <button 
                    className="dropdown-item" 
                    onClick={() => handleQuickAction('pet')}
                  >
                    <span className="item-emoji">🐾</span>
                    <div>
                      <strong>Add New Pet</strong>
                      <small>Profile, breed, photo & vitals</small>
                    </div>
                  </button>
                  <button 
                    className="dropdown-item" 
                    onClick={() => handleQuickAction('appointment')}
                  >
                    <span className="item-emoji">📅</span>
                    <div>
                      <strong>Schedule Appointment</strong>
                      <small>Vet, grooming, checkup</small>
                    </div>
                  </button>
                  <button 
                    className="dropdown-item" 
                    onClick={() => handleQuickAction('record')}
                  >
                    <span className="item-emoji">🩺</span>
                    <div>
                      <strong>Log Care Record</strong>
                      <small>Vaccine, medication, checkup</small>
                    </div>
                  </button>
                  <button 
                    className="dropdown-item" 
                    onClick={() => handleQuickAction('reminder')}
                  >
                    <span className="item-emoji">⏰</span>
                    <div>
                      <strong>Set Reminder</strong>
                      <small>Medication, feeding, flea control</small>
                    </div>
                  </button>
                </div>
              </>
            )}
          </div>

         
          {user ? (
            <div className="profile-menu-wrapper">
              <button
                className={`navbar-profile-btn ${isAdmin ? 'admin-profile-btn' : ''}`}
                onClick={() => {
                  setProfileDropdownOpen(!profileDropdownOpen);
                  setQuickAddOpen(false);
                }}
                aria-expanded={profileDropdownOpen}
                title="Account Menu"
              >
                <img
                  src={user.avatar || 'https://imgs.search.brave.com/YBfxIS5IWERRvfRlxmf7oLXg_vqC9N0RHt5k6fb80Wc/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9taXIt/czMtY2RuLWNmLmJl/aGFuY2UubmV0L3By/b2plY3RzLzQwNC9l/YmI4YTUyMjM5MTky/ODUuWTNKdmNDd3hO/akl3TERFeU5qY3NN/Q3d3LnBuZw'}
                  alt={user.name}
                  className="nav-avatar-img"
                />
                <div className="nav-user-info hide-mobile">
                  <span className="nav-user-name">{user.name.split(' ')[0]}</span>
                  {isAdmin && (
                    <span className="nav-admin-pill">
                      <ShieldCheck size={10} /> Admin
                    </span>
                  )}
                </div>
                <ChevronDown size={14} className="nav-chevron hide-mobile" />
              </button>

              {profileDropdownOpen && (
                <>
                  <div 
                    className="dropdown-overlay" 
                    onClick={() => setProfileDropdownOpen(false)} 
                  />
                  <div className="profile-dropdown-menu scale-in">
                    <div className="profile-menu-header">
                      <img
                        src={user.avatar || 'https://images.unsplash.com/photo-1594824813590-78965a3d0b28?auto=format&fit=crop&w=120&q=80'}
                        alt={user.name}
                        className="menu-header-avatar"
                      />
                      <div className="menu-header-text">
                        <strong>{user.name}</strong>
                        <div className="menu-header-role">
                          {isAdmin ? (
                            <span className="text-emerald font-semibold flex-center-gap">
                              <ShieldCheck size={12} /> Administrator
                            </span>
                          ) : (
                            <span className="text-muted">{user.role || 'Pet Parent'}</span>
                          )}
                        </div>
                        <small className="text-muted">{user.email}</small>
                      </div>
                    </div>

                    <div className="menu-divider" />

                    
                    {isAdmin && (
                      <Link
                        to="/admin"
                        className="profile-menu-item admin-highlight-item"
                        onClick={() => setProfileDropdownOpen(false)}
                      >
                        <ShieldCheck size={16} className="text-emerald" />
                        <strong>Admin Control Center</strong>
                      </Link>
                    )}

                    <Link
                      to="/profile"
                      className="profile-menu-item"
                      onClick={() => setProfileDropdownOpen(false)}
                    >
                      <User size={16} />
                      <span>My Profile</span>
                    </Link>

                    <Link
                      to="/pets"
                      className="profile-menu-item"
                      onClick={() => setProfileDropdownOpen(false)}
                    >
                      <Heart size={16} />
                      <span>My Pets</span>
                    </Link>

                    <Link
                      to="/profile"
                      className="profile-menu-item"
                      onClick={() => setProfileDropdownOpen(false)}
                    >
                      <Settings size={16} />
                      <span>Settings & Preferences</span>
                    </Link>

                  
                    {!isAdmin && (
                      <Link
                        to="/admin/login"
                        className="profile-menu-item text-forest"
                        onClick={() => setProfileDropdownOpen(false)}
                      >
                        <Shield size={16} />
                        <span>Admin Portal Login</span>
                      </Link>
                    )}

                    <div className="menu-divider" />

                    <button
                      className="profile-menu-item text-danger"
                      onClick={handleSignOut}
                    >
                      <LogOut size={16} />
                      <span>Sign Out</span>
                    </button>
                  </div>
                </>
              )}
            </div>
          ) : (
            <div className="nav-auth-buttons">
              <Link to="/login" className="btn btn-secondary btn-sm nav-login-btn">
                <LogIn size={16} />
                <span>Pet Parent Sign In</span>
              </Link>
              <Link to="/admin/login" className="btn btn-forest btn-sm nav-admin-link-btn" title="Admin Portal">
                <ShieldCheck size={15} />
                <span className="hide-mobile">Admin</span>
              </Link>
            </div>
          )}

          
          <button
            className="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

    
      {mobileMenuOpen && (
        <div className="mobile-nav-drawer slide-down">
          {navLinks.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) =>
                isActive ? 'mobile-nav-link mobile-nav-active' : 'mobile-nav-link'
              }
            >
              <Icon size={20} className="nav-icon" />
              <span>{label}</span>
            </NavLink>
          ))}

          <hr className="mobile-divider" />

          {user ? (
            <>
              {isAdmin && (
                <Link
                  to="/admin"
                  className="mobile-nav-link text-forest font-semibold"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <ShieldCheck size={20} className="nav-icon" />
                  <span>Admin Control Center</span>
                </Link>
              )}
              <Link
                to="/profile"
                className="mobile-nav-link"
                onClick={() => setMobileMenuOpen(false)}
              >
                <User size={20} className="nav-icon" />
                <span>My Profile ({user.name})</span>
              </Link>
              {!isAdmin && (
                <Link
                  to="/admin/login"
                  className="mobile-nav-link text-forest"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <ShieldCheck size={20} className="nav-icon" />
                  <span>Staff / Admin Portal</span>
                </Link>
              )}
              <button
                className="mobile-nav-link text-danger"
                onClick={handleSignOut}
              >
                <LogOut size={20} className="nav-icon" />
                <span>Sign Out</span>
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="mobile-nav-link text-forest"
                onClick={() => setMobileMenuOpen(false)}
              >
                <LogIn size={20} className="nav-icon" />
                <span>Pet Parent Sign In / Register</span>
              </Link>
              <Link
                to="/admin/login"
                className="mobile-nav-link text-forest font-semibold"
                onClick={() => setMobileMenuOpen(false)}
              >
                <ShieldCheck size={20} className="nav-icon" />
                <span>Administrator Portal</span>
              </Link>
            </>
          )}
        </div>
      )}
    </header>
  );
}
