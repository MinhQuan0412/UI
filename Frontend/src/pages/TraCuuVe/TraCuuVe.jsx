import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './TraCuuVe.css';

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
    <div className="lookup-container">
      <div className="lookup-header">
        <h1>Tra Cứu Thông Tin Đặt Vé</h1>
        <p>Kiểm tra trạng thái chuyến đi, vị trí ghế và thanh toán của bạn</p>
      </div>
      
      <div className="lookup-card">
        <form onSubmit={handleSearch} className="lookup-form">
          <div className="input-group">
            <label>Mã chuyến / Mã vé</label>
            <input 
              type="text" 
              placeholder="VD: VEX12345" 
              value={ticketCode}
              onChange={(e) => setTicketCode(e.target.value)}
              required 
            />
          </div>
          
          <div className="input-group">
            <label>Số điện thoại đặt vé</label>
            <input 
              type="tel" 
              placeholder="Nhập số điện thoại" 
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              required 
            />
          </div>
          
          <button type="submit" className="btn-lookup">Tra Cứu Ngay</button>
        </form>
      </div>

      <div className="lookup-guide">
        <h3>Lưu ý:</h3>
        <ul>
          <li>Mã vé được gửi vào tin nhắn SMS / Zalo hoặc Email của bạn.</li>
          <li>Bạn có thể đăng nhập để xem dễ dàng thông tin tất cả các vé trong mục <strong>Lịch sử đặt vé</strong>.</li>
        </ul>
      </div>
    </div>
  );
};

export default TraCuuVe;
