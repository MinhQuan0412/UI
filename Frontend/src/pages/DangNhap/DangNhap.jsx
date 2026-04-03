import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './DangNhap.css';
import { FaUserCircle, FaEnvelope, FaLock, FaPhoneAlt } from 'react-icons/fa';

const DangNhap = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('login');

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    const emailInput = e.target.querySelector('input[type="email"]');
    if (emailInput && emailInput.value === 'admin@bluebus.vn') {
      alert('Đăng nhập thành công với quyền Quản Trị Viên (Admin)!');
      navigate('/admin');
    } else {
      alert('Đăng nhập thành công với quyền Khách Hàng (User)!');
      navigate('/');
    }
  };

  // Kiểm tra URL nếu bấm nút "Đăng Ký" trên Header thì mở thẻ tab "Đăng ký" thay vì đăng nhập
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (params.get('tab') === 'register') {
      setActiveTab('register');
    }
  }, [location]);

  return (
    <div className="auth-page fade-in">
      <div className="auth-container">
        
        <div className="auth-box">
          <div className="auth-tabs">
            <button 
              className={`auth-tab ${activeTab === 'login' ? 'active' : ''}`}
              onClick={() => setActiveTab('login')}
            >
              Đăng Nhập
            </button>
            <button 
              className={`auth-tab ${activeTab === 'register' ? 'active' : ''}`}
              onClick={() => setActiveTab('register')}
            >
              Đăng Ký
            </button>
          </div>

          <div className="auth-body">
            {activeTab === 'login' ? (
              <form className="auth-form fade-in" onSubmit={handleLoginSubmit}>
                <h2>Chào mừng trở lại!</h2>
                
                <div className="form-group">
                  <div className="input-wrapper-auth">
                    <FaEnvelope className="input-icon" />
                    <input type="email" placeholder="Email hoặc Số điện thoại" required />
                  </div>
                </div>

                <div className="form-group">
                  <div className="input-wrapper-auth">
                    <FaLock className="input-icon" />
                    <input type="password" placeholder="Mật khẩu" required />
                  </div>
                </div>

                <div className="form-options">
                  <label className="remember-me">
                    <input type="checkbox" /> Ghi nhớ tôi
                  </label>
                  <a href="#" className="forgot-password">Quên mật khẩu?</a>
                </div>

                <button type="submit" className="btn-auth-submit">Đăng Nhập</button>
                
              </form>
            ) : (
              <form className="auth-form fade-in" onSubmit={(e) => { e.preventDefault(); alert('Chưa nối Backend!'); }}>
                <h2>Tạo tài khoản mới</h2>
                
                <div className="form-group">
                  <div className="input-wrapper-auth">
                    <FaUserCircle className="input-icon" />
                    <input type="text" placeholder="Họ và Tên" required />
                  </div>
                </div>

                <div className="form-group">
                  <div className="input-wrapper-auth">
                    <FaPhoneAlt className="input-icon" />
                    <input type="tel" placeholder="Số điện thoại" required />
                  </div>
                </div>

                <div className="form-group">
                  <div className="input-wrapper-auth">
                    <FaEnvelope className="input-icon" />
                    <input type="email" placeholder="Email (Không bắt buộc)" />
                  </div>
                </div>

                <div className="form-group">
                  <div className="input-wrapper-auth">
                    <FaLock className="input-icon" />
                    <input type="password" placeholder="Mật khẩu" required />
                  </div>
                </div>

                <button type="submit" className="btn-auth-submit">Đăng Ký Tài Khoản</button>
              </form>
            )}
            
            <div className="auth-divider">
              <span>hoặc đăng nhập bằng</span>
            </div>

            <div className="social-auth">
              <button className="btn-social google">
                <img src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg" alt="Google" />
                Google
              </button>
              <button className="btn-social facebook">
                <img src="https://upload.wikimedia.org/wikipedia/commons/0/05/Facebook_Logo_%282019%29.png" alt="Facebook" />
                Facebook
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default DangNhap;
