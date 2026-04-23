import React from 'react';
import './LichTrinh.css';
import { FaSearch, FaExchangeAlt } from 'react-icons/fa';

const LichTrinh = () => {
  const routesContext1 = [
    { from: 'Binh Duong', to: 'Can Tho', type: 'Limousine', distance: '30km', time: '6 giờ', price: '60.000 ₫' },
    { from: 'Dong Xoai ( Binh Phuoc) - Mien Dong', to: '', type: 'Limousine', distance: '70km', time: '3 giờ', price: '60.000 ₫' }
  ];

  const routesContext2 = [
    { from: 'Mien Tay - Quan 1 - Vung Tau', to: '', type: '---', distance: '107km', time: '3 giờ', price: '140.000 ₫' },
    { from: 'Mien Tay - Vung Tau', to: '', type: '---', distance: '113km', time: '4 giờ', price: '140.000 ₫' },
    { from: 'Can Tho - Binh Duong', to: '', type: 'Limousine', distance: '30km', time: '6 giờ', price: '60.000 ₫' },
    { from: 'Mien Dong - Dong Xoai ( Binh Phuoc)', to: '', type: 'Limousine', distance: '70km', time: '2 giờ', price: '60.000 ₫' }
  ];

  const routesContext3 = [
    { from: 'Vung Tau - Mien Tay', to: '', type: '---', distance: '107km', time: '3 giờ', price: '140.000 ₫' },
    { from: 'Vung Tau - Quan 1 - Mien Tay', to: '', type: '---', distance: '107km', time: '4 giờ', price: '140.000 ₫' },
  ];

  const routesContext4 = [
    { from: 'Mien Tay - Duyen Hai', to: '', type: 'Limousine', distance: '10km', time: '5 giờ', price: '60.000 ₫' },
    { from: 'Tra Vinh - Mien Tay', to: '', type: 'Limousine', distance: '3km', time: '4 giờ', price: '60.000 ₫' },
  ];

  return (
    <div className="schedule-page fade-in">
      <div className="schedule-container" style={{ marginTop: '30px' }}>
        
        {/* Search Bar */}
        <div className="schedule-search-box">
          <div className="search-input-group">
            <FaSearch className="search-icon" />
            <input type="text" placeholder="Nhập điểm đi" />
          </div>
          <div className="search-swap-icon">
            <FaExchangeAlt />
          </div>
          <div className="search-input-group">
            <FaSearch className="search-icon" />
            <input type="text" placeholder="Nhập điểm đến" />
          </div>
        </div>

        {/* Table Header */}
        <div className="schedule-table-header">
          <div className="col-route">Tuyến xe</div>
          <div className="col-type">Loại xe</div>
          <div className="col-distance">Quãng đường</div>
          <div className="col-time">Thời gian hành trình</div>
          <div className="col-price">Giá vé</div>
        </div>

        {/* Table Body / List */}
        <div className="schedule-list">
          {/* Card 1 */}
          <div className="schedule-card">
            {routesContext1.map((route, idx) => (
             <div className="schedule-row" key={idx}>
               <div className="col-route route-name">{route.to ? `${route.from}-${route.to}` : route.from}</div>
               <div className="col-type">{route.type}</div>
               <div className="col-distance">{route.distance}</div>
               <div className="col-time">{route.time}</div>
               <div className="col-price route-price">{route.price}</div>
             </div>
            ))}
          </div>

          {/* Card 2 */}
          <div className="schedule-card">
            {routesContext2.map((route, idx) => (
             <div className="schedule-row" key={idx}>
               <div className="col-route route-name">{route.to ? `${route.from}-${route.to}` : route.from}</div>
               <div className="col-type">{route.type}</div>
               <div className="col-distance">{route.distance}</div>
               <div className="col-time">{route.time}</div>
               <div className="col-price route-price">{route.price}</div>
             </div>
            ))}
          </div>

          {/* Card 3 */}
          <div className="schedule-card">
            {routesContext3.map((route, idx) => (
             <div className="schedule-row" key={idx}>
               <div className="col-route route-name">{route.to ? `${route.from}-${route.to}` : route.from}</div>
               <div className="col-type">{route.type}</div>
               <div className="col-distance">{route.distance}</div>
               <div className="col-time">{route.time}</div>
               <div className="col-price route-price">{route.price}</div>
             </div>
            ))}
          </div>

          {/* Card 4 */}
          <div className="schedule-card">
            {routesContext4.map((route, idx) => (
             <div className="schedule-row" key={idx}>
               <div className="col-route route-name">{route.to ? `${route.from}-${route.to}` : route.from}</div>
               <div className="col-type">{route.type}</div>
               <div className="col-distance">{route.distance}</div>
               <div className="col-time">{route.time}</div>
               <div className="col-price route-price">{route.price}</div>
             </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LichTrinh;
