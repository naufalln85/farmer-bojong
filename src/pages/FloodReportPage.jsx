import React from 'react';
import './PageTemplate.css';

const FloodReportPage = () => {
  return (
    <div className="page-template">
      <div className="page-header">
        <h1>💧 Laporan Banjir</h1>
        <p>Laporkan kondisi sawah tergenang secara real-time</p>
      </div>
      <div className="page-content">
        <div className="coming-soon">
          <div className="construction-icon">📝</div>
          <h2>Form Laporan Segera Hadir</h2>
          <p>Fitur pelaporan banjir dengan upload foto sedang dikembangkan</p>
        </div>
      </div>
    </div>
  );
};

export default FloodReportPage;