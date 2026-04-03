import React from 'react';
import './LienHe.css';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaPaperPlane, FaClock } from 'react-icons/fa';

const LienHe = () => {
  return (
    <div className="contact-page fade-in">
      <div className="contact-banner">
        <div className="container">
          <h1>Liên Hệ Với Chúng Tôi</h1>
          <p>BlueBus luôn sẵn sàng lắng nghe và hỗ trợ hành khách 24/7</p>
        </div>
      </div>

      <div className="container contact-content">
        <div className="contact-grid">
          
          <div className="contact-info-card">
            <h2>Thông Tin Hệ Thống</h2>
            <p className="contact-desc">Mọi thắc mắc về việc đặt vé, thay đổi lịch trình hoặc khiếu nại, vui lòng liên hệ trực tiếp với chúng tôi qua các kênh sau:</p>
            
            <div className="info-list">
              <div className="info-item">
                <div className="icon-wrapper"><FaPhoneAlt /></div>
                <div>
                  <h4>Tổng đài đặt vé (1000đ/phút)</h4>
                  <p><strong>1900 1234</strong></p>
                </div>
              </div>
              
              <div className="info-item">
                <div className="icon-wrapper"><FaEnvelope /></div>
                <div>
                  <h4>Email Hỗ Trợ</h4>
                  <p>hotro@bluebus.vn</p>
                </div>
              </div>

              <div className="info-item">
                <div className="icon-wrapper"><FaClock /></div>
                <div>
                  <h4>Giờ làm việc</h4>
                  <p>24/7 (Cả dịp Lễ, Tết)</p>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-form-card">
            <h2>Gửi Tin Nhắn</h2>
            <form onSubmit={(e) => { e.preventDefault(); alert('Cảm ơn bạn! Lời nhắn đã được gửi đến bộ phận CSKH.'); }}>
              <div className="form-group-contact">
                <label>Họ và Tên</label>
                <input type="text" placeholder="Nhập tên của bạn" required />
              </div>

              <div className="form-row">
                <div className="form-group-contact">
                  <label>Số điện thoại</label>
                  <input type="tel" placeholder="Ví dụ: 0912345678" required />
                </div>
                <div className="form-group-contact">
                  <label>Email</label>
                  <input type="email" placeholder="Ví dụ: phamquann@gmail.com" />
                </div>
              </div>

              <div className="form-group-contact">
                <label>Nội dung cần hỗ trợ</label>
                <textarea rows="5" placeholder="Bạn cần BlueBus hỗ trợ vấn đề gì?" required></textarea>
              </div>

              <button type="submit" className="btn-submit-contact">
                Gửi Yêu Cầu <FaPaperPlane />
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
};

export default LienHe;
