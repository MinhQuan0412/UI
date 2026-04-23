import React from 'react';
import SearchForm from '../../components/SearchForm/SearchForm';
import './Home.css';
import { FaUsers, FaBus, FaMapMarkerAlt } from 'react-icons/fa';

const Home = () => {
  return (
    <div className="bb-home-page fade-in">
      <section className="bb-hero-section">
        <div className="hero-banner-wrapper">
          <img 
            src="/commercial_bus_banner_wide_new.png" 
            alt="Blue Bus Banner" 
            className="hero-bus-image"
          />
        </div>
      </section>

      {/* Search Section overlapping the banner */}
      <section className="bb-search-section">
        <div className="container">
          <SearchForm />
        </div>
      </section>

      {/* Removed Promotions Section based on feedback */}

      {/* POPULAR ROUTES SECTION */}
      <section className="bb-popular-routes">
        <div className="container">
          <h2 className="bb-section-title text-center" style={{ color: '#0060C4', marginBottom: '5px' }}>TUYẾN PHỔ BIẾN</h2>
          <p className="text-center" style={{ color: '#555', marginBottom: '30px' }}>Được khách hàng tin tưởng và lựa chọn</p>
          <div className="bb-routes-grid">
            
            {/* CARD 1 */}
            <div className="bb-route-card">
              <div className="route-thumbnail" onClick={() => window.location.href='/tim-chuyen'}>
                <div className="route-bg" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1583417319070-4a69db38a482?auto=format&fit=crop&q=80&w=800')" }}></div>
                <div className="route-thumb-overlay">
                  <span className="route-thumb-label">Tuyến xe từ</span>
                  <h3 className="route-thumb-city">Tp Hồ Chí Minh</h3>
                </div>
              </div>
              <div className="route-list">
                <a href="/tim-chuyen" className="route-item">
                  <div className="route-item-left">
                    <span className="destination">Đà Lạt</span>
                    <span className="distance">310km - 8 giờ</span>
                  </div>
                  <div className="route-item-right">
                    <span className="price">290.000đ</span>
                  </div>
                </a>
                <a href="/tim-chuyen" className="route-item">
                  <div className="route-item-left">
                    <span className="destination">Cần Thơ</span>
                    <span className="distance">172km - 3.5 giờ</span>
                  </div>
                  <div className="route-item-right">
                    <span className="price">165.000đ</span>
                  </div>
                </a>
                <a href="/tim-chuyen" className="route-item">
                  <div className="route-item-left">
                    <span className="destination">Long Xuyên</span>
                    <span className="distance">209km - 4 giờ</span>
                  </div>
                  <div className="route-item-right">
                    <span className="price">200.000đ</span>
                  </div>
                </a>
              </div>
            </div>

            {/* CARD 2 */}
            <div className="bb-route-card">
              <div className="route-thumbnail" onClick={() => window.location.href='/tim-chuyen'}>
                <div className="route-bg" style={{ backgroundImage: "url('/dalat_route_card.png')" }}></div>
                <div className="route-thumb-overlay">
                  <span className="route-thumb-label">Tuyến xe từ</span>
                  <h3 className="route-thumb-city">Đà Lạt</h3>
                </div>
              </div>
              <div className="route-list">
                <a href="/tim-chuyen" className="route-item">
                  <div className="route-item-left">
                    <span className="destination">Tp. Hồ Chí Minh</span>
                    <span className="distance">305km - 8 giờ</span>
                  </div>
                  <div className="route-item-right">
                    <span className="price">290.000đ</span>
                  </div>
                </a>
                <a href="/tim-chuyen" className="route-item">
                  <div className="route-item-left">
                    <span className="destination">Đà Nẵng</span>
                    <span className="distance">700km - 14 giờ</span>
                  </div>
                  <div className="route-item-right">
                    <span className="price">430.000đ</span>
                  </div>
                </a>
                <a href="/tim-chuyen" className="route-item">
                  <div className="route-item-left">
                    <span className="destination">Cần Thơ</span>
                    <span className="distance">464km - 11 giờ</span>
                  </div>
                  <div className="route-item-right">
                    <span className="price">445.000đ</span>
                  </div>
                </a>
              </div>
            </div>

            {/* CARD 3 */}
            <div className="bb-route-card">
              <div className="route-thumbnail" onClick={() => window.location.href='/tim-chuyen'}>
                <div className="route-bg" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?auto=format&fit=crop&q=80&w=800')" }}></div>
                <div className="route-thumb-overlay">
                  <span className="route-thumb-label">Tuyến xe từ</span>
                  <h3 className="route-thumb-city">Đà Nẵng</h3>
                </div>
              </div>
              <div className="route-list">
                <a href="/tim-chuyen" className="route-item">
                  <div className="route-item-left">
                    <span className="destination">Đà Lạt</span>
                    <span className="distance">700km - 14 giờ</span>
                  </div>
                  <div className="route-item-right">
                    <span className="price">290.000đ</span>
                  </div>
                </a>
                <a href="/tim-chuyen" className="route-item">
                  <div className="route-item-left">
                    <span className="destination">Tp. Hồ Chí Minh</span>
                    <span className="distance">990km - 20 giờ</span>
                  </div>
                  <div className="route-item-right">
                    <span className="price">430.000đ</span>
                  </div>
                </a>
                <a href="/tim-chuyen" className="route-item">
                  <div className="route-item-left">
                    <span className="destination">Nha Trang</span>
                    <span className="distance">550km - 10 giờ</span>
                  </div>
                  <div className="route-item-right">
                    <span className="price">245.000đ</span>
                  </div>
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="bb-stats-section">
        <div className="container">
          <h2 className="bb-section-title text-center">Chất lượng là danh dự</h2>
          <div className="bb-stats-grid">
            <div className="stat-item">
              <div className="stat-icon"><FaUsers /></div>
              <h3>20M+</h3>
              <p>Hơn 20 triệu lượt khách</p>
            </div>
            <div className="stat-item">
              <div className="stat-icon"><FaMapMarkerAlt /></div>
              <h3>500+</h3>
              <p>Hơn 500 phòng vé, trạm trung chuyển</p>
            </div>
            <div className="stat-item">
              <div className="stat-icon"><FaBus /></div>
              <h3>1,000+</h3>
              <p>Hơn 1,000 chuyến xe</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
