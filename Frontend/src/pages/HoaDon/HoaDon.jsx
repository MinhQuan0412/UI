import React from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import './HoaDon.css';

const HoaDon = () => {
  const [searchParams] = useSearchParams();
  const code = searchParams.get('code') || 'VEX00000';

  return (
    <div className="invoice-container">
      <div className="invoice-wrapper">
        <div className="invoice-header">
          <div className="invoice-logo">🚌 XeKhachPro</div>
          <div className="invoice-status success">Đã Thanh Toán</div>
        </div>

        <div className="invoice-body">
          <h2 className="invoice-title">Thông Tin Hóa Đơn / MÃ VÉ: <span className="highlight">{code}</span></h2>
          
          <div className="invoice-grid">
            <div className="invoice-section">
              <h3>Thông Tin Khách Hàng</h3>
              <p><strong>Họ & Tên:</strong> Nguyễn Văn A</p>
              <p><strong>Số Điện Thoại:</strong> 0901234567</p>
              <p><strong>Email:</strong> nguyenvana@example.com</p>
            </div>
            
            <div className="invoice-section">
              <h3>Thông Tin Chuyến Xe</h3>
              <p><strong>Tuyến:</strong> Sài Gòn ➔ Đà Lạt</p>
              <p><strong>Thời gian đi:</strong> 22:30 - Ngày 15/11/2026</p>
              <p><strong>Biển số xe:</strong> 51B - 888.88</p>
              <p><strong>Vị trí ghế:</strong> A01, A02</p>
            </div>
          </div>

          <div className="invoice-payment">
            <div className="payment-row">
              <span>Giá vé (2 vé):</span>
              <span>400,000 VNĐ</span>
            </div>
            <div className="payment-row">
              <span>Mã giảm giá:</span>
              <span>- 0 VNĐ</span>
            </div>
            <div className="payment-row total">
              <span>Tổng Tiền Đã Thanh Toán:</span>
              <span className="total-price">400,000 VNĐ</span>
            </div>
            <p className="payment-method">Phương thức thanh toán: Momo</p>
          </div>
          
          <div className="qr-code-section">
            <div className="qr-placeholder">Q R<br/>C O D E</div>
            <p className="qr-text">Trình mã này khi lên xe</p>
          </div>
        </div>
        
        <div className="invoice-footer">
          <button className="btn-print" onClick={() => window.print()}>🖨️ In Hóa Đơn</button>
          <Link to="/" className="btn-home">Về Trang Chủ</Link>
        </div>
      </div>
    </div>
  );
};

export default HoaDon;
