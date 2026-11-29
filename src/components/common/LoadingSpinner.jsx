import React from 'react';


export default function LoadingSpinner({ message = 'Loading pet data...' }) {
  return (
    <div className="loading-container">
      <div className="paw-loader">
        <svg viewBox="0 0 100 100" className="animated-paw-svg">
          <ellipse cx="50" cy="62" rx="20" ry="16" fill="#E06D53" />
          <circle cx="30" cy="40" r="8" fill="#1B3B2B" />
          <circle cx="44" cy="30" r="8" fill="#F5B700" />
          <circle cx="58" cy="30" r="8" fill="#F5B700" />
          <circle cx="71" cy="40" r="8" fill="#1B3B2B" />
        </svg>
      </div>
      <p className="loading-text">{message}</p>
    </div>
  );
}
