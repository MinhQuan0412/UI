import React from 'react';
import '../AdminShared.css';

const mockRoutes = [
  { id: 'T01', start: 'TP. Hồ Chí Minh', end: 'Đà Lạt', distance: '300 km', time: '8 giờ', price: '250.000đ', status: 'Hoạt động' },
  { id: 'T02', start: 'TP. Hồ Chí Minh', end: 'Nha Trang', distance: '400 km', time: '9 giờ', price: '200.000đ', status: 'Hoạt động' },
  { id: 'T03', start: 'Hà Nội', end: 'Sapa', distance: '320 km', time: '6 giờ', price: '300.000đ', status: 'Tạm ngưng' },
];

const QuanLyTuyen = () => {
  return (
    <div className="admin-page fade-in">
      <div className="page-header">
        <h2>Quản Lý Tuyến Đường Xe Chạy</h2>
        <button className="btn-add">+ Thêm Tuyến Mới</button>
      </div>

      <div className="table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Mã Tuyến</th>
              <th>Điểm Đi</th>
              <th>Điểm Đến</th>
              <th>Quãng Đường</th>
              <th>Thời Gian</th>
              <th>Giá Cơ Bản</th>
              <th>Trạng Thái</th>
              <th>Thao Tác</th>
            </tr>
          </thead>
          <tbody>
            {mockRoutes.map((route) => (
              <tr key={route.id}>
                <td><strong>{route.id}</strong></td>
                <td>{route.start}</td>
                <td>{route.end}</td>
                <td>{route.distance}</td>
                <td>{route.time}</td>
                <td style={{ color: '#E53935', fontWeight: 'bold' }}>{route.price}</td>
                <td>
                  <span className={`status-badge ${route.status === 'Hoạt động' ? 'status-active' : 'status-inactive'}`}>
                    {route.status}
                  </span>
                </td>
                <td>
                  <div className="action-btns">
                    <button className="btn-edit">Sửa</button>
                    <button className="btn-delete">Xóa</button>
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

export default QuanLyTuyen;
