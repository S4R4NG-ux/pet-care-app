import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { 
  Heart, 
  Lock, 
  Mail, 
  User, 
  Phone, 
  Eye, 
  EyeOff, 
  ArrowRight, 
  Sparkles, 
  ShieldCheck, 
  CheckCircle2, 
  Users, 
  PawPrint,
  Calendar,
  Zap,
  HelpCircle
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, isAdmin, login, register, demoAccounts, logout } = useAuth();
  const toast = useToast();


  const [mode, setMode] = useState('login');

  
  const [loginEmail, setLoginEmail] = useState('sarang.nj@pawpal.pet');
  const [loginPassword, setLoginPassword] = useState('password123');
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  // Signup form state
  const [signupName, setSignupName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPhone, setSignupPhone] = useState('');
  const [signupRole, setSignupRole] = useState('Dog & Cat Parent');
  const [signupPassword, setSignupPassword] = useState('');
  const [signupConfirmPassword, setSignupConfirmPassword] = useState('');
  const [showSignupPassword, setShowSignupPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(true);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [forgotModalOpen, setForgotModalOpen] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');

  
  useEffect(() => {
    if (location.pathname === '/register' || location.hash === '#signup') {
      setMode('signup');
    }
  }, [location]);

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    if (!loginEmail.trim()) {
      toast.error('Please enter your email address');
      return;
    }
    if (!loginPassword) {
      toast.error('Please enter your password');
      return;
    }

    try {
      setIsSubmitting(true);
      const res = await login(loginEmail, loginPassword);
      if (res.success) {
        toast.success(`Welcome back, ${res.user.name}! 🐾`);
        navigate('/profile');
      }
    } catch (err) {
      toast.error('Sign in failed. Please check your credentials.');
    } finally {
      setIsSubmitting(false);
    }
  };

 
  const handleSignupSubmit = async (e) => {
    e.preventDefault();
    if (!signupName.trim()) {
      toast.error('Please enter your full name');
      return;
    }
    if (!signupEmail.trim() || !signupEmail.includes('@')) {
      toast.error('Please enter a valid email address');
      return;
    }
    if (!signupPassword || signupPassword.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }
    if (signupPassword !== signupConfirmPassword) {
      toast.error('Passwords do not match');
      return;
    }
    if (!agreeTerms) {
      toast.warning('Please accept the Terms & Privacy policy to continue');
      return;
    }

    try {
      setIsSubmitting(true);
      const res = await register({
        name: signupName,
        email: signupEmail,
        phone: signupPhone,
        role: signupRole,
      });
      if (res.success) {
        toast.success(`Account created! Welcome to PawPal, ${signupName} 🐾`);
        navigate('/profile');
      }
    } catch (err) {
      toast.error('Registration failed. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  
  const handleQuickDemoLogin = async (demoAcc) => {
    try {
      setIsSubmitting(true);
      setLoginEmail(demoAcc.email);
      setLoginPassword('password123');
      const res = await login(demoAcc.email, 'password123');
      if (res.success) {
        toast.success(`Logged in as demo user: ${demoAcc.name} ✨`);
        navigate('/profile');
      }
    } catch (err) {
      toast.error('Quick demo login failed');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleForgotPassword = (e) => {
    e.preventDefault();
    if (!forgotEmail.trim() || !forgotEmail.includes('@')) {
      toast.error('Please enter your registered email address');
      return;
    }
    setForgotModalOpen(false);
    toast.success(`Password reset link sent to ${forgotEmail} 📬`);
    setForgotEmail('');
  };

  return (
    <div className="auth-page-wrapper">
      <div className="auth-container">
        
       
        <div className="auth-hero-panel">
          <div className="hero-top-badge">
            <Sparkles size={15} className="badge-sparkle" />
            <span>PawPal Pet Management Platform</span>
          </div>

          <div className="hero-main-content">
            <h1 className="hero-headline">
              Loving care, <br />
              <span className="hero-headline-highlight">seamlessly managed.</span>
            </h1>
            <p className="hero-description">
              Organize medical records, track vet appointments, set smart daily medication reminders, and give your pets the healthiest, happiest life.
            </p>

           
            <div className="hero-features-list">
              <div className="hero-feature-item">
                <div className="feature-icon-pill coral-pill">
                  <Heart size={18} />
                </div>
                <div>
                  <strong>Comprehensive Health Profiles</strong>
                  <p>Vitals, allergies, microchip IDs, and vaccines at your fingertips.</p>
                </div>
              </div>

              <div className="hero-feature-item">
                <div className="feature-icon-pill forest-pill">
                  <Calendar size={18} />
                </div>
                <div>
                  <strong>Effortless Vet Appointments</strong>
                  <p>Never miss a routine checkup, booster shot, or grooming session.</p>
                </div>
              </div>

              <div className="hero-feature-item">
                <div className="feature-icon-pill yellow-pill">
                  <ShieldCheck size={18} />
                </div>
                <div>
                  <strong>Emergency & Clinic Contacts</strong>
                  <p>Instant access to 24/7 emergency hospitals and your trusted vet clinic.</p>
                </div>
              </div>
            </div>

           
            <div className="hero-social-proof">
              <div className="avatar-group">
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPFI30J7tKOJnwcnSuJ81IFf8ICEJxmiJMXLsIqSRLQw&s=10" alt="Pet parent" />
                <img src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=120&q=80" alt="Pet parent" />
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80" alt="Pet parent" />
              </div>
              <div className="proof-text">
                <strong>Loved by pet lovers everywhere</strong>
                <span>Over 1,200+ pets currently cared for</span>
              </div>
            </div>
          </div>
        </div>

       
        <div className="auth-form-panel">
          <div className="auth-card">
            
            {/* Top Switcher to Admin portal */}
            <div className="portal-header-switch">
              <span className="portal-badge-pet">🐾 Pet Parent Sign In</span>
              <Link to="/admin/login" className="admin-portal-link-btn" title="Go to Admin Portal">
                <ShieldCheck size={14} />
                <span>Admin Login &rarr;</span>
              </Link>
            </div>
            
            {user && (
              <div className="currently-signed-in-alert">
                <div className="current-user-info">
                  <img src={user.avatar || 'https://imgs.search.brave.com/YBfxIS5IWERRvfRlxmf7oLXg_vqC9N0RHt5k6fb80Wc/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9taXIt/czMtY2RuLWNmLmJl/aGFuY2UubmV0L3By/b2plY3RzLzQwNC9l/YmI4YTUyMjM5MTky/ODUuWTNKdmNDd3hO/akl3TERFeU5qY3NN/Q3d3LnBuZw'} alt={user.name} className="current-user-avatar" />
                  <div>
                    <span className="current-user-sub">Currently logged in as</span>
                    <strong>{user.name} {isAdmin && <span className="text-forest font-semibold">(Admin)</span>}</strong>
                  </div>
                </div>
                <div className="current-user-actions">
                  {isAdmin ? (
                    <Link to="/admin" className="btn btn-sm btn-forest">Admin Console</Link>
                  ) : (
                    <Link to="/profile" className="btn btn-sm btn-primary">Go to Profile</Link>
                  )}
                  <button onClick={logout} className="btn btn-sm btn-secondary">Switch</button>
                </div>
              </div>
            )}

          
            <div className="auth-tabs">
              <button
                type="button"
                className={`auth-tab-btn ${mode === 'login' ? 'active' : ''}`}
                onClick={() => setMode('login')}
              >
                Sign In
              </button>
              <button
                type="button"
                className={`auth-tab-btn ${mode === 'signup' ? 'active' : ''}`}
                onClick={() => setMode('signup')}
              >
                Create Account
              </button>
            </div>

           
            {mode === 'login' && (
              <form onSubmit={handleLoginSubmit} className="auth-form slide-in">
                <div className="auth-form-header">
                  <h2>Welcome Back! 🐾</h2>
                  <p>Enter your credentials or choose a quick 1-click demo account below.</p>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="loginEmail">
                    Email Address
                  </label>
                  <div className="auth-input-wrapper">
                    <Mail size={18} className="input-icon-left" />
                    <input
                      id="loginEmail"
                      type="email"
                      className="form-input with-left-icon"
                      placeholder="e.g. sarah.jenkins@pawpal.pet"
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <div className="form-label-row">
                    <label className="form-label" htmlFor="loginPassword">
                      Password
                    </label>
                    <button
                      type="button"
                      className="forgot-link-btn"
                      onClick={() => {
                        setForgotEmail(loginEmail);
                        setForgotModalOpen(true);
                      }}
                    >
                      Forgot password?
                    </button>
                  </div>
                  <div className="auth-input-wrapper">
                    <Lock size={18} className="input-icon-left" />
                    <input
                      id="loginPassword"
                      type={showLoginPassword ? 'text' : 'password'}
                      className="form-input with-left-icon with-right-icon"
                      placeholder="••••••••"
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      required
                    />
                    <button
                      type="button"
                      className="input-icon-right-btn"
                      onClick={() => setShowLoginPassword(!showLoginPassword)}
                      aria-label={showLoginPassword ? 'Hide password' : 'Show password'}
                    >
                      {showLoginPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>

                <div className="form-options-row">
                  <label className="auth-checkbox-label">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                    />
                    <span>Remember me on this device</span>
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn btn-primary btn-auth-submit"
                >
                  {isSubmitting ? (
                    <span>Signing in...</span>
                  ) : (
                    <>
                      <span>Sign In to PawPal</span>
                      <ArrowRight size={18} />
                    </>
                  )}
                </button>

                {/* 1-Click Fast Demo Logins */}
                <div className="demo-accounts-section">
                  <div className="demo-divider">
                    <span>OR 1-CLICK DEMO LOGIN</span>
                  </div>
                  <div className="demo-cards-grid">
                    {demoAccounts.map((acc) => (
                      <button
                        key={acc.email}
                        type="button"
                        className="demo-account-chip"
                        onClick={() => handleQuickDemoLogin(acc)}
                        title={`Login as ${acc.name} (${acc.role})`}
                      >
                        <img src={acc.avatar} alt={acc.name} className="demo-chip-avatar" />
                        <div className="demo-chip-text">
                          <strong>{acc.name}</strong>
                          <small>{acc.role}</small>
                        </div>
                        <Zap size={14} className="demo-chip-bolt" />
                      </button>
                    ))}
                  </div>
                </div>
              </form>
            )}

          
            {mode === 'signup' && (
              <form onSubmit={handleSignupSubmit} className="auth-form slide-in">
                <div className="auth-form-header">
                  <h2>Join the Paw-Nation Family ✨</h2>
                  <p>Create your pet parent profile in seconds.</p>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="signupName">
                    Full Name <span className="required-star">*</span>
                  </label>
                  <div className="auth-input-wrapper">
                    <User size={18} className="input-icon-left" />
                    <input
                      id="signupName"
                      type="text"
                      className="form-input with-left-icon"
                      placeholder="e.g. Sarah Jenkins"
                      value={signupName}
                      onChange={(e) => setSignupName(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="form-grid-2">
                  <div className="form-group">
                    <label className="form-label" htmlFor="signupEmail">
                      Email Address <span className="required-star">*</span>
                    </label>
                    <div className="auth-input-wrapper">
                      <Mail size={18} className="input-icon-left" />
                      <input
                        id="signupEmail"
                        type="email"
                        className="form-input with-left-icon"
                        placeholder="you@domain.com"
                        value={signupEmail}
                        onChange={(e) => setSignupEmail(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="signupPhone">
                      Phone Number
                    </label>
                    <div className="auth-input-wrapper">
                      <Phone size={18} className="input-icon-left" />
                      <input
                        id="signupPhone"
                        type="tel"
                        className="form-input with-left-icon"
                        placeholder="+1 (555) 000-0000"
                        value={signupPhone}
                        onChange={(e) => setSignupPhone(e.target.value)}
                      />
                    </div>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="signupRole">
                    Pet Parent Focus / Role
                  </label>
                  <select
                    id="signupRole"
                    className="form-select"
                    value={signupRole}
                    onChange={(e) => setSignupRole(e.target.value)}
                  >
                    <option value="Dog & Cat Parent">Dog & Cat Parent</option>
                    <option value="Dog Lover & Trainer">Dog Parent / Enthusiast</option>
                    <option value="Cat Guardian">Cat Guardian</option>
                    <option value="Exotics & Small Animals Caretaker">Exotics & Small Animals Caretaker</option>
                    <option value="Multi-Pet Household">Multi-Pet Household</option>
                    <option value="Veterinary Professional">Veterinary Professional / Tech</option>
                  </select>
                </div>

                <div className="form-grid-2">
                  <div className="form-group">
                    <label className="form-label" htmlFor="signupPassword">
                      Password <span className="required-star">*</span>
                    </label>
                    <div className="auth-input-wrapper">
                      <Lock size={18} className="input-icon-left" />
                      <input
                        id="signupPassword"
                        type={showSignupPassword ? 'text' : 'password'}
                        className="form-input with-left-icon with-right-icon"
                        placeholder="Min 6 chars"
                        value={signupPassword}
                        onChange={(e) => setSignupPassword(e.target.value)}
                        required
                      />
                      <button
                        type="button"
                        className="input-icon-right-btn"
                        onClick={() => setShowSignupPassword(!showSignupPassword)}
                      >
                        {showSignupPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="signupConfirmPassword">
                      Confirm Password <span className="required-star">*</span>
                    </label>
                    <div className="auth-input-wrapper">
                      <Lock size={18} className="input-icon-left" />
                      <input
                        id="signupConfirmPassword"
                        type={showSignupPassword ? 'text' : 'password'}
                        className="form-input with-left-icon"
                        placeholder="Repeat password"
                        value={signupConfirmPassword}
                        onChange={(e) => setSignupConfirmPassword(e.target.value)}
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="form-options-row">
                  <label className="auth-checkbox-label">
                    <input
                      type="checkbox"
                      checked={agreeTerms}
                      onChange={(e) => setAgreeTerms(e.target.checked)}
                    />
                    <span>
                      I agree to the <span className="text-forest font-semibold">Terms of Service</span> and <span className="text-forest font-semibold">Privacy Policy</span>
                    </span>
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn btn-coral btn-auth-submit"
                >
                  {isSubmitting ? (
                    <span>Setting up your profile...</span>
                  ) : (
                    <>
                      <span>Create Free Account</span>
                      <ArrowRight size={18} />
                    </>
                  )}
                </button>
              </form>
            )}

            <div className="parent-portal-footer">
              <ShieldCheck size={16} className="text-forest" />
              <span>Are you clinic staff or an administrator? <Link to="/admin/login" className="text-forest font-semibold">Access Admin Portal &rarr;</Link></span>
            </div>

          </div>
        </div>

      </div>

      
      {forgotModalOpen && (
        <div className="modal-backdrop fade-in" onClick={() => setForgotModalOpen(false)}>
          <div className="modal-dialog scale-in" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-title-wrap">
                <HelpCircle size={22} className="text-forest" />
                <h3>Reset Your Password</h3>
              </div>
              <button 
                type="button" 
                className="modal-close-btn" 
                onClick={() => setForgotModalOpen(false)}
              >
                &times;
              </button>
            </div>
            
            <form onSubmit={handleForgotPassword} className="modal-body">
              <p className="forgot-modal-desc">
                Enter your registered email address and we'll send you instructions to reset your account password.
              </p>
              <div className="form-group">
                <label className="form-label" htmlFor="forgotEmail">
                  Registered Email Address
                </label>
                <div className="auth-input-wrapper">
                  <Mail size={18} className="input-icon-left" />
                  <input
                    id="forgotEmail"
                    type="email"
                    className="form-input with-left-icon"
                    placeholder="name@example.com"
                    value={forgotEmail}
                    onChange={(e) => setForgotEmail(e.target.value)}
                    required
                    autoFocus
                  />
                </div>
              </div>

              <div className="modal-actions">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setForgotModalOpen(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Send Reset Link
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
