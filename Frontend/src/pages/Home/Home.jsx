import React from 'react';
import SearchForm from '../../components/SearchForm/SearchForm';
import './Home.css';
import { FaTicketAlt, FaShieldAlt, FaMapMarkedAlt } from 'react-icons/fa';

const Home = () => {
  return (
    <div className="home-page fade-in">
      {/* Hero Banner Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1>Hành trình an toàn - Đặt vé nhanh chóng</h1>
          <p>Hệ thống đặt vé xe trực tuyến BlueBus với hơn 100+ tuyến đường khắp cả nước.</p>
        </div>
      </section>

      {/* Search Section overlapping the banner */}
      <section className="search-section">
        <div className="container">
          <SearchForm />
        </div>
      </section>

      {/* Popular Routes Section */}
      <section className="popular-routes">
        <div className="container">
          <h2 className="section-title">Tuyến Phổ Biến</h2>
          <div className="routes-grid">
            <div className="route-card">
              <div className="route-image blue-gradient-1"></div>
              <div className="route-info">
                <h3>TP. Hồ Chí Minh - Đà Lạt</h3>
                <p className="price">Từ 250.000đ</p>
                <button className="book-btn">Đặt vé</button>
              </div>
            </div>
            <div className="route-card">
              <div className="route-image blue-gradient-2"></div>
              <div className="route-info">
                <h3>TP. Hồ Chí Minh - Nha Trang</h3>
                <p className="price">Từ 200.000đ</p>
                <button className="book-btn">Đặt vé</button>
              </div>
            </div>
            <div className="route-card">
              <div className="route-image blue-gradient-3"></div>
              <div className="route-info">
                <h3>Hà Nội - Sapa</h3>
                <p className="price">Từ 300.000đ</p>
                <button className="book-btn">Đặt vé</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <h2 className="section-title">Tại sao chọn BlueBus?</h2>
          <div className="features-grid">
            <div className="feature-item">
              <div className="feature-icon"><FaTicketAlt /></div>
              <h3>Đặt Vé Dễ Dàng</h3>
              <p>Chỉ với 3 bước đơn giản, bạn có thể mua vé ở bất cứ đâu.</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon"><FaShieldAlt /></div>
              <h3>Thanh Toán An Toàn</h3>
              <p>Hỗ trợ nhiều phương thức thanh toán an toàn và bảo mật.</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon"><FaMapMarkedAlt /></div>
              <h3>100+ Tuyến Đường</h3>
              <p>Mạng lưới rộng khắp, đáp ứng mọi nhu cầu di chuyển của bạn.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
