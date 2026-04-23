import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './DangNhap.css';
import { FaLock, FaPhoneAlt } from 'react-icons/fa';

const DangNhap = () => {
  const navigate = useNavigate();
  const [phoneNumber, setPhoneNumber] = useState('');
  const [password, setPassword] = useState('');

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    
    // Kiểm tra linh hoạt hơn, bất kỳ SĐT hoặc Mật khẩu nào chứa chữ "admin" (không phân biệt hoa thường) đều vào Admin
    const strPhone = phoneNumber.toLowerCase();
    const strPass = password.toLowerCase();
    
    if (strPhone === '0123456789' || strPhone.includes('admin') || strPass.includes('admin')) {
      alert('Đăng nhập thành công với quyền Quản Trị Viên!');
      navigate('/admin');
    } else {
      alert('Đăng nhập thành công với quyền Khách Hàng!\n(Gợi ý: Nếu muốn vào Admin, xin hãy đăng nhập với số điện thoại "admin")');
      navigate('/');
    }
  };

  return (
    <div className="auth-page fade-in">
      <div className="auth-container">
        <div className="auth-card">
          <div className="auth-tabs">
            <div className="auth-tab active">
              Đăng nhập
            </div>
            <div className="auth-tab inactive" onClick={() => navigate('/dang-ky')}>
              Đăng ký
            </div>
          </div>
          
          <div className="auth-body">
            <form className="auth-form" onSubmit={handleLoginSubmit}>
              <div className="futa-input-group">
                <label>Số điện thoại</label>
                <input 
                  type="tel" 
                  placeholder="Nhập số điện thoại" 
                  required 
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                />
              </div>

              <div className="futa-input-group">
                <label>Mật khẩu</label>
                <input 
                  type="password" 
                  placeholder="Nhập mật khẩu" 
                  required 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              <div className="form-options">
                <Link to="/quen-mat-khau" className="forgot-password">Quên mật khẩu?</Link>
              </div>

              <button type="submit" className="futa-action-btn">Đăng nhập</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DangNhap;
