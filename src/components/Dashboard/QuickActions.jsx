import React from 'react';
import './QuickActions.css';

const QuickActions = () => {
  const actions = [
    { icon: '📝', label: 'Lapor Banjir', color: '#DC3545' },
    { icon: '📸', label: 'Upload Foto', color: '#2196F3' },
    { icon: '📊', label: 'Lihat Grafik', color: '#4CAF50' },
    { icon: '💬', label: 'Forum Diskusi', color: '#FF9800' },
    { icon: '❓', label: 'Bantuan', color: '#9C27B0' },
    { icon: '⚙️', label: 'Pengaturan', color: '#607D8B' }
  ];

  return (
    <div className="quick-actions">
      <h3>⚡ Aksi Cepat</h3>
      
      <div className="actions-grid">
        {actions.map((action, index) => (
          <button 
            key={index} 
            className="action-btn"
            style={{ backgroundColor: action.color }}
          >
            <span className="action-icon">{action.icon}</span>
            <span className="action-label">{action.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;