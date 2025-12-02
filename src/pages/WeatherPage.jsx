import React from 'react';
import './PageTemplate.css';

const WeatherPage = () => {
  return (
    <div className="page-template">
      <div className="page-header">
        <h1>🌤️ Sistem Peringatan Dini Cuaca</h1>
        <p>Pantau cuaca dan antisipasi banjir dengan informasi real-time</p>
      </div>
      
      <div className="page-content">
        <div className="coming-soon">
          <div className="construction-icon">🚧</div>
          <h2>Halaman dalam Pengembangan</h2>
          <p>Fitur lengkap sistem peringatan cuaca akan segera hadir!</p>
          <div className="features-list">
            <div className="feature-item">
              <span className="feature-icon">⛈️</span>
              <span>Prediksi cuaca 3 hari</span>
            </div>
            <div className="feature-item">
              <span className="feature-icon">📱</span>
              <span>Notifikasi WhatsApp</span>
            </div>
            <div className="feature-item">
              <span className="feature-icon">⚠️</span>
              <span>Peringatan risiko banjir</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherPage;