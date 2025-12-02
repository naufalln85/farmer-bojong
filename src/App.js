import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// Hapus Navigate karena tidak digunakan
import './App.css';

// Import halaman
import Home from './pages/Home';
import IrrigationPage from './pages/IrrigationPage';
import SchedulePage from './pages/SchedulePage';
import AdminPage from './pages/AdminPage';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          {/* Route utama ke Home */}
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          
          {/* Route lain */}
          <Route path="/irrigation" element={<IrrigationPage />} />
          <Route path="/schedule" element={<SchedulePage />} />
          <Route path="/admin" element={<AdminPage />} />
          
          {/* Route untuk navigasi dari Home */}
          <Route path="/reports" element={<div>Halaman Laporan</div>} />
          <Route path="/report/create" element={<div>Buat Laporan Baru</div>} />
          <Route path="/report/:id" element={<div>Detail Laporan</div>} />
          <Route path="/schedules" element={<div>Halaman Jadwal</div>} />
          <Route path="/weather" element={<div>Halaman Cuaca Detail</div>} />
          <Route path="/farmers" element={<div>Halaman Petani</div>} />
          <Route path="/profile" element={<div>Halaman Profil</div>} />
          <Route path="/farmer/:id" element={<div>Profil Petani</div>} />
          <Route path="/chat" element={<div>Halaman Chat</div>} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;