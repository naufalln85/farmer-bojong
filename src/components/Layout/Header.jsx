import React from 'react';
import { 
  FaPlus, 
  FaCamera, 
  FaChartLine, 
  FaUsers,
  FaQuestionCircle,
  FaCog 
} from 'react-icons/fa';

const QuickActions = () => {
  const actions = [
    { icon: <FaPlus />, label: 'Lapor Banjir', color: '#DC3545' },
    { icon: <FaCamera />, label: 'Upload Foto', color: '#2196F3' },
    { icon: <FaChartLine />, label: 'Lihat Grafik', color: '#4CAF50' },
    { icon: <FaUsers />, label: 'Forum Diskusi', color: '#FF9800' },
    { icon: <FaQuestionCircle />, label: 'Bantuan', color: '#9C27B0' },
    { icon: <FaCog />, label: 'Pengaturan', color: '#607D8B' }
  ];

  return (
    <div className="quick-actions">
      <h3>⚡ Aksi Cepat</h3>
      
      <div className="actions-grid">
        {actions.map((action, index) => (
          <button 
            key={index} 
            className="action-btn"
            style={{ '--action-color': action.color }}
          >
            <div className="action-icon" style={{ backgroundColor: action.color }}>
              {action.icon}
            </div>
            <span className="action-label">{action.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;