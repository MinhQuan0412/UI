import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './KetQuaTimKiem.css';
import { FaBus, FaClock, FaMoneyBillWave, FaMapMarkerAlt } from 'react-icons/fa';

const mockTrips = [
  { id: 1, timeStart: '07:00', timeEnd: '14:00', type: 'Limousine 34 giường', price: '250.000đ', available: 12, stationStart: 'Bến xe Miền Đông', stationEnd: 'Bến xe Liên Tỉnh Đà Lạt' },
  { id: 2, timeStart: '10:00', timeEnd: '17:00', type: 'Giường nằm 40 chỗ', price: '200.000đ', available: 5, stationStart: 'Văn phòng Q5', stationEnd: 'Văn phòng Đà Lạt' },
  { id: 3, timeStart: '22:30', timeEnd: '05:30', type: 'Phòng Cung Điện Di Động', price: '450.000đ', available: 20, stationStart: 'Bến xe An Sương', stationEnd: 'Bến xe Liên Tỉnh Đà Lạt' },
];

const KetQuaTimKiem = () => {
  const navigate = useNavigate();
  const [selectedTrip, setSelectedTrip] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState([]);

  const toggleSeat = (seat) => {
    if (selectedSeats.includes(seat)) {
      setSelectedSeats(selectedSeats.filter(s => s !== seat));
    } else {
      if (selectedSeats.length < 5) {
        setSelectedSeats([...selectedSeats, seat]);
      } else {
        alert("Chỉ được chọn tối đa 5 ghế!");
      }
    }
  };

  const renderSeatMap = () => {
    const seats = ['A1', 'A2', 'A3', 'A4', 'B1', 'B2', 'B3', 'B4', 'C1', 'C2', 'C3', 'C4'];
    return (
      <div className="seat-map-container">
        <h4>Chọn ghế ngồi</h4>
        <div className="seat-legend">
          <div className="legend-item"><div className="seat-box available"></div> Trống</div>
          <div className="legend-item"><div className="seat-box selected"></div> Đang chọn</div>
          <div className="legend-item"><div className="seat-box booked"></div> Đã bán</div>
        </div>
        <div className="seat-grid">
          {seats.map(seat => {
            const isBooked = seat === 'A2' || seat === 'B1';
            const isSelected = selectedSeats.includes(seat);
            return (
              <div 
                key={seat}
                className={`seat-box ${isBooked ? 'booked' : isSelected ? 'selected' : 'available'}`}
                onClick={() => !isBooked && toggleSeat(seat)}
              >
                {seat}
              </div>
            );
          })}
        </div>
        
        {selectedSeats.length > 0 && (
          <div className="booking-summary">
            <p>Ghế đã chọn: <strong>{selectedSeats.join(', ')}</strong></p>
            <p>Tổng tiền: <strong>{selectedSeats.length * 250000}đ</strong></p>
            <button className="btn-continue" onClick={() => alert("Chuyển sang trang thanh toán!")}>Tiếp tục</button>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="search-results-page fade-in">
      <div className="results-header">
        <div className="container">
          <h2>TP. Hồ Chí Minh <span>→</span> Đà Lạt</h2>
          <p>Ngày đi: 25/12/2024</p>
        </div>
      </div>

      <div className="container">
        <div className="trips-list">
          {mockTrips.map((trip) => (
            <div className="trip-card" key={trip.id}>
              <div className="trip-info-main">
                <div className="time-info">
                  <h3>{trip.timeStart}</h3>
                  <div className="duration"><FaClock /> 7h</div>
                  <h3>{trip.timeEnd}</h3>
                </div>
                
                <div className="route-points">
                  <div className="point"><FaMapMarkerAlt className="icon-blue" /> {trip.stationStart}</div>
                  <div className="point"><FaMapMarkerAlt className="icon-red" /> {trip.stationEnd}</div>
                </div>

                <div className="bus-type">
                  <p><FaBus /> {trip.type}</p>
                  <span className="available-seats">{trip.available} chỗ trống</span>
                </div>

                <div className="trip-action">
                  <h3 className="trip-price">{trip.price}</h3>
                  <button 
                    className="btn-choose"
                    onClick={() => navigate('/dat-ve')}
                  >
                    Chọn chuyến
                  </button>
                </div>
              </div>

              {/* Bỏ phần chọn ghế inline cũ vì đã chuyển sang trang DatVe chi tiết */}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default KetQuaTimKiem;
