import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './DangKy.css';

const DangKy = () => {
  const [formData, setFormData] = useState({
    hoTen: '',
    soDienThoai: '',
    email: '',
    matKhau: '',
    xacNhanMatKhau: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if(formData.matKhau !== formData.xacNhanMatKhau) {
      alert("Mật khẩu xác nhận không khớp!");
      return;
    }
    console.log("Submit Đăng Ký:", formData);
    alert("Đăng ký thành công (Mô phỏng Frontend)");
  };

  return (
    <div className="register-container">
      <div className="register-card">
        <h2 className="register-title">Đăng Ký Tài Khoản</h2>
        <p className="register-subtitle">Tạo tài khoản để đặt vé xe dễ dàng hơn</p>
        
        <form onSubmit={handleSubmit} className="register-form">
          <div className="form-group">
            <label>Họ và tên</label>
            <input type="text" name="hoTen" placeholder="Nhập họ và tên" value={formData.hoTen} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Số điện thoại</label>
            <input type="tel" name="soDienThoai" placeholder="Nhập số điện thoại" value={formData.soDienThoai} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Email (Tùy chọn)</label>
            <input type="email" name="email" placeholder="Nhập email" value={formData.email} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Mật khẩu</label>
            <input type="password" name="matKhau" placeholder="Nhập mật khẩu" value={formData.matKhau} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Xác nhận mật khẩu</label>
            <input type="password" name="xacNhanMatKhau" placeholder="Nhập lại mật khẩu" value={formData.xacNhanMatKhau} onChange={handleChange} required />
          </div>
          
          <button type="submit" className="btn-register-submit">Tiếp tục</button>
        </form>
        
        <div className="register-footer">
          <p>Đã có tài khoản? <Link to="/dang-nhap">Đăng nhập ngay</Link></p>
        </div>
      </div>
    </div>
  );
};

export default DangKy;
