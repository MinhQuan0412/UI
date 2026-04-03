import React from 'react';
import './GioiThieu.css';

const GioiThieu = () => {
  return (
    <div className="about-container">
      <div className="about-header">
        <h1>Về Chúng Tôi</h1>
      </div>

      <div className="about-content">
        <section className="about-section">
          <h2>Tầm Nhìn & Sứ Mệnh</h2>
          <p>
            Được thành lập vào năm 2026, chúng tôi tự hào mang đến nền tảng đặt vé xe trực tuyến hiện đại, 
            giúp hàng triệu hành khách dễ dàng tìm kiếm, so sánh và lựa chọn những chuyến đi phù hợp nhất.
          </p>
          <p>
            Sứ mệnh của chúng tôi là "Số hóa ngành vận tải hành khách", rút ngắn khoảng cách giữa nhà xe và khách hàng, 
            đồng thời nâng cao trải nghiệm và chất lượng dịch vụ vận tải tại Việt Nam.
          </p>
        </section>

        <section className="about-section">
          <h2>Tại sao nên chọn hệ thống của chúng tôi?</h2>
          <div className="features-grid">
            <div className="feature-item">
              <div className="feature-icon">🛡️</div>
              <h4>Đảm bảo an toàn</h4>
              <p>Cam kết đối tác nhà xe uy tín, chất lượng dịch vụ được kiểm định.</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">⚡</div>
              <h4>Đặt vé siêu tốc</h4>
              <p>Quy trình đặt vé tối ưu chỉ trong 3 bước nhanh chóng.</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">💰</div>
              <h4>Giá vé minh bạch</h4>
              <p>Không phí ẩn, không tăng giá các dịp Lễ Tết so với quy định.</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">📞</div>
              <h4>Hỗ trợ 24/7</h4>
              <p>Tổng đài sẵn sàng giải đáp mọi thắc mắc của bạn.</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default GioiThieu;
