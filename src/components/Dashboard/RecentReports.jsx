import React from 'react';
import './RecentReports.css';

const RecentReports = () => {
  const reports = [
    { location: 'Blok A', time: '2 jam lalu', level: 'Tinggi' },
    { location: 'Blok C', time: '5 jam lalu', level: 'Sedang' },
    { location: 'Blok D', time: '1 hari lalu', level: 'Rendah' }
  ];

  const getLevelColor = (level) => {
    switch(level) {
      case 'Tinggi': return 'level-high';
      case 'Sedang': return 'level-medium';
      case 'Rendah': return 'level-low';
      default: return '';
    }
  };

  return (
    <div className="recent-reports">
      <h3>📋 Laporan Terbaru</h3>
      
      <div className="reports-list">
        {reports.map((report, index) => (
          <div key={index} className="report-item">
            <div className="report-content">
              <div className="report-header">
                <span className={`report-level ${getLevelColor(report.level)}`}>
                  {report.level}
                </span>
                <span className="report-time">🕐 {report.time}</span>
              </div>
              <div className="report-location">📍 {report.location}</div>
            </div>
            <button className="view-btn">Lihat</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentReports;