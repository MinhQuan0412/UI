import React from 'react';
import './TraCuuHoaDon.css'; /* Re-using base styles from Tra Cuu */

const XacThucHoaDon = () => {
  return (
    <div className="invoice-card">
      <h2 className="invoice-header-title">Xác thực hóa đơn</h2>
        
        <form className="invoice-form">
          <div className="input-group">
            <input type="text" placeholder="Chọn file XML" className="invoice-input" readOnly />
            <button type="button" className="input-icon" style={{cursor: 'pointer', borderLeft: '1px solid #ccc', borderRight: 'none'}}>
              📎
            </button>
          </div>

          <div className="captcha-group">
            <div className="captcha-image" style={{backgroundColor: '#e6e6fa'}}>
              <span style={{color: 'purple', fontSize: '28px', fontWeight: 'bold'}}>5</span>
              <span style={{color: 'teal', fontSize: '28px', fontWeight: 'bold'}}>1</span>
              <span style={{color: 'olive', fontSize: '28px', fontWeight: 'bold'}}>8</span>
              <span style={{color: 'green', fontSize: '28px', fontWeight: 'bold'}}>1</span>
              <span style={{color: 'olive', fontSize: '28px', fontWeight: 'bold'}}>2</span>
              <div className="strike-line" style={{background: 'red'}}></div>
              <div className="strike-line strike-2" style={{background: 'blue'}}></div>
            </div>
            <button type="button" className="refresh-captcha">🔄</button>
          </div>

          <div className="input-group">
            <input type="text" placeholder="Nhập mã xác thực" className="invoice-input full-width" />
          </div>

          <div className="invoice-actions">
            <button type="button" className="btn-invoice-action">Xác thực</button>
          </div>
        </form>
    </div>
  );
};

export default XacThucHoaDon;
