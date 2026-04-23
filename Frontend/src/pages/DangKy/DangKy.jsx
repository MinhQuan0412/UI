import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../DangNhap/DangNhap.css';

const DangKy = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handlePhoneSubmit = (e) => {
    e.preventDefault();
    if (phone.length < 10) {
      alert('Vui lòng nhập số điện thoại hợp lệ');
      return;
    }
    setStep(2);
  };

  const handleOtpSubmit = (e) => {
    e.preventDefault();
    if (otp.length < 4) {
      alert('Vui lòng nhập mã xác thực gồm ít nhất 4 số');
      return;
    }
    setStep(3);
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert('Mật khẩu xác nhận không khớp!');
      return;
    }
    if (password.length < 6) {
      alert('Mật khẩu phải có ít nhất 6 ký tự!');
      return;
    }
    alert('Đăng ký thành công! Vui lòng đăng nhập.');
    navigate('/dang-nhap');
  };

  return (
    <div className="auth-page fade-in">
      <div className="auth-container">
        <div className="auth-card">
          <div className="auth-tabs">
            <div className="auth-tab inactive" onClick={() => navigate('/dang-nhap')}>
              Đăng nhập
            </div>
            <div className="auth-tab active">
              Đăng ký
            </div>
          </div>
          
          <div className="auth-body">
            {step === 1 && (
              <form className="auth-form fade-in" onSubmit={handlePhoneSubmit}>
                <p className="auth-step-desc">Vui lòng nhập số điện thoại để tiếp tục đăng ký.</p>
                <div className="futa-input-group">
                  <label>Số điện thoại</label>
                  <input 
                    type="tel" 
                    placeholder="Nhập số điện thoại" 
                    required 
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    autoFocus
                  />
                </div>
                <button type="submit" className="futa-action-btn">Tiếp tục</button>
              </form>
            )}

            {step === 2 && (
              <form className="auth-form fade-in" onSubmit={handleOtpSubmit}>
                <p className="auth-step-desc">Mã xác thực đã được gửi đến số điện thoại <strong>{phone}</strong></p>
                <div className="futa-input-group">
                  <label>Mã OTP</label>
                  <input 
                    type="number" 
                    placeholder="Nhập mã OTP (VD: 123456)" 
                    required 
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    autoFocus
                  />
                </div>
                <button type="submit" className="futa-action-btn">Xác thực</button>
                <button type="button" className="futa-action-btn btn-secondary" onClick={() => setStep(1)} style={{marginTop: '10px'}}>Quay lại</button>
              </form>
            )}

            {step === 3 && (
              <form className="auth-form fade-in" onSubmit={handlePasswordSubmit}>
                <p className="auth-step-desc">Vui lòng tạo mật khẩu cho tài khoản để bảo mật</p>
                <div className="futa-input-group">
                  <label>Mật khẩu</label>
                  <input 
                    type="password" 
                    placeholder="Nhập mật khẩu" 
                    required 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoFocus
                  />
                </div>
                <div className="futa-input-group">
                  <label>Xác nhận mật khẩu</label>
                  <input 
                    type="password" 
                    placeholder="Nhập lại mật khẩu" 
                    required 
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                  />
                </div>
                <button type="submit" className="futa-action-btn">Hoàn tất đăng ký</button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DangKy;
