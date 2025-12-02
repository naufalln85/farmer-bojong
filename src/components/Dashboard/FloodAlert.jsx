import React from 'react';
import './FloodAlert.css';

const FloodAlert = ({ alerts }) => {
  const alertData = alerts || [
    { level: 'tinggi', location: 'Blok A', time: '2 jam lalu' },
    { level: 'sedang', location: 'Blok C', time: '5 jam lalu' }
  ];

  const getAlertColor = (level) => {
    switch(level) {
      case 'tinggi': return 'alert-high';
      case 'sedang': return 'alert-medium';
      case 'rendah': return 'alert-low';
      default: return '';
    }
  };

  return (
    <div className="flood-alert-card">
      <div className="alert-header">
        <h3>⚠️ Peringatan Banjir</h3>
        <div className="alert-badge">Live</div>
      </div>

      {alertData.length === 0 ? (
        <div className="no-alerts">
          <div className="safe-icon">✅</div>
          <p>Tidak ada laporan banjir</p>
        </div>
      ) : (
        <div className="alert-list">
          {alertData.map((alert, index) => (
            <div key={index} className={`alert-item ${getAlertColor(alert.level)}`}>
              <div className="alert-content">
                <div className="alert-title">
                  Banjir {alert.level}
                </div>
                <div className="alert-details">
                  <span className="detail-item">📍 {alert.location}</span>
                  <span className="detail-item">🕐 {alert.time}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="alert-footer">
        <button className="report-btn">📝 Laporkan Banjir</button>
      </div>
    </div>
  );
};

export default FloodAlert;