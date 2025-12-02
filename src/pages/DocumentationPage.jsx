import React, { useState } from 'react';
import { 
  FaBook, 
  FaCalendar, 
  FaChartBar, 
  FaImage, 
  FaDownload,
  FaSearch,
  FaFilter,
  FaFolderOpen
} from 'react-icons/fa';
import './DocumentationPage.css';

const DocumentationPage = () => {
  const [activeYear, setActiveYear] = useState('2024');
  const [searchTerm, setSearchTerm] = useState('');

  // Data musim tanam
  const plantingSeasons = [
    {
      year: '2024',
      seasons: [
        {
          id: 1,
          name: 'Musim Tanam I 2024',
          period: 'Jan - Apr 2024',
          crop: 'Padi Ciherang',
          area: '45 Ha',
          yield: '7.2 ton/Ha',
          rainfall: '1800 mm',
          floodReports: 3,
          photos: 12
        },
        {
          id: 2,
          name: 'Musim Tanam II 2024',
          period: 'Mei - Agu 2024',
          crop: 'Padi Inpari',
          area: '42 Ha',
          yield: '6.8 ton/Ha',
          rainfall: '2100 mm',
          floodReports: 8,
          photos: 18
        }
      ]
    },
    {
      year: '2023',
      seasons: [
        {
          id: 3,
          name: 'Musim Tanam I 2023',
          period: 'Jan - Apr 2023',
          crop: 'Padi Ciherang',
          area: '48 Ha',
          yield: '6.5 ton/Ha',
          rainfall: '1650 mm',
          floodReports: 2,
          photos: 10
        }
      ]
    }
  ];

  // Data banjir tahunan
  const floodData = [
    { year: '2024', count: 11, worstMonth: 'Februari', maxHeight: '85 cm' },
    { year: '2023', count: 8, worstMonth: 'Januari', maxHeight: '70 cm' },
    { year: '2022', count: 15, worstMonth: 'Maret', maxHeight: '95 cm' }
  ];

  // Dokumentasi foto
  const photoGallery = [
    { id: 1, title: 'Sawah sebelum tanam', date: '15 Jan 2024', category: 'Persiapan' },
    { id: 2, title: 'Bibit siap tanam', date: '20 Jan 2024', category: 'Bibit' },
    { id: 3, title: 'Kondisi banjir Blok A', date: '5 Feb 2024', category: 'Banjir' },
    { id: 4, title: 'Panen musim I', date: '10 Apr 2024', category: 'Panen' }
  ];

  return (
    <div className="documentation-page">
      {/* Header */}
      <div className="page-header">
        <h1><FaBook /> Dokumentasi Musim Tanam</h1>
        <p>Rekam jejak pertanian Desa Bojongsoang dari tahun ke tahun</p>
      </div>

      {/* Search & Filter */}
      <div className="search-section">
        <div className="search-box">
          <FaSearch />
          <input 
            type="text" 
            placeholder="Cari dokumentasi..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div className="year-filter">
          <FaFilter />
          <select 
            value={activeYear} 
            onChange={(e) => setActiveYear(e.target.value)}
          >
            <option value="2024">2024</option>
            <option value="2023">2023</option>
            <option value="2022">2022</option>
            <option value="all">Semua Tahun</option>
          </select>
        </div>
      </div>

      {/* Overview Stats */}
      <div className="overview-stats">
        <div className="stat-card">
          <FaCalendar />
          <div className="stat-content">
            <h3>Total Musim Tanam</h3>
            <div className="stat-value">15</div>
            <p>Sejak 2020</p>
          </div>
        </div>
        
        <div className="stat-card">
          <FaChartBar />
          <div className="stat-content">
            <h3>Rata-rata Hasil</h3>
            <div className="stat-value">6.8 ton/Ha</div>
            <p>Produktivitas sawah</p>
          </div>
        </div>
        
        <div className="stat-card">
          <FaImage />
          <div className="stat-content">
            <h3>Dokumentasi Foto</h3>
            <div className="stat-value">156</div>
            <p>Foto kegiatan</p>
          </div>
        </div>
      </div>

      {/* Main Content Tabs */}
      <div className="content-tabs">
        <div className="tab-buttons">
          <button className="tab-btn active">📅 Musim Tanam</button>
          <button className="tab-btn">🌊 Data Banjir</button>
          <button className="tab-btn">📸 Galeri Foto</button>
          <button className="tab-btn">📊 Analisis</button>
        </div>

        <div className="tab-content">
          {/* Tab Musim Tanam */}
          <div className="planting-seasons">
            <h2>Data Musim Tanam {activeYear}</h2>
            
            {plantingSeasons
              .filter(season => season.year === activeYear || activeYear === 'all')
              .map(yearData => (
                <div key={yearData.year} className="year-section">
                  <h3>Tahun {yearData.year}</h3>
                  <div className="seasons-grid">
                    {yearData.seasons.map(season => (
                      <div key={season.id} className="season-card">
                        <div className="season-header">
                          <h4>{season.name}</h4>
                          <span className="period">{season.period}</span>
                        </div>
                        
                        <div className="season-details">
                          <div className="detail-row">
                            <span className="label">Komoditas:</span>
                            <span className="value">{season.crop}</span>
                          </div>
                          <div className="detail-row">
                            <span className="label">Luas Area:</span>
                            <span className="value">{season.area}</span>
                          </div>
                          <div className="detail-row">
                            <span className="label">Hasil Panen:</span>
                            <span className="value highlight">{season.yield}</span>
                          </div>
                          <div className="detail-row">
                            <span className="label">Curah Hujan:</span>
                            <span className="value">{season.rainfall}</span>
                          </div>
                          <div className="detail-row">
                            <span className="label">Laporan Banjir:</span>
                            <span className="value warning">{season.floodReports} kali</span>
                          </div>
                        </div>
                        
                        <div className="season-actions">
                          <button className="view-btn">
                            <FaFolderOpen /> Lihat Detail
                          </button>
                          <button className="download-btn">
                            <FaDownload /> Unduh Data
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
          </div>

          {/* Tab Data Banjir (Contoh) */}
          <div className="flood-data-section" style={{display: 'none'}}>
            <h2>Riwayat Banjir Tahunan</h2>
            <div className="flood-table">
              <table>
                <thead>
                  <tr>
                    <th>Tahun</th>
                    <th>Jumlah Kejadian</th>
                    <th>Bulan Terparah</th>
                    <th>Tinggi Maksimum</th>
                  </tr>
                </thead>
                <tbody>
                  {floodData.map((data, index) => (
                    <tr key={index}>
                      <td>{data.year}</td>
                      <td>
                        <span className="count-badge">{data.count}</span>
                      </td>
                      <td>{data.worstMonth}</td>
                      <td>
                        <span className="height-badge">{data.maxHeight}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Tab Galeri Foto (Contoh) */}
          <div className="photo-gallery" style={{display: 'none'}}>
            <h2>Galeri Dokumentasi</h2>
            <div className="gallery-grid">
              {photoGallery.map(photo => (
                <div key={photo.id} className="photo-card">
                  <div className="photo-placeholder">
                    <FaImage className="photo-icon" />
                    <div className="photo-category">{photo.category}</div>
                  </div>
                  <div className="photo-info">
                    <h4>{photo.title}</h4>
                    <p>{photo.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Export Section */}
      <div className="export-section">
        <h3>📥 Ekspor Data</h3>
        <p>Unduh data lengkap untuk presentasi atau evaluasi</p>
        <div className="export-buttons">
          <button className="export-btn pdf">📄 PDF Report</button>
          <button className="export-btn excel">📊 Excel Data</button>
          <button className="export-btn csv">📝 CSV Data</button>
        </div>
      </div>
    </div>
  );
};

export default DocumentationPage;