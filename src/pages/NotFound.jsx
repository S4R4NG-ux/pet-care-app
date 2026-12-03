import React from 'react';
import { Link } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';

/**
 * 🐾 404 Not Found Page
 */
export default function NotFound() {
  return (
    <div className="page-container not-found-page">
      <div className="not-found-card scale-in">
        <div className="not-found-emoji">🐾❓</div>
        <h1 className="not-found-title">Oops! Page Not Found</h1>
        <p className="not-found-text">
          Looks like this pet trail led to a dead end! The page you're looking for doesn't exist or has moved.
        </p>
        <div className="not-found-actions">
          <Link to="/" className="btn btn-primary">
            <Home size={18} className="btn-icon" />
            <span>Return to Dashboard</span>
          </Link>
          <Link to="/pets" className="btn btn-secondary">
            <ArrowLeft size={18} className="btn-icon" />
            <span>View Pets</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
