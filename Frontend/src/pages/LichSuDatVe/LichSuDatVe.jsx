import React from 'react';
import './LichSuDatVe.css';

const LichSuDatVe = () => {
  const tickets = [
    {
      id: 'VEX3948',
      route: 'Sài Gòn ➔ Đà Lạt',
      date: '15/11/2026',
      time: '22:30',
      seats: 'A1, A2',
      price: '400,000đ',
      status: 'Sắp đi',
      statusClass: 'upcoming'
    },
    {
      id: 'VEX1022',
      route: 'Đà Lạt ➔ Sài Gòn',
      date: '10/10/2026',
      time: '08:00',
      seats: 'B5',
      price: '200,000đ',
      status: 'Đã đi',
      statusClass: 'completed'
    },
    {
      id: 'VEX0991',
      route: 'Sài Gòn ➔ Nha Trang',
      date: '02/09/2026',
      time: '20:00',
      seats: 'A9',
      price: '250,000đ',
      status: 'Đã hủy',
      statusClass: 'cancelled'
    }
  ];

  return (
    <div className="history-container">
      <h1 className="history-title">Quản Lý Vé Của Tôi</h1>
      
      <div className="history-filters">
        <button className="filter-btn active">Tất cả</button>
        <button className="filter-btn">Sắp đi</button>
        <button className="filter-btn">Đã đi</button>
        <button className="filter-btn">Đã hủy</button>
      </div>

      <div className="ticket-list">
        {tickets.map(ticket => (
          <div className="ticket-item" key={ticket.id}>
            <div className="ticket-header">
              <span className="ticket-id">Mã Code: {ticket.id}</span>
              <span className={`ticket-status ${ticket.statusClass}`}>{ticket.status}</span>
            </div>
            
            <div className="ticket-body">
              <div className="ticket-route">
                <div className="route-name">{ticket.route}</div>
                <div className="route-datetime">{ticket.time} - {ticket.date}</div>
              </div>
              
              <div className="ticket-details">
                <p>Ghế: <strong>{ticket.seats}</strong></p>
                <p>Tổng tiền: <strong>{ticket.price}</strong></p>
              </div>
            </div>
            
            <div className="ticket-actions">
              <button className="btn-detail">Xem Chi Tiết</button>
              {ticket.status === 'Sắp đi' && (
                <button className="btn-cancel">Hủy Vé</button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LichSuDatVe;
