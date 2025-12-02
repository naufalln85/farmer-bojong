import React from 'react';
import './IrrigationSchedule.css';

const IrrigationSchedule = ({ schedule }) => {
  const data = schedule || [
    { task: 'Bersihkan saluran Blok B', date: 'Hari Ini', participants: 5 },
    { task: 'Perbaikan pintu air', date: 'Besok', participants: 3 }
  ];

  return (
    <div className="irrigation-schedule">
      <div className="schedule-header">
        <h3>🤝 Jadwal Gotong Royong</h3>
        <button className="add-btn">+ Tambah</button>
      </div>
      
      <div className="schedule-list">
        {data.map((item, index) => (
          <div key={index} className="schedule-item">
            <div className="task-info">
              <h4>{item.task}</h4>
              <div className="task-details">
                <span className="date">📅 {item.date}</span>
                <span className="participants">👥 {item.participants} orang</span>
              </div>
            </div>
            <button className="join-btn">Gabung</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default IrrigationSchedule;