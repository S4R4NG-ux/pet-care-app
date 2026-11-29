import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  ShieldCheck, 
  Lock, 
  Mail, 
  KeyRound, 
  Eye, 
  EyeOff, 
  ArrowRight, 
  ArrowLeft,
  Sparkles, 
  Activity, 
  Database, 
  Users, 
  Zap,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export default function AdminLogin() {
  const navigate = useNavigate();
  const { loginAdmin, demoAdminAccounts, user, isAdmin, logout } = useAuth();
  const toast = useToast();

  const [adminEmail, setAdminEmail] = useState('admin@pawpal.pet');
  const [adminPassword, setAdminPassword] = useState('admin123');
  const [adminKey, setAdminKey] = useState('PAW-ADMIN-99');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [rememberSession, setRememberSession] = useState(true);

  const handleAdminSubmit = async (e) => {
    e.preventDefault();
    if (!adminEmail.trim()) {
      toast.error('Please enter administrator email');
      return;
    }
    if (!adminPassword) {
      toast.error('Please enter administrator password');
      return;
    }

    try {
      setIsSubmitting(true);
      const res = await loginAdmin(adminEmail, adminPassword, adminKey);
      if (res.success) {
        toast.success(`Welcome to Admin Console, ${res.user.name}! 🛡️`);
        navigate('/admin');
      }
    } catch (err) {
      toast.error(err.message || 'Administrator authentication failed. Verify credentials.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleQuickDemoAdmin = async (demoAdmin) => {
    try {
      setIsSubmitting(true);
      setAdminEmail(demoAdmin.email);
      setAdminPassword('admin123');
      setAdminKey(demoAdmin.adminKey || 'PAW-ADMIN-99');
      const res = await loginAdmin(demoAdmin.email, 'admin123', demoAdmin.adminKey || 'PAW-ADMIN-99');
      if (res.success) {
        toast.success(`Authenticated as Admin: ${demoAdmin.name} 🛡️`);
        navigate('/admin');
      }
    } catch (err) {
      toast.error('Demo admin login failed');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="admin-auth-page-wrapper">
      <div className="admin-auth-container">
        
       
        <div className="admin-auth-hero">
          <div className="admin-hero-badge">
            <ShieldCheck size={16} className="text-emerald" />
            <span>PAW-NATION CENTRAL COMMAND • RESTRICTED</span>
          </div>

          <div className="admin-hero-content">
            <h1 className="admin-hero-title">
              Veterinary & <br />
              <span className="admin-hero-highlight">Admin Control Portal</span>
            </h1>
            <p className="admin-hero-desc">
              Master administration console for clinic managers, veterinary directors, and platform operators. Manage patient records, global appointments, and user accounts.
            </p>

            <div className="admin-spec-cards">
              <div className="admin-spec-card">
                <div className="spec-icon forest-spec">
                  <Database size={20} />
                </div>
                <div>
                  <strong>Master Pet Database</strong>
                  <p>Centralized records, microchips, and health registries.</p>
                </div>
              </div>

              <div className="admin-spec-card">
                <div className="spec-icon coral-spec">
                  <Activity size={20} />
                </div>
                <div>
                  <strong>Clinic Operations & Triage</strong>
                  <p>Global appointment queues, reminders, and care logs.</p>
                </div>
              </div>

              <div className="admin-spec-card">
                <div className="spec-icon yellow-spec">
                  <Users size={20} />
                </div>
                <div>
                  <strong>Pet Parent Directory</strong>
                  <p>Owner profiles, contact records, and access permissions.</p>
                </div>
              </div>
            </div>

            <div className="admin-security-status">
              <div className="security-item">
                <CheckCircle2 size={16} className="text-emerald" />
                <span>256-Bit SSL Encryption</span>
              </div>
              <div className="security-item">
                <CheckCircle2 size={16} className="text-emerald" />
                <span>Role-Based Clearance Guard</span>
              </div>
              <div className="security-item">
                <CheckCircle2 size={16} className="text-emerald" />
                <span>Audit Trail Logging</span>
              </div>
            </div>
          </div>
        </div>

        <div className="admin-auth-form-panel">
          <div className="admin-auth-card">
            
           
            <div className="admin-top-switch">
              <Link to="/login" className="back-to-parent-link">
                <ArrowLeft size={16} />
                <span>Pet Parent Login</span>
              </Link>
              <div className="portal-badge-pill">
                <ShieldCheck size={14} />
                <span>Admin Clearance</span>
              </div>
            </div>

           
            {user && (
              <div className={`admin-user-status-card ${isAdmin ? 'status-is-admin' : 'status-is-parent'}`}>
                <img 
                  src={user.avatar || 'https://imgs.search.brave.com/0L1Fjjt0x5V18rL5XMN2O5i12KfxS53LN2OPLNWjNAc/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93YWxs/cGFwZXJjYXZlLmNv/bS93cC93cDIyOTgy/ODIuanBn'} 
                  alt={user.name} 
                  className="admin-status-avatar" 
                />
                <div className="admin-status-info">
                  <div className="admin-status-top">
                    <strong>{user.name}</strong>
                    <span className="role-tag">{isAdmin ? 'Admin' : 'Pet Parent'}</span>
                  </div>
                  <small>{user.email}</small>
                </div>
                <div className="admin-status-actions">
                  {isAdmin ? (
                    <Link to="/admin" className="btn btn-xs btn-primary">Go to Console</Link>
                  ) : (
                    <button onClick={logout} className="btn btn-xs btn-secondary">Switch</button>
                  )}
                </div>
              </div>
            )}

            <div className="admin-form-header">
              <div className="admin-header-icon-box">
                <Lock size={22} className="text-forest" />
              </div>
              <div>
                <h2>Admin Verification</h2>
                <p>Enter staff credentials or select a 1-click admin demo below.</p>
              </div>
            </div>

            <form onSubmit={handleAdminSubmit} className="admin-form slide-in">
              <div className="form-group">
                <label className="form-label" htmlFor="adminEmail">
                  Staff Email Address
                </label>
                <div className="auth-input-wrapper">
                  <Mail size={18} className="input-icon-left text-muted" />
                  <input
                    id="adminEmail"
                    type="email"
                    className="form-input with-left-icon"
                    placeholder="admin@pawpal.pet"
                    value={adminEmail}
                    onChange={(e) => setAdminEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="adminPassword">
                  Security Password
                </label>
                <div className="auth-input-wrapper">
                  <Lock size={18} className="input-icon-left text-muted" />
                  <input
                    id="adminPassword"
                    type={showPassword ? 'text' : 'password'}
                    className="form-input with-left-icon with-right-icon"
                    placeholder="••••••••"
                    value={adminPassword}
                    onChange={(e) => setAdminPassword(e.target.value)}
                    required
                  />
                  <button
                    type="button"
                    className="input-icon-right-btn"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <div className="form-group">
                <div className="form-label-row">
                  <label className="form-label" htmlFor="adminKey">
                    Clinic Admin Passkey <span className="text-muted">(Optional for demo)</span>
                  </label>
                  <span className="key-hint">Demo Key: PAW-ADMIN-99</span>
                </div>
                <div className="auth-input-wrapper">
                  <KeyRound size={18} className="input-icon-left text-muted" />
                  <input
                    id="adminKey"
                    type="text"
                    className="form-input with-left-icon"
                    placeholder="PAW-ADMIN-99"
                    value={adminKey}
                    onChange={(e) => setAdminKey(e.target.value)}
                  />
                </div>
              </div>

              <div className="form-options-row">
                <label className="auth-checkbox-label">
                  <input
                    type="checkbox"
                    checked={rememberSession}
                    onChange={(e) => setRememberSession(e.target.checked)}
                  />
                  <span>Keep secure session active</span>
                </label>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn btn-forest btn-admin-submit"
              >
                {isSubmitting ? (
                  <span>Authenticating clearance...</span>
                ) : (
                  <>
                    <ShieldCheck size={18} />
                    <span>Access Admin Console</span>
                    <ArrowRight size={18} />
                  </>
                )}
              </button>

            
              <div className="admin-demo-section">
                <div className="admin-demo-divider">
                  <span>1-CLICK DEMO ADMIN LOGINS</span>
                </div>
                <div className="admin-demo-grid">
                  {demoAdminAccounts.map((acc) => (
                    <button
                      key={acc.email}
                      type="button"
                      className="admin-demo-chip"
                      onClick={() => handleQuickDemoAdmin(acc)}
                      title={`Sign in as ${acc.name}`}
                    >
                      <img src={acc.avatar} alt={acc.name} className="admin-demo-avatar" />
                      <div className="admin-demo-info">
                        <strong>{acc.name}</strong>
                        <small>{acc.role}</small>
                      </div>
                      <Zap size={14} className="admin-demo-bolt" />
                    </button>
                  ))}
                </div>
              </div>
            </form>

            <div className="admin-card-footer">
              <p>
                Not an administrator?{' '}
                <Link to="/login" className="text-coral font-semibold">
                  Sign in to Pet Parent Portal &rarr;
                </Link>
              </p>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
