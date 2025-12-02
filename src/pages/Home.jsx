import React, { useState, useEffect } from 'react';
import { 
  useNavigate
  // Hapus Link karena tidak digunakan
} from 'react-router-dom';
import './Home.css';
import { 
  FaTractor, FaSun, FaWater, FaHandsHelping, 
  FaUsers, FaCloudSun, FaChartLine, 
  FaExclamationTriangle, FaCalendarAlt,
  FaMapMarkerAlt, FaClock, FaPlusCircle,
  FaUserPlus, FaCommentDots, FaInfoCircle,
  FaArrowRight
} from 'react-icons/fa';

const Home = () => {
  const navigate = useNavigate();
  const [currentTime, setCurrentTime] = useState('');
  const [isJoining, setIsJoining] = useState(false);
  
  // Data state - hapus setFloodReports jika tidak digunakan untuk update
  const floodReports = [
    { 
      id: 1, 
      location: 'Blok C Sawah Lebak', 
      time: '1 jam yang lalu', 
      status: 'new',
      details: 'Ketinggian air 50cm, mengancam tanaman padi'
    },
    { 
      id: 2, 
      location: 'Blok B Saluran Tersumbat', 
      time: '3 jam yang lalu', 
      status: 'process',
      details: 'Sampah menyumbat saluran air utama'
    }
  ];
  
  const [schedules, setSchedules] = useState([
    { 
      id: 1, 
      day: 15, 
      month: 'Jun', 
      title: 'Bersihkan saluran Blok B',
      location: 'Sawah Blok B',
      time: '08:00 - 12:00 WIB',
      participants: 12,
      joined: false
    },
    { 
      id: 2, 
      day: 18, 
      month: 'Jun', 
      title: 'Perbaikan pematang sawah',
      location: 'Area Selatan',
      time: '07:00 - 11:00 WIB',
      participants: 8,
      joined: true
    }
  ]);
  
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      };
      const dateString = now.toLocaleDateString('id-ID', options);
      const timeString = now.toLocaleTimeString('id-ID', { 
        hour: '2-digit', 
        minute: '2-digit' 
      });
      setCurrentTime(`${dateString} - ${timeString}`);
    };
    
    updateTime();
    const interval = setInterval(updateTime, 1000);
    
    return () => clearInterval(interval);
  }, []);
  
  // Fungsi untuk navigasi
  const handleViewAllReports = () => {
    navigate('/reports');
  };
  
  const handleCreateReport = () => {
    navigate('/report/create');
  };
  
  const handleJoinActivity = (scheduleId) => {
    setIsJoining(true);
    
    setTimeout(() => {
      alert(`Berhasil bergabung dengan kegiatan!`);
      setIsJoining(false);
      
      const updatedSchedules = schedules.map(schedule => 
        schedule.id === scheduleId 
          ? { ...schedule, joined: true, participants: schedule.participants + 1 }
          : schedule
      );
      setSchedules(updatedSchedules);
    }, 1000);
  };
  
  const handleViewAllSchedules = () => {
    navigate('/schedules');
  };
  
  const handleViewWeatherDetails = () => {
    navigate('/weather');
  };
  
  const handleViewFarmerDetails = () => {
    navigate('/farmers');
  };
  
  const handleViewReportDetails = (reportId) => {
    navigate(`/report/${reportId}`);
  };
  
  // Data statistik
  const stats = [
    { 
      id: 1, 
      title: 'Cuaca Hari Ini', 
      value: '28°C', 
      detail: 'Cerah Berawan',
      icon: <FaSun />,
      color: 'weather',
      onClick: () => navigate('/weather')
    },
    { 
      id: 2, 
      title: 'Laporan Banjir', 
      value: floodReports.length.toString(), 
      detail: 'Laporan hari ini',
      icon: <FaWater />,
      color: 'flood',
      onClick: handleViewAllReports
    },
    { 
      id: 3, 
      title: 'Gotong Royong', 
      value: schedules.length.toString(), 
      detail: 'Jadwal aktif',
      icon: <FaHandsHelping />,
      color: 'community',
      onClick: handleViewAllSchedules
    },
    { 
      id: 4, 
      title: 'Petani Aktif', 
      value: '48', 
      detail: 'Online sekarang',
      icon: <FaUsers />,
      color: 'farmer',
      onClick: handleViewFarmerDetails
    }
  ];
  
  // Data ramalan cuaca
  const weatherForecast = [
    { day: 'Hari Ini', temp: '28°C', icon: <FaSun />, active: true },
    { day: 'Besok', temp: '25°C', icon: <FaCloudSun /> },
    { day: 'Sabtu', temp: '26°C', icon: <FaCloudSun /> },
    { day: 'Minggu', temp: '29°C', icon: <FaSun /> }
  ];
  
  return (
    <div className="home-container">
      {/* Header */}
      <header className="home-header">
        <div className="header-content">
          <div className="logo">
            <div className="logo-icon">
              <FaTractor />
            </div>
            <div className="logo-text">
              <h1>Selamat Pagi, Petani Bojongsoang!</h1>
              <p>Pantau cuaca, laporkan banjir, dan jaga sawah bersama-sama</p>
            </div>
          </div>
          <div className="user-profile" onClick={() => navigate('/profile')}>
            <div className="user-avatar">PS</div>
            <div>
              <div className="user-name">Petani Sawah</div>
              <div className="user-role">Anggota Aktif</div>
            </div>
          </div>
        </div>
      </header>
      
      <div className="container">
        {/* Statistik Cards */}
        <div className="home-grid">
          {stats.map(stat => (
            <div 
              key={stat.id} 
              className={`stat-card ${stat.color} clickable`}
              onClick={stat.onClick}
            >
              <div className={`stat-icon ${stat.color}-icon`}>
                {stat.icon}
              </div>
              <div className="stat-info">
                <h3>{stat.title}</h3>
                <div className="stat-value">{stat.value}</div>
                <div className="stat-detail">{stat.detail}</div>
              </div>
              <div className="stat-arrow">
                <FaArrowRight />
              </div>
            </div>
          ))}
        </div>
        
        {/* Konten Utama */}
        <div className="main-content">
          {/* Kolom Kiri */}
          <div className="left-column">
            {/* Widget Cuaca */}
            <div className="content-card">
              <div className="card-header">
                <h2><FaCloudSun /> Cuaca Saat Ini</h2>
                <button 
                  className="see-all-btn"
                  onClick={handleViewWeatherDetails}
                >
                  Detail per jam <FaArrowRight />
                </button>
              </div>
              
              <div className="weather-widget">
                <div>
                  <div className="weather-temp">28°C</div>
                  <div className="weather-detail">Cerah Berawan</div>
                  <div className="weather-location">
                    <FaMapMarkerAlt />
                    <span>Bojongsoang, Bandung</span>
                  </div>
                </div>
                <div>
                  <FaSun style={{ fontSize: '80px', color: '#FFC107' }} />
                </div>
              </div>
              
              <div className="weather-forecast">
                {weatherForecast.map((weather, index) => (
                  <div key={index} className={`forecast-day ${weather.active ? 'active' : ''}`}>
                    <div className="day-name">{weather.day}</div>
                    {weather.icon}
                    <div className="forecast-temp">{weather.temp}</div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Statistik Laporan Banjir */}
            <div className="content-card">
              <div className="card-header">
                <h2><FaChartLine /> Statistik Laporan Banjir</h2>
                <button 
                  className="see-all-btn"
                  onClick={handleViewAllReports}
                >
                  Lihat semua <FaArrowRight />
                </button>
              </div>
              
              <div className="chart-container">
                <div className="chart-placeholder">
                  {[
                    { day: 'Sen', value: 8, height: 80 },
                    { day: 'Sel', value: 6, height: 60 },
                    { day: 'Rab', value: 4, height: 40 },
                    { day: 'Kam', value: 7, height: 70 },
                    { day: 'Jum', value: 2, height: 20 },
                    { day: 'Sab', value: 3, height: 30 },
                    { day: 'Min', value: 5, height: 50 }
                  ].map((item, index) => (
                    <div key={index} className="chart-bar" style={{ height: `${item.height}%` }}>
                      <div className="chart-bar-value">{item.value}</div>
                      <div className="chart-bar-label">{item.day}</div>
                    </div>
                  ))}
                </div>
              </div>
              
              <p className="chart-info">
                <FaInfoCircle /> Tren laporan banjir minggu ini menurun 30% dibanding minggu lalu.
              </p>
            </div>
          </div>
          
          {/* Kolom Kanan */}
          <div className="right-column">
            {/* Laporan Banjir Terbaru */}
            <div className="content-card">
              <div className="card-header">
                <h2><FaExclamationTriangle /> Laporan Banjir Terbaru</h2>
                <button 
                  className="see-all-btn"
                  onClick={handleCreateReport}
                >
                  + Buat Laporan
                </button>
              </div>
              
              {floodReports.map(report => (
                <div 
                  key={report.id} 
                  className={`report-item ${report.status} clickable`}
                  onClick={() => handleViewReportDetails(report.id)}
                >
                  <div>
                    <div className="report-location">{report.location}</div>
                    <div className="report-time">
                      <FaClock /> {report.time}
                    </div>
                  </div>
                  <div className={`report-status status-${report.status}`}>
                    {report.status === 'new' ? 'Baru' : 'Diproses'}
                  </div>
                </div>
              ))}
              
              <button 
                className="btn btn-primary btn-block"
                onClick={handleCreateReport}
              >
                <FaPlusCircle /> Buat Laporan Baru
              </button>
            </div>
            
            {/* Jadwal Gotong Royong */}
            <div className="content-card">
              <div className="card-header">
                <h2><FaCalendarAlt /> Jadwal Gotong Royong</h2>
                <button 
                  className="see-all-btn"
                  onClick={handleViewAllSchedules}
                >
                  Lihat semua <FaArrowRight />
                </button>
              </div>
              
              {schedules.map(schedule => (
                <div key={schedule.id} className="schedule-item">
                  <div className="schedule-date">
                    <div className="schedule-day">{schedule.day}</div>
                    <div className="schedule-month">{schedule.month}</div>
                  </div>
                  <div className="schedule-info">
                    <h4>{schedule.title}</h4>
                    <div className="schedule-location">
                      <FaMapMarkerAlt /> {schedule.location}
                    </div>
                    <div className="schedule-time">
                      <FaClock /> {schedule.time}
                    </div>
                  </div>
                  <div className="schedule-action">
                    <button 
                      className={`btn-join ${schedule.joined ? 'joined' : ''}`}
                      onClick={() => handleJoinActivity(schedule.id)}
                      disabled={isJoining || schedule.joined}
                    >
                      {isJoining ? 'Memproses...' : schedule.joined ? 'Sudah Gabung' : 'Gabung'}
                    </button>
                  </div>
                </div>
              ))}
              
              <button 
                className="btn btn-primary btn-block"
                onClick={() => handleJoinActivity(schedules[0].id)}
              >
                <FaUserPlus /> Gabung Kegiatan Terdekat
              </button>
            </div>
            
            {/* Petani Aktif */}
            <div className="content-card">
              <div className="card-header">
                <h2><FaUsers /> Petani Aktif</h2>
                <button 
                  className="see-all-btn"
                  onClick={handleViewFarmerDetails}
                >
                  48 online <FaArrowRight />
                </button>
              </div>
              
              <div className="farmer-list">
                {['AS', 'RS', 'TA', 'WS', 'BD', 'KM'].map((initial, index) => (
                  <div 
                    key={index} 
                    className={`farmer-avatar ${index < 4 ? 'online' : ''} clickable`}
                    onClick={() => navigate(`/farmer/${initial.toLowerCase()}`)}
                    title={`Petani ${initial}`}
                  >
                    {initial}
                  </div>
                ))}
                <div 
                  className="farmer-avatar online clickable"
                  onClick={handleViewFarmerDetails}
                >
                  +42
                </div>
              </div>
              
              <p className="farmer-info">
                <FaCommentDots /> 6 petani sedang berdiskusi di grup "Padi Unggul"
              </p>
            </div>
          </div>
        </div>
      </div>
      
      <footer>
        <div className="container">
          <p>Aplikasi Petani Bojongsoang &copy; 2023</p>
          {currentTime && <p className="current-time">{currentTime}</p>}
        </div>
      </footer>
    </div>
  );
};

export default Home;