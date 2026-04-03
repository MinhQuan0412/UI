import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './ThanhToan.css';

const ThanhToan = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState('futapay');
  const [timeLeft, setTimeLeft] = useState(600); // 10 minutes (600 seconds)

  // Dữ liệu giả lập nếu người dùng vào trực tiếp không qua trang Đặt vé
  const seats = location.state?.seats || ['B16'];
  const customer = location.state?.customer || { hoTen: 'Nguyễn Văn A', soDienThoai: '0901234567', email: 'nguyenvana@gmail.com' };
  const total = location.state?.total || 260000;

  // Countdown timer logic
  useEffect(() => {
    if (timeLeft <= 0) {
      alert("Thời gian giữ chỗ đã hết, vui lòng đặt lại vé!");
      navigate('/');
      return;
    }
    const timerId = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);
    return () => clearInterval(timerId);
  }, [timeLeft, navigate]);

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const handleCompletePayment = () => {
    // Simulator for successful payment
    navigate(`/hoa-don?code=FUTA${Math.floor(1000 + Math.random() * 9000)}`);
  };

  const paymentMethodsList = [
    { id: 'vietqr', name: 'Thanh toán VietQR', icon: '🏦', desc: '' },
    { id: 'futapay', name: 'FUTAPay', icon: '🪪', desc: '' },
    { id: 'zalopay', name: 'ZaloPay', icon: '📱', desc: 'Giảm 20k cho khách hàng lần đầu' },
    { id: 'vnpay', name: 'VNPay', icon: '💳', desc: 'Mã VNPAYFUTA giảm 15k' },
    { id: 'shopeepay', name: 'ShopeePay', icon: '🛒', desc: 'Giảm 20% tối đa 50k' },
    { id: 'momo', name: 'MoMo', icon: '🌸', desc: 'Nhập FUTAMOMO giảm 10k' },
    { id: 'viettel', name: 'Viettel Money', icon: '🔴', desc: '' },
    { id: 'mbbank', name: 'MB Bank', icon: '🏦', desc: 'QR chuyển khoản an toàn' },
    { id: 'atm', name: 'Thẻ ATM nội địa', icon: '🏧', desc: '' },
    { id: 'visa', name: 'Thẻ Visa/Master/JCB', icon: '💳', desc: '' },
  ];

  return (
    <div className="payment-futa-page fade-in">
      <div className="payment-container grid-3-cols">
        
        {/* Cột 1: Phương thức thanh toán */}
        <div className="col-payment-methods">
          <h3 className="col-title">Chọn phương thức thanh toán</h3>
          <div className="methods-list">
            {paymentMethodsList.map(method => (
              <label key={method.id} className={`method-item-radio ${paymentMethod === method.id ? 'active' : ''}`}>
                <input 
                  type="radio" 
                  name="pmethod" 
                  checked={paymentMethod === method.id} 
                  onChange={() => setPaymentMethod(method.id)} 
                />
                <div className="method-info">
                  <div className="method-header">
                    <span className="method-icon">{method.icon}</span>
                    <span className="method-name">{method.name}</span>
                  </div>
                  {method.desc && <p className="method-desc">{method.desc}</p>}
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Cột 2: QR Code & Tổng tiền */}
        <div className="col-qr-payment">
          <div className="qr-box-container">
            <div className="qr-total-header">
              <p>Tổng thanh toán</p>
              <h2 className="price-highlight">{total.toLocaleString('vi-VN')}đ</h2>
            </div>
            
            <p className="timer-text">Thời gian giữ chỗ còn lại <span>{formatTime(timeLeft)}</span></p>
            
            <div className="qr-code-wrapper">
              {/* Giả lập hình ảnh QR bằng CSS */}
              <div className="fake-qr-img">
                <div className="qr-center-logo">F</div>
              </div>
            </div>

            <div className="qr-instructions">
              <h4>Hướng dẫn thanh toán bằng {paymentMethodsList.find(m => m.id === paymentMethod)?.name}</h4>
              <ol>
                <li>Mở ứng dụng thanh toán trên điện thoại</li>
                <li>Dùng biểu tượng quét mã QR</li>
                <li>Quét mã ở trang này và xác nhận thanh toán</li>
              </ol>
            </div>
            
            {/* Nút giả lập hoàn tất (Thực tế là check webhook/poll API) */}
            <button className="btn-fake-paid" onClick={handleCompletePayment}>
              [Mô phỏng] Đã thanh toán
            </button>
          </div>
        </div>

        {/* Cột 3: Tóm tắt thông tin */}
        <div className="col-summary">
          
          <div className="summary-card">
            <h3 className="card-title">Thông tin hành khách</h3>
            <div className="info-row">
              <span>Họ và tên</span>
              <strong>{customer.hoTen}</strong>
            </div>
            <div className="info-row">
              <span>Số điện thoại</span>
              <strong>{customer.soDienThoai}</strong>
            </div>
            <div className="info-row">
              <span>Email</span>
              <strong>{customer.email}</strong>
            </div>
          </div>

          <div className="summary-card">
            <div className="card-header-flex">
              <h3 className="card-title">Thông tin chuyến đi <span>(i)</span></h3>
            </div>
            <div className="info-row">
              <span>Tuyến xe</span>
              <strong>Miền Tây - Đà Lạt</strong>
            </div>
            <div className="info-row">
              <span>Thời gian xuất bến</span>
              <strong className="text-blue">19:00 01/04/2026</strong>
            </div>
            <div className="info-row">
              <span>Số lượng ghế</span>
              <strong>{seats.length} Ghế</strong>
            </div>
            <div className="info-row">
              <span>Số ghế</span>
              <strong className="text-orange">{seats.join(', ')}</strong>
            </div>
            <div className="info-row align-top">
              <span>Điểm lên xe</span>
              <div className="text-right">
                <strong>Bến xe Miền Tây</strong>
                <p className="sub-address">395 Kinh Dương Vương, P.An Lạc, Q.Bình Tân, TP.HCM</p>
              </div>
            </div>
            <div className="info-row align-top">
              <span>Thời gian tới điểm lên xe</span>
              <div className="text-right text-orange">
                <strong>Trước 18:45<br/>01/04/2026</strong>
              </div>
            </div>
            <div className="info-row align-top">
              <span>Điểm trả khách</span>
              <div className="text-right">
                <strong>Bến xe Đà Lạt</strong>
                <p className="sub-address">1 Đường Tô Hiến Thành, Phường 3, Thành phố Đà Lạt, Lâm Đồng, Vietnam</p>
              </div>
            </div>
            <div className="info-row border-top-dashed mt-3 pt-3">
              <span>Tổng tiền lượt đi</span>
              <strong>{total.toLocaleString('vi-VN')}đ</strong>
            </div>
          </div>

          <div className="summary-card">
            <h3 className="card-title">Chi tiết giá <span>(i)</span></h3>
            <div className="info-row">
              <span>Giá vé lượt đi</span>
              <strong>{total.toLocaleString('vi-VN')}đ</strong>
            </div>
            <div className="info-row">
              <span>Phí thanh toán</span>
              <strong>0đ</strong>
            </div>
            <div className="info-row border-top-solid mt-2 pt-2 text-bold">
              <span>Tổng tiền</span>
              <strong className="text-orange">{total.toLocaleString('vi-VN')}đ</strong>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default ThanhToan;
