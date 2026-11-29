import React from 'react';

export default function Badge({ variant = 'default', children, icon: Icon, className = '' }) {
  const getBadgeClass = () => {
    switch (variant) {
      case 'forest':
      case 'success':
      case 'completed':
        return 'badge-forest';
      case 'coral':
      case 'danger':
      case 'overdue':
        return 'badge-coral';
      case 'yellow':
      case 'warning':
      case 'scheduled':
        return 'badge-yellow';
      case 'purple':
      case 'grooming':
        return 'badge-purple';
      case 'blue':
      case 'medication':
        return 'badge-blue';
      case 'teal':
      case 'checkup':
        return 'badge-teal';
      default:
        return 'badge-neutral';
    }
  };

  return (
    <span className={`badge ${getBadgeClass()} ${className}`}>
      {Icon && <Icon size={12} className="badge-icon" />}
      <span>{children}</span>
    </span>
  );
}
