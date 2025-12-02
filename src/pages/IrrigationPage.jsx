import React, { useState } from 'react';
import { 
  FaUsers, 
  FaCalendarAlt, 
  FaMapMarkerAlt, 
  FaCheckCircle,
  FaUserPlus,
  FaChartLine 
} from 'react-icons/fa';
import './IrrigationPage.css';

const IrrigationPage = () => {
  const [activeTab, setActiveTab] = useState('jadwal');

  // Data jadwal gotong royong
  const irrigationSchedule = [
    { 
      id: 1, 
      task: 'Bersihkan saluran irigasi Blok A', 
      date: '15 Des 2024', 
      time: '08:00 - 12:00',
      location: 'Blok A, Sawah Pak Udin',
      participants: 8,
      maxParticipants: 15,
      status: 'aktif'
    },
    { 
      id: 2, 
      task: 'Perbaikan pintu air utama', 
      date: '17 Des 2024', 
      time: '09:00 - 14:00',
      location: 'Pintu Air Utama',
      participants: 5,
      maxParticipants: 10,
      status: 'aktif'
    },
    { 
      id: 3, 
      task: 'Pembersihan drainase Blok C', 
      date: '20 Des 2024', 
      time: '07:00 - 11:00',
      location: 'Blok C',
      participants: 12,
      maxParticipants: 20,
      status: 'penuh'
    }
  ];

  // Data riwayat gotong royong
  const historyData = [
    { 
      task: 'Perbaikan tanggul', 
      date: '10 Des 2024', 
      participants: 15,
      status: 'selesai'
    },
    { 
      task: 'Pembersihan saluran', 
      date: '5 Des 2024', 
      participants: 10,
      status: 'selesai'
    }
  ];

  // Data partisipan aktif
  const topParticipants = [
    { name: 'Pak Udin', contributions: 12, role: 'Koordinator' },
    { name: 'Bu Siti', contributions: 10, role: 'Anggota Aktif' },
    { name: 'Pak Jaja', contributions: 8, role: 'Anggota' },
    { name: 'Bu Ani', contributions: 7, role: 'Anggota' }
  ];

  return (
    <div className="irrigation-page">
      {/* Header */}
      <div className="page-header">
        <h1><FaUsers /> Sistem Gotong Royong Irigasi</h1>
        <p>Jadwal kerja bakti pemeliharaan saluran air desa</p>
      </div>

      {/* Tabs Navigation */}
      <div className="tabs-container">
        <button 
          className={`tab-btn ${activeTab === 'jadwal' ? 'active' : ''}`}
          onClick={() => setActiveTab('jadwal')}
        >
          <FaCalendarAlt /> Jadwal Aktif
        </button>
        <button 
          className={`tab-btn ${activeTab === 'riwayat' ? 'active' : ''}`}
          onClick={() => setActiveTab('riwayat')}
        >
          <FaCheckCircle /> Riwayat
        </button>
        <button 
          className={`tab-btn ${activeTab === 'partisipan' ? 'active' : ''}`}
          onClick={() => setActiveTab('partisipan')}
        >
          <FaUserPlus /> Partisipan
        </button>
      </div>

      {/* Content berdasarkan tab aktif */}
      <div className="tab-content">
        {activeTab === 'jadwal' && (
          <div className="schedule-section">
            <div className="section-header">
              <h2>Jadwal Gotong Royong Mendatang</h2>
              <button className="create-btn">
                <FaUsers /> Buat Jadwal Baru
              </button>
            </div>

            <div className="schedule-grid">
              {irrigationSchedule.map((item) => (
                <div key={item.id} className="schedule-card">
                  <div className="card-header">
                    <h3>{item.task}</h3>
                    <span className={`status-badge ${item.status}`}>
                      {item.status === 'aktif' ? '📅 Terbuka' : '✅ Penuh'}
                    </span>
                  </div>
                  
                  <div className="card-details">
                    <div className="detail-item">
                      <FaCalendarAlt />
                      <div>
                        <strong>Tanggal:</strong> {item.date}
                      </div>
                    </div>
                    <div className="detail-item">
                      <FaCalendarAlt />
                      <div>
                        <strong>Waktu:</strong> {item.time}
                      </div>
                    </div>
                    <div className="detail-item">
                      <FaMapMarkerAlt />
                      <div>
                        <strong>Lokasi:</strong> {item.location}
                      </div>
                    </div>
                  </div>

                  <div className="participants-info">
                    <div className="progress-container">
                      <div className="progress-label">
                        Partisipan: {item.participants}/{item.maxParticipants}
                      </div>
                      <div className="progress-bar">
                        <div 
                          className="progress-fill"
                          style={{ width: `${(item.participants / item.maxParticipants) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                    
                    <button className={`join-btn ${item.status === 'penuh' ? 'disabled' : ''}`}>
                      {item.status === 'aktif' ? 'Gabung' : 'Penuh'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'riwayat' && (
          <div className="history-section">
            <h2>Riwayat Gotong Royong</h2>
            <div className="stats-cards">
              <div className="stat-card">
                <h3>Total Kegiatan</h3>
                <div className="stat-value">24</div>
                <p>Dalam 3 bulan terakhir</p>
              </div>
              <div className="stat-card">
                <h3>Partisipan Rata-rata</h3>
                <div className="stat-value">12</div>
                <p>Orang per kegiatan</p>
              </div>
              <div className="stat-card">
                <h3>Terselesaikan</h3>
                <div className="stat-value">100%</div>
                <p>Semua kegiatan selesai</p>
              </div>
            </div>

            <div className="history-list">
              <h3>Kegiatan Terakhir</h3>
              {historyData.map((item, index) => (
                <div key={index} className="history-item">
                  <div className="history-info">
                    <h4>{item.task}</h4>
                    <p>Tanggal: {item.date} • Partisipan: {item.participants} orang</p>
                  </div>
                  <span className="status-complete">
                    <FaCheckCircle /> Selesai
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'partisipan' && (
          <div className="participants-section">
            <h2>Partisipan Aktif Desa</h2>
            
            <div className="leaderboard">
              <h3><FaChartLine /> Peringkat Partisipan</h3>
              {topParticipants.map((participant, index) => (
                <div key={index} className="participant-row">
                  <div className="rank">#{index + 1}</div>
                  <div className="participant-info">
                    <div className="participant-name">{participant.name}</div>
                    <div className="participant-role">{participant.role}</div>
                  </div>
                  <div className="contributions">
                    <span className="contribution-count">{participant.contributions}</span>
                    <span className="contribution-label">kegiatan</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="invite-section">
              <h3>Ajak Tetangga Bergabung</h3>
              <p>Bagikan jadwal gotong royong kepada petani lain</p>
              <div className="share-buttons">
                <button className="share-btn whatsapp">📱 WhatsApp</button>
                <button className="share-btn telegram">✈️ Telegram</button>
                <button className="share-btn print">🖨️ Cetak Jadwal</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default IrrigationPage;