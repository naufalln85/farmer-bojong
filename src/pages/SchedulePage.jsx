import React from 'react';
import './PageTemplate.css';

const SchedulePage = () => {
  return (
    <div className="page-template">
      <div className="page-header">
        <h1>📅 Jadwal Tanam & Kegiatan</h1>
        <p>Kelola jadwal tanam dan agenda kegiatan desa</p>
      </div>
      <div className="page-content">
        <div className="coming-soon">
          <div className="construction-icon">📅</div>
          <h2>Kalender Tanam Segera Hadir</h2>
          <p>Fitur jadwal tanam dan agenda akan segera tersedia</p>
        </div>
      </div>
    </div>
  );
};

export default SchedulePage;