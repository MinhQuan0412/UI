import React from 'react';
import '../AdminShared.css';

const mockTickets = [
  { id: 'VE8932', customer: 'Nguyễn Văn A', tripId: 'C01', seat: 'A2', dateOrder: '20/12/2024', total: '250.000đ', status: 'Đã thanh toán' },
  { id: 'VE8933', customer: 'Trần Thị B', tripId: 'C01', seat: 'B1', dateOrder: '21/12/2024', total: '250.000đ', status: 'Chưa thanh toán' },
  { id: 'VE8934', customer: 'Lê Hoàng C', tripId: 'C02', seat: 'A5, A6', dateOrder: '22/12/2024', total: '400.000đ', status: 'Đã hủy' }
];

const QuanLyVe = () => {
  return (
    <div className="admin-page fade-in">
      <div className="page-header">
        <h2>Tra Cứu / Kiểm Soát Vé Đặt</h2>
        <button className="btn-add" style={{backgroundColor: '#3B82F6'}}>Xuất vé (Tại quầy)</button>
      </div>

      <div className="table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Mã Vé</th>
              <th>Khách Hàng</th>
              <th>Chuyến (ID)</th>
              <th>Vị Trí Ghế</th>
              <th>Ngày Đặt</th>
              <th>Tổng Tiền</th>
              <th>Tình trạng</th>
              <th>Thao Tác</th>
            </tr>
          </thead>
          <tbody>
            {mockTickets.map((ticket) => (
              <tr key={ticket.id}>
                <td><strong>{ticket.id}</strong></td>
                <td>{ticket.customer}</td>
                <td><span style={{color: '#10B981', fontWeight: 'bold'}}>{ticket.tripId}</span></td>
                <td><strong>{ticket.seat}</strong></td>
                <td>{ticket.dateOrder}</td>
                <td style={{ color: '#E53935', fontWeight: 'bold' }}>{ticket.total}</td>
                <td>
                  <span className={`status-badge ${ticket.status === 'Đã thanh toán' ? 'status-active' : ticket.status === 'Đã hủy' ? 'status-inactive' : 'status-warning'}`}>
                    {ticket.status}
                  </span>
                </td>
                <td>
                  <div className="action-btns">
                    <button className="btn-edit">In vé</button>
                    {ticket.status !== 'Đã hủy' && <button className="btn-delete">Hủy</button>}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default QuanLyVe;
