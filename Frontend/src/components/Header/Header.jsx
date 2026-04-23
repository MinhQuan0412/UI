import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaBus, FaUserCircle, FaBars, FaTimes } from 'react-icons/fa';
import './Header.css';

const Header = () => {
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="header">
      <div className="header-container">
        {/* Mobile Menu Toggle (Left) */}
        <button className="mobile-menu-btn" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <FaTimes size={24} color="white"/> : <FaBars size={24} color="white"/>}
        </button>

        {/* Logo (Center on mobile) */}
        <div className="logo">
          <Link to="/" style={{ textDecoration: 'none' }}>
            <h2 style={{ margin: 0, fontSize: '26px', fontWeight: '800', color: 'white', letterSpacing: '1px' }}>BlueBus</h2>
          </Link>
        </div>

        {/* Navigation */}
        <nav className={`nav-menu ${isMobileMenuOpen ? 'open' : ''}`}>
          <ul>
            <li><Link to="/" className="active" onClick={() => setIsMobileMenuOpen(false)}>Trang Chủ</Link></li>
            <li><Link to="/lich-trinh" onClick={() => setIsMobileMenuOpen(false)}>Lịch Trình</Link></li>
            <li><Link to="/tra-cuu-ve" onClick={() => setIsMobileMenuOpen(false)}>Tra Cứu Vé</Link></li>
            <li><Link to="/hoa-don" target="_blank" rel="noopener noreferrer" onClick={() => setIsMobileMenuOpen(false)}>Hóa Đơn</Link></li>
            <li><Link to="/gioi-thieu" onClick={() => setIsMobileMenuOpen(false)}>Giới Thiệu</Link></li>
            <li><Link to="/lien-he" onClick={() => setIsMobileMenuOpen(false)}>Liên Hệ</Link></li>
          </ul>
        </nav>

        {/* Auth Buttons (Right) */}
        <div className="auth-buttons">
          <button className="btn-auth-combined" onClick={() => { setIsMobileMenuOpen(false); navigate('/dang-nhap'); }}>
            <FaUserCircle size={22} className="desktop-icon-small" /> <span className="auth-text">Đăng nhập/Đăng ký</span>
          </button>
        </div>
      </div>
      
      {/* Overlay for mobile menu */}
      {isMobileMenuOpen && <div className="mobile-menu-overlay" onClick={() => setIsMobileMenuOpen(false)}></div>}
    </header>
  );
};

export default Header;
