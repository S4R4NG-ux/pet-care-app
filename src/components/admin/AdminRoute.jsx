import React from 'react';
import { Navigate, Link } from 'react-router-dom';
import { ShieldAlert, ArrowLeft, LogIn, Lock } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function AdminRoute({ children }) {
  const { user, isAdmin, isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }

  if (!isAdmin) {
    return (
      <div className="admin-access-denied-wrapper fade-in">
        <div className="admin-access-denied-card scale-in">
          <div className="access-denied-icon-wrap">
            <ShieldAlert size={48} className="text-danger" />
          </div>
          <h2>Admin Clearance Required</h2>
          <p className="access-denied-desc">
            You are currently logged in as <strong>{user.name}</strong> (<em>{user.role || 'Pet Parent'}</em>). 
            This console is reserved exclusively for veterinary clinic staff and platform administrators.
          </p>

          <div className="access-denied-meta">
            <div className="security-notice">
              <Lock size={16} />
              <span>Restricted Access Area • Security Level: Administrator</span>
            </div>
          </div>

          <div className="access-denied-actions">
            <Link to="/admin/login" className="btn btn-coral">
              <LogIn size={18} />
              <span>Sign In as Administrator</span>
            </Link>
            <Link to="/" className="btn btn-secondary">
              <ArrowLeft size={18} />
              <span>Back to Pet Parent Dashboard</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return children;
}
