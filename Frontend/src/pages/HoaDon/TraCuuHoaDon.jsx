import React from 'react';
import './TraCuuHoaDon.css';

const TraCuuHoaDon = () => {
  return (
    <div className="invoice-card">
      <h2 className="invoice-header-title">Tra cứu hóa đơn</h2>
        
        <form className="invoice-form">
          <div className="input-group">
            <span className="input-icon">👤</span>
            <input type="text" placeholder="Mã số bí mật" className="invoice-input" />
          </div>

          <div className="captcha-group">
            <div className="captcha-image">
              <span style={{color: 'purple', fontSize: '28px', fontWeight: 'bold'}}>7</span>
              <span style={{color: 'black', fontSize: '28px', fontWeight: 'bold'}}>1</span>
              <span style={{color: 'orange', fontSize: '28px', fontWeight: 'bold'}}>2</span>
              <span style={{color: 'green', fontSize: '28px', fontWeight: 'bold'}}>1</span>
              <span style={{color: 'teal', fontSize: '28px', fontWeight: 'bold'}}>8</span>
              <div className="strike-line"></div>
              <div className="strike-line strike-2"></div>
            </div>
            <button type="button" className="refresh-captcha">🔄</button>
          </div>

          <div className="input-group">
            <input type="text" placeholder="Nhập mã xác thực" className="invoice-input full-width" />
          </div>

          <div className="invoice-actions">
            <button type="button" className="btn-invoice-action">🔍 Tra cứu</button>
          </div>
        </form>
    </div>
  );
};

export default TraCuuHoaDon;
