import React from 'react';
import { Heart, ShieldCheck, HelpCircle } from 'lucide-react';


export default function Footer() {
  return (
    <footer className="footer-main">
      <div className="footer-container">
        <div className="footer-brand">
          <div className="footer-logo">
            <span className="footer-paw">🐾</span>
            <strong>Paw-Nation</strong>
          </div>
          <p className="footer-desc">
            Your friendly companion for happy, healthy, and organized pet care.
          </p>
        </div>

        <div className="footer-info">
          <div className="footer-pill">
            <ShieldCheck size={16} className="text-forest" />
            <span>Build By Sarang</span>
          </div>
          <p className="footer-copy">
            Built with React & JSON Server • Made with <Heart size={14} className="heart-icon inline-icon" /> for pet lovers
          </p>
        </div>
      </div>
    </footer>
  );
}
