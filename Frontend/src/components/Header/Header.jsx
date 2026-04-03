import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaBus, FaUserCircle } from 'react-icons/fa';
import './Header.css';

const Header = () => {
  const navigate = useNavigate();

  return (
    <header className="header">
      <div className="header-container">
        {/* Logo */}
        <div className="logo">
          <Link to="/">
            <FaBus className="logo-icon" />
            <span className="logo-text">BlueBus</span>
          </Link>
        </div>

        {/* Navigation */}
        <nav className="nav-menu">
          <ul>
            <li><Link to="/" className="active">Trang Chủ</Link></li>
            <li><Link to="/lich-trinh">Lịch Trình</Link></li>
            <li><Link to="/tra-cuu-ve">Tra Cứu Vé</Link></li>
            <li><Link to="/gioi-thieu">Giới Thiệu</Link></li>
            <li><Link to="/lien-he">Liên Hệ</Link></li>
          </ul>
        </nav>

        {/* Auth Buttons */}
        <div className="auth-buttons">
          <button className="btn-login" onClick={() => navigate('/dang-nhap')}>
            <FaUserCircle /> Đăng Nhập
          </button>
          <button className="btn-register" onClick={() => navigate('/dang-ky')}>Đăng Ký</button>
        </div>
      </div>
    </header>
  );
};

export default Header;
