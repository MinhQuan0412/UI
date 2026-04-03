import React from 'react';
import './TaiKhoan.css';

const TaiKhoan = () => {
  return (
    <div className="account-container">
      <div className="account-sidebar">
        <div className="user-avatar">
          <div className="avatar-circle">NV</div>
          <h3>Nguyễn Văn A</h3>
          <p>Thành viên Đồng</p>
        </div>
        <nav className="account-nav">
          <a href="#" className="active">👤 Thông tin cá nhân</a>
          <a href="#">🎫 Vé của tôi</a>
          <a href="#">🎁 Ưu đãi & Điểm thưởng</a>
          <a href="#">🔒 Đổi mật khẩu</a>
          <a href="#" className="logout-btn">🚪 Đăng xuất</a>
        </nav>
      </div>

      <div className="account-content">
        <h2 className="content-title">Hồ Sơ Cá Nhân</h2>
        <div className="account-card">
          <form className="account-form">
            <div className="form-group-row">
              <div className="form-group">
                <label>Họ và Tên</label>
                <input type="text" defaultValue="Nguyễn Văn A" />
              </div>
              <div className="form-group">
                <label>Giới tính</label>
                <select defaultValue="nam">
                  <option value="nam">Nam</option>
                  <option value="nu">Nữ</option>
                  <option value="khac">Khác</option>
                </select>
              </div>
            </div>
            
            <div className="form-group-row">
              <div className="form-group">
                <label>Số điện thoại</label>
                <input type="tel" defaultValue="0901234567" readOnly className="readonly" />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input type="email" defaultValue="nguyenvana@example.com" />
              </div>
            </div>
            
            <div className="form-group">
              <label>Địa chỉ</label>
              <input type="text" defaultValue="Quận 1, Hồ Chí Minh" />
            </div>

            <button type="submit" className="btn-save-profile">Cập Nhật Thông Tin</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default TaiKhoan;
