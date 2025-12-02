import React, { useState } from 'react';
import { 
  FaUsers, 
  FaBell, 
  FaCalendarAlt, 
  FaCog,
  FaEdit,
  FaTrash,
  FaEye,
  FaSearch,
  FaFilter,
  FaUserPlus,
  FaChartPie,
  FaShieldAlt
} from 'react-icons/fa';
import './AdminPage.css';

const AdminPage = () => {
  const [activeTab, setActiveTab] = useState('users');
  const [announcement, setAnnouncement] = useState('');
  
  // Data petani
  const farmersData = [
    { id: 1, name: 'Udin Suparman', phone: '081234567890', area: 'Blok A', status: 'active', reports: 12 },
    { id: 2, name: 'Siti Aisyah', phone: '081298765432', area: 'Blok B', status: 'active', reports: 8 },
    { id: 3, name: 'Jajang Suherman', phone: '081312345678', area: 'Blok C', status: 'inactive', reports: 3 },
    { id: 4, name: 'Ani Sumarni', phone: '081365432198', area: 'Blok D', status: 'active', reports: 15 },
    { id: 5, name: 'Budi Santoso', phone: '081356789012', area: 'Blok A', status: 'pending', reports: 0 }
  ];

  // Data pengumuman
  const announcementsData = [
    { id: 1, title: 'Gotong Royong Minggu Depan', date: '15 Des 2024', status: 'active' },
    { id: 2, title: 'Peringatan Cuaca Ekstrem', date: '10 Des 2024', status: 'expired' },
    { id: 3, title: 'Bantuan Bibit Padi', date: '5 Des 2024', status: 'active' }
  ];

  // Data jadwal
  const schedulesData = [
    { id: 1, title: 'Jadwal Tanam Musim I', date: '20 Jan 2025', type: 'tanam' },
    { id: 2, title: 'Rapat Kelompok Tani', date: '25 Des 2024', type: 'rapat' },
    { id: 3, title: 'Gotong Royong Irigasi', date: '17 Des 2024', type: 'gotong-royong' }
  ];

  // Statistik admin
  const adminStats = {
    totalFarmers: 48,
    activeFarmers: 42,
    totalReports: 156,
    todaysReports: 3
  };

  return (
    <div className="admin-page">
      {/* Admin Header */}
      <div className="admin-header">
        <div className="header-left">
          <h1><FaShieldAlt /> Panel Admin</h1>
          <p>Kelola data petani, pengumuman, dan jadwal</p>
        </div>
        <div className="header-right">
          <div className="admin-profile">
            <div className="admin-avatar">
              <FaCog />
            </div>
            <div className="admin-info">
              <strong>Admin Bojongsoang</strong>
              <span>Terakhir login: Hari ini</span>
            </div>
          </div>
        </div>
      </div>

      {/* Admin Stats */}
      <div className="admin-stats">
        <div className="stat-card">
          <FaUsers />
          <div className="stat-content">
            <h3>Total Petani</h3>
            <div className="stat-value">{adminStats.totalFarmers}</div>
            <p>{adminStats.activeFarmers} aktif</p>
          </div>
        </div>
        
        <div className="stat-card">
          <FaBell />
          <div className="stat-content">
            <h3>Laporan Hari Ini</h3>
            <div className="stat-value">{adminStats.todaysReports}</div>
            <p>Dari {adminStats.totalReports} total</p>
          </div>
        </div>
        
        <div className="stat-card">
          <FaCalendarAlt />
          <div className="stat-content">
            <h3>Jadwal Aktif</h3>
            <div className="stat-value">{schedulesData.length}</div>
            <p>Tanam, rapat, gotong royong</p>
          </div>
        </div>
        
        <div className="stat-card">
          <FaChartPie />
          <div className="stat-content">
            <h3>Pengumuman</h3>
            <div className="stat-value">{announcementsData.length}</div>
            <p>{announcementsData.filter(a => a.status === 'active').length} aktif</p>
          </div>
        </div>
      </div>

      {/* Admin Tabs */}
      <div className="admin-tabs">
        <button 
          className={`tab-btn ${activeTab === 'users' ? 'active' : ''}`}
          onClick={() => setActiveTab('users')}
        >
          <FaUsers /> Kelola Petani
        </button>
        <button 
          className={`tab-btn ${activeTab === 'announcements' ? 'active' : ''}`}
          onClick={() => setActiveTab('announcements')}
        >
          <FaBell /> Pengumuman
        </button>
        <button 
          className={`tab-btn ${activeTab === 'schedules' ? 'active' : ''}`}
          onClick={() => setActiveTab('schedules')}
        >
          <FaCalendarAlt /> Jadwal
        </button>
      </div>

      {/* Tab Content */}
      <div className="admin-content">
        {activeTab === 'users' && (
          <div className="users-management">
            <div className="section-header">
              <h2>Manajemen Akun Petani</h2>
              <button className="add-btn">
                <FaUserPlus /> Tambah Petani
              </button>
            </div>

            {/* Search & Filter */}
            <div className="search-filter">
              <div className="search-box">
                <FaSearch />
                <input type="text" placeholder="Cari nama atau nomor HP..." />
              </div>
              <div className="filter-options">
                <FaFilter />
                <select>
                  <option value="all">Semua Status</option>
                  <option value="active">Aktif</option>
                  <option value="inactive">Tidak Aktif</option>
                  <option value="pending">Menunggu</option>
                </select>
              </div>
            </div>

            {/* Farmers Table */}
            <div className="farmers-table">
              <table>
                <thead>
                  <tr>
                    <th>Nama</th>
                    <th>Nomor HP</th>
                    <th>Area</th>
                    <th>Laporan</th>
                    <th>Status</th>
                    <th>Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {farmersData.map(farmer => (
                    <tr key={farmer.id}>
                      <td>
                        <div className="farmer-info">
                          <div className="farmer-avatar">
                            {farmer.name.charAt(0)}
                          </div>
                          <div className="farmer-name">
                            <strong>{farmer.name}</strong>
                            <small>ID: {farmer.id.toString().padStart(3, '0')}</small>
                          </div>
                        </div>
                      </td>
                      <td>{farmer.phone}</td>
                      <td>
                        <span className="area-badge">{farmer.area}</span>
                      </td>
                      <td>
                        <span className="reports-count">{farmer.reports}</span>
                      </td>
                      <td>
                        <span className={`status-badge ${farmer.status}`}>
                          {farmer.status === 'active' ? 'Aktif' : 
                           farmer.status === 'inactive' ? 'Nonaktif' : 'Menunggu'}
                        </span>
                      </td>
                      <td>
                        <div className="action-buttons">
                          <button className="action-btn view">
                            <FaEye /> Lihat
                          </button>
                          <button className="action-btn edit">
                            <FaEdit /> Edit
                          </button>
                          <button className="action-btn delete">
                            <FaTrash /> Hapus
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Quick Actions */}
            <div className="quick-actions">
              <h3>Aksi Massal</h3>
              <div className="bulk-actions">
                <button className="bulk-btn activate">Aktifkan Semua</button>
                <button className="bulk-btn reset">Reset Password</button>
                <button className="bulk-btn export">Ekspor Data</button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'announcements' && (
          <div className="announcements-management">
            <div className="section-header">
              <h2>Kelola Pengumuman</h2>
            </div>

            {/* Create Announcement */}
            <div className="create-announcement">
              <h3>Buat Pengumuman Baru</h3>
              <div className="announcement-form">
                <input 
                  type="text" 
                  placeholder="Judul pengumuman..."
                  value={announcement}
                  onChange={(e) => setAnnouncement(e.target.value)}
                />
                <textarea 
                  placeholder="Isi pengumuman..."
                  rows="4"
                ></textarea>
                <div className="form-actions">
                  <select>
                    <option value="all">Kirim ke Semua</option>
                    <option value="blok-a">Blok A saja</option>
                    <option value="blok-b">Blok B saja</option>
                  </select>
                  <div className="button-group">
                    <button className="send-btn whatsapp">📱 WhatsApp</button>
                    <button className="send-btn broadcast">📢 Broadcast</button>
                    <button className="save-btn">💾 Simpan</button>
                  </div>
                </div>
              </div>
            </div>

            {/* Announcements List */}
            <div className="announcements-list">
              <h3>Pengumuman Terakhir</h3>
              {announcementsData.map(announcement => (
                <div key={announcement.id} className="announcement-card">
                  <div className="announcement-header">
                    <h4>{announcement.title}</h4>
                    <span className={`announcement-status ${announcement.status}`}>
                      {announcement.status === 'active' ? 'Aktif' : 'Kadaluarsa'}
                    </span>
                  </div>
                  <div className="announcement-details">
                    <span className="date">{announcement.date}</span>
                    <span className="recipients">Dikirim ke: 48 petani</span>
                  </div>
                  <div className="announcement-actions">
                    <button className="edit-btn"><FaEdit /> Edit</button>
                    <button className="resend-btn"><FaBell /> Kirim Ulang</button>
                    <button className="delete-btn"><FaTrash /> Hapus</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'schedules' && (
          <div className="schedules-management">
            <div className="section-header">
              <h2>Kelola Jadwal</h2>
              <button className="add-btn">
                <FaCalendarAlt /> Tambah Jadwal
              </button>
            </div>

            {/* Schedules Grid */}
            <div className="schedules-grid">
              {schedulesData.map(schedule => (
                <div key={schedule.id} className="schedule-card">
                  <div className="schedule-header">
                    <h4>{schedule.title}</h4>
                    <span className={`schedule-type ${schedule.type}`}>
                      {schedule.type === 'tanam' ? '🌾 Tanam' : 
                       schedule.type === 'rapat' ? '👥 Rapat' : '🤝 Gotong Royong'}
                    </span>
                  </div>
                  <div className="schedule-date">
                    <FaCalendarAlt />
                    <span>{schedule.date}</span>
                  </div>
                  <div className="schedule-actions">
                    <button className="edit-btn"><FaEdit /> Edit</button>
                    <button className="notify-btn"><FaBell /> Ingatkan</button>
                    <button className="delete-btn"><FaTrash /> Hapus</button>
                  </div>
                </div>
              ))}
            </div>

            {/* Calendar Preview */}
            <div className="calendar-preview">
              <h3>Kalender Kegiatan</h3>
              <div className="calendar-placeholder">
                <div className="calendar-header">
                  <span>Desember 2024</span>
                </div>
                <div className="calendar-grid">
                  {/* Calendar days would go here */}
                  <div className="calendar-day event">17</div>
                  <div className="calendar-day">18</div>
                  <div className="calendar-day event">25</div>
                  {/* ... more days */}
                </div>
                <div className="calendar-legend">
                  <div className="legend-item">
                    <span className="legend-dot tanam"></span>
                    <span>Jadwal Tanam</span>
                  </div>
                  <div className="legend-item">
                    <span className="legend-dot rapat"></span>
                    <span>Rapat</span>
                  </div>
                  <div className="legend-item">
                    <span className="legend-dot gotong-royong"></span>
                    <span>Gotong Royong</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Admin Footer */}
      <div className="admin-footer">
        <p>
          <FaShieldAlt /> <strong>Hanya untuk Admin</strong> - 
          Data sensitif, jangan bagikan akses kepada siapapun
        </p>
        <button className="logout-btn">🚪 Logout Admin</button>
      </div>
    </div>
  );
};

export default AdminPage;