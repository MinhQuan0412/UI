import React from 'react';
import '../AdminShared.css';

const mockTrips = [
  { id: 'C01', route: 'Sài Gòn - Đà Lạt', bus: '51B-123.45', date: '25/12/2024', time: '07:00', price: '250.000đ', status: 'Sắp chạy' },
  { id: 'C02', route: 'Sài Gòn - Nha Trang', bus: '51B-678.90', date: '25/12/2024', time: '10:00', price: '200.000đ', status: 'Đang chạy' },
  { id: 'C03', route: 'Đà Lạt - Sài Gòn', bus: '49B-000.11', date: '24/12/2024', time: '22:00', price: '250.000đ', status: 'Đã hoàn thành' },
];

const QuanLyChuyen = () => {
  return (
    <div className="admin-page fade-in">
      <div className="page-header">
        <h2>Quản Lý Lịch Chạy / Chuyến Xe</h2>
        <button className="btn-add">+ Xếp Chuyến Mới</button>
      </div>

      <div className="table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Mã Chuyến</th>
              <th>Tuyến Đường</th>
              <th>Chỉ định Xe</th>
              <th>Ngày & Giờ</th>
              <th>Giá vé</th>
              <th>Trạng thái</th>
              <th>Thao Tác</th>
            </tr>
          </thead>
          <tbody>
            {mockTrips.map((trip) => (
              <tr key={trip.id}>
                <td><strong>{trip.id}</strong></td>
                <td>{trip.route}</td>
                <td><span style={{color: '#3B82F6', fontWeight: 600}}>{trip.bus}</span></td>
                <td><strong>{trip.date}</strong><br/>{trip.time}</td>
                <td style={{ color: '#E53935', fontWeight: 'bold' }}>{trip.price}</td>
                <td>
                  <span className={`status-badge ${trip.status === 'Đã hoàn thành' ? 'status-inactive' : 'status-active'}`}>
                    {trip.status}
                  </span>
                </td>
                <td>
                  <div className="action-btns">
                    <button className="btn-edit">Sửa</button>
                    <button className="btn-delete">Hủy</button>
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

export default QuanLyChuyen;
