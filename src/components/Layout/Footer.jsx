import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>🌾 SIPERTANI BOJONGSOANG</h3>
            <p>Sistem Informasi Petani Cerdas</p>
            <p>Desa Bojongsoang, Bandung</p>
          </div>
          
          <div className="footer-section">
            <h4>Kontak</h4>
            <p>📞 0812-3456-7890</p>
            <p>📧 sipertani@bojongsoang.desa.id</p>
          </div>
          
          <div className="footer-section">
            <h4>Didukung Oleh</h4>
            <p>Kelompok Tani Bojongsoang</p>
            <p>Pemerintah Desa Bojongsoang</p>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>© 2024 SIPERTANI Bojongsoang - Dibangun dengan ❤️ untuk Petani Indonesia</p>
          <p>Versi 1.0.0</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;