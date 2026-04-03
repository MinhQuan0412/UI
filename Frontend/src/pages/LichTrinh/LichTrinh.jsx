import React from 'react';
import './LichTrinh.css';
import { FaMapMarkerAlt, FaSearch } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

const mockSchedules = [
  { id: 1, origin: 'TP. Hồ Chí Minh', destination: 'Đà Lạt', distance: '300KM', time: '8 Giờ', price: '250.000đ' },
  { id: 2, origin: 'TP. Hồ Chí Minh', destination: 'Nha Trang', distance: '400KM', time: '9 Giờ', price: '200.000đ' },
  { id: 3, origin: 'TP. Hồ Chí Minh', destination: 'Đà Nẵng', distance: '900KM', time: '17 Giờ', price: '450.000đ' },
  { id: 4, origin: 'Hà Nội', destination: 'Sapa', distance: '320KM', time: '6 Giờ', price: '300.000đ' },
  { id: 5, origin: 'Hà Nội', destination: 'Hải Phòng', distance: '120KM', time: '2 Giờ', price: '120.000đ' }
];

const LichTrinh = () => {
  const navigate = useNavigate();

  return (
    <div className="schedule-page fade-in">
      <div className="schedule-banner">
        <div className="container">
          <h1>Lịch Trình Đang Hoạt Động</h1>
          <p>Thông tin các tuyến xe, giá vé và thời gian di chuyển dự kiến</p>
        </div>
      </div>
      
      <div className="container schedule-content">
        <div className="schedule-box">
          <div className="schedule-search">
            <input type="text" placeholder="Tìm kiếm nơi đi, nơi đến..." className="search-input" />
          </div>

          <div className="schedule-table-wrapper">
            <table className="schedule-table">
              <thead>
                <tr>
                  <th>Tuyến Xe</th>
                  <th>Quãng Đường</th>
                  <th>Thời Gian Chạy</th>
                  <th>Giá Vé Cơ Bản</th>
                  <th>Thao Tác</th>
                </tr>
              </thead>
              <tbody>
                {mockSchedules.map(route => (
                  <tr key={route.id}>
                    <td data-label="Tuyến Xe">
                      <div className="route-name">
                        <strong>{route.origin}</strong>
                        <span className="arrow">→</span>
                        <strong>{route.destination}</strong>
                      </div>
                    </td>
                    <td data-label="Quãng Đường">{route.distance}</td>
                    <td data-label="Thời Gian Chạy">{route.time}</td>
                    <td data-label="Giá Vé Cơ Bản" className="price-col">{route.price}</td>
                    <td data-label="Thao Tác">
                      <button 
                        className="btn-find-trip"
                        onClick={() => navigate('/tim-chuyen')}
                      >
                        <FaSearch /> Tìm chuyến
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LichTrinh;
