import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './QuenMatKhau.css';

const QuenMatKhau = () => {
  const [phoneOrEmail, setPhoneOrEmail] = useState('');
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Gửi mã OTP đến:", phoneOrEmail);
    // Giả lập gửi OTP thành công
    setIsSent(true);
  };

  return (
    <div className="forgot-container">
      <div className="forgot-card">
        <h2 className="forgot-title">Quên Mật Khẩu</h2>
        
        {!isSent ? (
          <>
            <p className="forgot-subtitle">Vui lòng nhập số điện thoại hoặc email đã đăng ký để tìm lại mật khẩu.</p>
            <form onSubmit={handleSubmit} className="forgot-form">
              <div className="form-group">
                <label>Số điện thoại hoặc Email</label>
                <input 
                  type="text" 
                  placeholder="Nhập SĐT / Email" 
                  value={phoneOrEmail} 
                  onChange={(e) => setPhoneOrEmail(e.target.value)} 
                  required 
                />
              </div>
              <button type="submit" className="btn-forgot-submit">Gửi Mã Khôi Phục</button>
            </form>
          </>
        ) : (
          <div className="forgot-success">
            <div className="success-icon">✓</div>
            <h3>Yêu cầu đã được gửi</h3>
            <p>Vui lòng kiểm tra tin nhắn ({phoneOrEmail}) để nhận mã khôi phục mật khẩu. (Mô phỏng Frontend)</p>
            <button className="btn-forgot-submit" onClick={() => setIsSent(false)}>Nhập lại</button>
          </div>
        )}

        <div className="forgot-footer">
          <Link to="/dang-nhap">← Quay lại Đăng nhập</Link>
        </div>
      </div>
    </div>
  );
};

export default QuenMatKhau;
