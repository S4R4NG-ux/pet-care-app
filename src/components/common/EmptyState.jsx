import React from 'react';
import { Plus } from 'lucide-react';


export default function EmptyState({ 
  icon = '🐾', 
  title = 'No items found', 
  description = 'Get started by creating your first entry.', 
  actionText, 
  onAction 
}) {
  return (
    <div className="empty-state-card">
      <div className="empty-state-icon">{icon}</div>
      <h3 className="empty-state-title">{title}</h3>
      <p className="empty-state-description">{description}</p>
      {actionText && onAction && (
        <button className="btn btn-primary empty-state-btn" onClick={onAction}>
          <Plus size={16} className="btn-icon" />
          <span>{actionText}</span>
        </button>
      )}
    </div>
  );
}
