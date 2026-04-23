import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './DatVe.css';

const SeatIcon = ({ status }) => {
  let strokeColor = "#80bfff";
  let fillColor = "#f1f7fd";
  if (status === 'sold') {
    strokeColor = "#cccccc";
    fillColor = "#e0e0e0";
  } else if (status === 'selected') {
    strokeColor = "#004b9b";
    fillColor = "#0060C4";
  }
  return (
    <svg width="32" height="38" viewBox="0 0 46 56" xmlns="http://www.w3.org/2000/svg" style={{ padding: '2px' }}>
      <rect x="2" y="18" width="6" height="22" rx="3" fill={fillColor} stroke={strokeColor} strokeWidth="2"/>
      <rect x="38" y="18" width="6" height="22" rx="3" fill={fillColor} stroke={strokeColor} strokeWidth="2"/>
      <rect x="8" y="4" width="30" height="38" rx="8" fill={fillColor} stroke={strokeColor} strokeWidth="2"/>
      <path d="M11 42 v5 a4 4 0 0 0 4 4 h16 a4 4 0 0 0 4 -4 v-5 Z" fill={fillColor} stroke={strokeColor} strokeWidth="2"/>
    </svg>
  );
};

const DatVe = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const incomingState = location.state || {};
  const inTrip = incomingState.trip || { price: '300.000đ', timeStart: '19:00', stationStart: 'Miền Tây', stationEnd: 'Đà Lạt' };
  
  // State
  const [selectedSeats, setSelectedSeats] = useState(incomingState.selectedSeats || []);
  const [customerInfo, setCustomerInfo] = useState({ hoTen: '', soDienThoai: '', email: '' });
  const [pickupType, setPickupType] = useState('benxe');
  const [dropoffType, setDropoffType] = useState('benxe');
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [activeStep, setActiveStep] = useState(1);

  // Scroll to top when page loads
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const getNumericPrice = (pStr) => parseFloat(pStr.replace(/[^\d]/g, ''));
  const pricePerSeat = getNumericPrice(inTrip.price);
  
  // Fake data for seats matching the layout
  const lowerDeck = ['A01', 'empty', 'A02', 'A03', 'A04', 'A05', 'A06', 'A07', 'A08', 'A09', 'A10', 'A11', 'A12', 'A13', 'A14', 'A15', 'A16', 'A17'];
  const upperDeck = ['B01', 'empty', 'B02', 'B03', 'B04', 'B05', 'B06', 'B07', 'B08', 'B09', 'B10', 'B11', 'B12', 'B13', 'B14', 'B15', 'B16', 'B17'];
  const bookedSeats = ['A01','A02','A03','A04','A05','A06','A07','A08','A09','A10','A11','A12','A13','A14','A15','A16','A17','B01','B02','B03','B04','B05','B06','B08','B09']; // Assuming these are sold based on the mock

  const toggleSeat = (seat) => {
    if (bookedSeats.includes(seat)) return;
    if (selectedSeats.includes(seat)) {
      setSelectedSeats(selectedSeats.filter(s => s !== seat));
    } else {
      if (selectedSeats.length >= 6) {
        alert("Chỉ được chọn tối đa 6 ghế!");
        return;
      }
      setSelectedSeats([...selectedSeats, seat]);
    }
  };

  const handleChange = (e) => {
    setCustomerInfo({ ...customerInfo, [e.target.name]: e.target.value });
  };

  const handlePayment = () => {
    if (selectedSeats.length === 0) {
      alert("Vui lòng chọn ít nhất 1 ghế!");
      return;
    }
    if (!customerInfo.hoTen || !customerInfo.soDienThoai || !customerInfo.email) {
      alert("Vui lòng điền đầy đủ thông tin khách hàng!");
      return;
    }
    if (!acceptTerms) {
      alert("Vui lòng đồng ý với điều khoản sử dụng!");
      return;
    }
    // Move to payment page
    navigate('/thanh-toan', { 
      state: { 
        seats: selectedSeats, 
        customer: customerInfo,
        total: selectedSeats.length * pricePerSeat
      } 
    });
  };

  const renderDeck = (deckSeats) => {
    return (
      <div className="seat-layout-grid-dv">
        {deckSeats.map((seat, index) => {
          if (seat === 'empty') return <div key={index} className="seat-unit-dv empty"></div>;
          const isBooked = bookedSeats.includes(seat);
          const isSelected = selectedSeats.includes(seat);
          const status = isBooked ? 'sold' : isSelected ? 'selected' : 'available';
          return (
            <div 
              key={seat} 
              className={`seat-unit-dv ${status}`}
              onClick={() => toggleSeat(seat)}
            >
              <SeatIcon status={status} />
              <span className="seat-label">{seat}</span>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="futa-booking-page">
      {/* Top Banner */}
      <div className="booking-header-banner">
        <h2>{inTrip.stationStart} - Tham Quan {inTrip.stationEnd}</h2>
        <p>{inTrip.timeStart} Ngày đi: sắp tới</p>
      </div>

      {/* Booking Stepper */}
      <div className="booking-stepper-container">
        <ul className="futa-stepper">
           <li className={activeStep >= 1 ? 'active' : ''} onClick={() => setActiveStep(1)}><span className="step-num">1</span> CHỌN GHẾ</li>
           <li className={activeStep >= 2 ? 'active' : ''} onClick={() => setActiveStep(2)}><span className="step-num">2</span> THÔNG TIN KHÁCH HÀNG</li>
           <li className={activeStep >= 3 ? 'active' : ''} onClick={() => setActiveStep(3)}><span className="step-num">3</span> ĐIỂM ĐÓN/TRẢ</li>
           <li className={activeStep === 4 ? 'active' : ''} onClick={() => setActiveStep(4)}><span className="step-num">4</span> THANH TOÁN</li>
        </ul>
      </div>

      <div className="booking-content-container">
        {/* Left Column */}
        <div className="booking-left">
          
          {/* Section 1: Chọn ghế */}
          <div className={`booking-section bb-step-card ${activeStep === 1 ? 'mobile-active' : ''}`}>
            <h3 className="section-title">Chọn ghế</h3>
            <div className="seat-selection-area">
              <div className="decks-container">
                <div className="deck">
                  <h4>Tầng dưới</h4>
                  {renderDeck(lowerDeck)}
                </div>
                <div className="deck">
                  <h4>Tầng trên</h4>
                  {renderDeck(upperDeck)}
                </div>
              </div>
              <div className="seat-legend-dv">
                <div className="legend-item"><SeatIcon status="sold" /> Đã bán</div>
                <div className="legend-item"><SeatIcon status="available" /> Còn trống</div>
                <div className="legend-item"><SeatIcon status="selected" /> Đang chọn</div>
              </div>
            </div>
          </div>

          {/* Section 2: Thông tin khách hàng */}
          <div className={`booking-section passenger-section bb-step-card ${activeStep === 2 ? 'mobile-active' : ''}`}>
            <h3 className="section-title">Thông tin khách hàng</h3>
            <div className="passenger-info-area">
              <div className="passenger-form">
                <div className="form-group">
                  <label>Họ và tên <span>*</span></label>
                  <input type="text" name="hoTen" value={customerInfo.hoTen} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label>Số điện thoại <span>*</span></label>
                  <input type="tel" name="soDienThoai" value={customerInfo.soDienThoai} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label>Email <span>*</span></label>
                  <input type="email" name="email" value={customerInfo.email} onChange={handleChange} required />
                </div>
              </div>
              <div className="passenger-rules">
                <h4 className="rules-title">ĐIỀU KHOẢN & LƯU Ý</h4>
                <p>Quý khách vui lòng đăng ký/đăng nhập tài khoản để nhận chương trình khuyến mãi.</p>
                <p>(*) Quý khách vui lòng có mặt tại bến xuất phát của xe trước ít nhất 30 phút giờ xe khởi hành, mang theo thông báo đã thanh toán vé thành công có chứa mã vé được gửi từ hệ thống. Vui lòng liên hệ Trung tâm tổng đài 1900 6067 để được hỗ trợ.</p>
                <p>(*) Nếu quý khách có nhu cầu trung chuyển, vui lòng liên hệ Tổng đài trung chuyển 1900 6918 trước khi đặt vé. Chúng tôi không đón/trung chuyển tại những điểm ngoài tuyến xe chạy.</p>
              </div>
            </div>
            <label className="checkbox-container">
              <input type="checkbox" checked={acceptTerms} onChange={(e) => setAcceptTerms(e.target.checked)} />
              Tôi chấp nhận <span>điều khoản</span> đặt vé của hệ thống.
            </label>
          </div>

          {/* Section 3: Thông tin đón trả */}
          <div className={`booking-section location-section bb-step-card ${activeStep === 3 ? 'mobile-active' : ''}`}>
            <h3 className="section-title">Thông tin đón trả &nbsp;<span>(i)</span></h3>
            <div className="location-area">
              <div className="location-box">
                <h4>ĐIỂM ĐÓN</h4>
                <div className="radio-group">
                  <label><input type="radio" checked={pickupType==='benxe'} onChange={()=>setPickupType('benxe')} /> Bến xe/VP</label>
                  <label><input type="radio" checked={pickupType==='trungchuyen'} onChange={()=>setPickupType('trungchuyen')} /> Trung chuyển</label>
                </div>
                <select className="location-select">
                  <option>Bến xe Miền Tây</option>
                  <option>VP Lê Hồng Phong</option>
                </select>
                <p className="location-note">Quý khách vui lòng có mặt tại Bến xe/Văn Phòng <strong>Bến xe Miền Tây</strong> trước <strong>18:45 01/04/2026</strong> để được trung chuyển hoặc kiểm tra thông tin trước khi lên xe.</p>
              </div>
              <div className="location-box">
                <h4>ĐIỂM TRẢ</h4>
                <div className="radio-group">
                  <label><input type="radio" checked={dropoffType==='benxe'} onChange={()=>setDropoffType('benxe')} /> Bến xe/VP</label>
                  <label><input type="radio" checked={dropoffType==='trungchuyen'} onChange={()=>setDropoffType('trungchuyen')} /> Trung chuyển</label>
                </div>
                <select className="location-select">
                  <option>Bến xe Đà Lạt</option>
                  <option>Nội thành Đà Lạt</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column / Step 4 */}
        <div className={`booking-right bb-step-card ${activeStep === 4 ? 'mobile-active' : ''}`}>
          
          {/* Summary Box */}
          <div className="summary-box">
            <div className="summary-header">
              <h3>Thông tin chuyến đi</h3>
            </div>
            <div className="summary-body">
              <div className="summary-row">
                <span>Tuyến xe</span>
                <strong>{inTrip.stationStart} - {inTrip.stationEnd}</strong>
              </div>
              <div className="summary-row">
                <span>Thời gian xuất bến</span>
                <strong>{inTrip.timeStart}</strong>
              </div>
              <div className="summary-row">
                <span>Số lượng ghế</span>
                <strong>{selectedSeats.length} Ghế</strong>
              </div>
              <div className="summary-row">
                <span>Số ghế</span>
                <strong className="seats-list">{selectedSeats.join(', ')}</strong>
              </div>
              <div className="summary-row">
                <span>Tổng tiền lượt đi</span>
                <strong className="summary-price">{(selectedSeats.length * pricePerSeat).toLocaleString('vi-VN')}đ</strong>
              </div>
            </div>
          </div>

          <div className="summary-box">
            <div className="summary-header">
              <h3>Chi tiết giá</h3>
            </div>
            <div className="summary-body">
              <div className="summary-row">
                <span>Giá vé lượt đi</span>
                <strong>{(selectedSeats.length * pricePerSeat).toLocaleString('vi-VN')}đ</strong>
              </div>
              <div className="summary-row">
                <span>Phí thanh toán</span>
                <strong>0đ</strong>
              </div>
              <div className="summary-row final-total">
                <span>Tổng tiền</span>
                <strong className="summary-price">{(selectedSeats.length * pricePerSeat).toLocaleString('vi-VN')}đ</strong>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Sticky Bar */}
      <div className="booking-footer-bar">
        <div className="booking-content-container bar-content">
          <div className="bar-left">
            <span className="brand-logo">BlueBus</span>
            <div className="total-amount">{(selectedSeats.length * pricePerSeat).toLocaleString('vi-VN')}đ</div>
          </div>
          <div className="bar-right">
            <button className="btn-cancel" onClick={() => navigate(-1)}>Hủy</button>
            <button className="btn-pay" onClick={() => {
              if (window.innerWidth < 992 && activeStep < 4) {
                 setActiveStep(activeStep + 1);
              } else {
                 handlePayment();
              }
            }}>
              {window.innerWidth < 992 && activeStep < 4 ? 'Tiếp tục' : 'Thanh toán'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DatVe;
