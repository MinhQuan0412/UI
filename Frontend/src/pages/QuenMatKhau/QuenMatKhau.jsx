import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './QuenMatKhau.css';

const QuenMatKhau = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1); // 1: Input Phone, 2: Reset Password, 3: Success
  const [phoneNumber, setPhoneNumber] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');

  const handleVerifyPhone = (e) => {
    e.preventDefault();
    if (phoneNumber.trim().length < 10) {
      setError('Số điện thoại không hợp lệ');
      return;
    }
    setError('');
    // Giả lập xác thực SDT thành công
    setStep(2);
  };

  const handleResetPassword = (e) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      setError('Mật khẩu xác nhận không khớp');
      return;
    }
    if (newPassword.length < 6) {
      setError('Mật khẩu phải từ 6 ký tự trở lên');
      return;
    }
    setError('');
    // Giả lập đổi mật khẩu thành công
    setStep(3);
  };

  return (
    <div className="forgot-container">
      <div className="forgot-card">
        <h2 className="forgot-title">Quên Mật Khẩu</h2>
        
        {step === 1 && (
          <>
            <p className="forgot-subtitle">Vui lòng nhập số điện thoại đã đăng ký để xác thực.</p>
            {error && <p className="error-text">{error}</p>}
            <form onSubmit={handleVerifyPhone} className="forgot-form">
              <div className="form-group">
                <input 
                  type="tel" 
                  placeholder="Nhập số điện thoại" 
                  value={phoneNumber} 
                  onChange={(e) => setPhoneNumber(e.target.value)} 
                  required 
                  className="input-field"
                />
              </div>
              <button type="submit" className="btn-forgot-submit">Xác thực số điện thoại</button>
            </form>
          </>
        )}

        {step === 2 && (
          <>
            <p className="forgot-subtitle">Tạo mật khẩu mới cho tài khoản của bạn.</p>
            {error && <p className="error-text">{error}</p>}
            <form onSubmit={handleResetPassword} className="forgot-form">
              <div className="form-group">
                <input 
                  type="password" 
                  placeholder="Mật khẩu mới" 
                  value={newPassword} 
                  onChange={(e) => setNewPassword(e.target.value)} 
                  required 
                  className="input-field"
                />
              </div>
              <div className="form-group">
                <input 
                  type="password" 
                  placeholder="Xác nhận mật khẩu mới" 
                  value={confirmPassword} 
                  onChange={(e) => setConfirmPassword(e.target.value)} 
                  required 
                  className="input-field"
                />
              </div>
              <button type="submit" className="btn-forgot-submit">Tạo Mật Khẩu Mới</button>
            </form>
          </>
        )}

        {step === 3 && (
          <div className="forgot-success">
            <div className="success-icon">✓</div>
            <h3>Khôi phục thành công!</h3>
            <p>Mật khẩu của bạn đã được cập nhật. Vui lòng đăng nhập lại với mật khẩu mới.</p>
            <button className="btn-forgot-submit" onClick={() => navigate('/dang-nhap')}>Đến trang đăng nhập</button>
          </div>
        )}

        {step !== 3 && (
          <div className="forgot-footer">
            <Link to="/dang-nhap">← Quay lại Đăng nhập</Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default QuenMatKhau;
