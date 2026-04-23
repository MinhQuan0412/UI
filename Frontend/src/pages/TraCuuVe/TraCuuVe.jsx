import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../HoaDon/TraCuuHoaDon.css';

const TraCuuVe = () => {
  const [ticketCode, setTicketCode] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    console.log("Tra cứu vé:", ticketCode, phoneNumber);
    // Giả lập Frontend -> Nhảy sang trang Hóa Đơn (chi tiết vé)
    navigate(`/hoa-don?code=${ticketCode}`);
  };

  return (
    <div className="invoice-page fade-in">
      <div className="invoice-wrapper" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', backgroundColor: 'transparent', boxShadow: 'none', border: 'none' }}>
        <h2 style={{ fontSize: '22px', marginBottom: '30px', color: '#008080', textTransform: 'uppercase', fontWeight: '600' }}>Tra cứu thông tin đặt vé</h2>
        
        <div className="invoice-card" style={{ maxWidth: '500px', width: '100%' }}>
          <form onSubmit={handleSearch} className="invoice-form">
            <div className="input-group">
              <input 
                type="tel" 
                placeholder="Vui lòng nhập số điện thoại" 
                className="invoice-input full-width" 
                style={{ borderRadius: '8px', padding: '12px' }}
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                required
              />
            </div>
            
            <div className="input-group">
              <input 
                type="text" 
                placeholder="Vui lòng nhập mã vé" 
                className="invoice-input full-width" 
                style={{ borderRadius: '8px', padding: '12px' }}
                value={ticketCode}
                onChange={(e) => setTicketCode(e.target.value)}
                required
              />
            </div>

            <div className="invoice-actions" style={{ justifyContent: 'center', marginTop: '10px' }}>
              <button type="submit" style={{ width: '250px', padding: '12px', backgroundColor: '#e6f0fa', color: '#0060C4', border: 'none', borderRadius: '24px', fontWeight: '600', fontSize: '15px', cursor: 'pointer' }}>Tra cứu</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default TraCuuVe;
