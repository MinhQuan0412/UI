import React from 'react';
import '../AdminShared.css';

const mockCustomers = [
  { id: 'KH01', name: 'Gia Linh', phone: '0912345678', email: 'vana@gmail.com', points: 120 },
  { id: 'KH02', name: 'Trần Thị B', phone: '0987654321', email: 'thib@gmail.com', points: 500 },
];

const QuanLyKhachHang = () => {
  return (
    <div className="admin-page fade-in">
      <div className="page-header">
        <h2>Quản Lý Hồ Sơ Khách Hàng</h2>
        {/* Không có nút thêm khách hàng ở đây vì KH tự đăng ký */}
      </div>

      <div className="table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Mã KH</th>
              <th>Họ và Tên</th>
              <th>Số điện thoại</th>
              <th>Email</th>
              <th>Điểm tích lũy</th>
              <th>Thao Tác</th>
            </tr>
          </thead>
          <tbody>
            {mockCustomers.map((user) => (
              <tr key={user.id}>
                <td><strong>{user.id}</strong></td>
                <td>{user.name}</td>
                <td>{user.phone}</td>
                <td>{user.email}</td>
                <td><strong style={{ color: '#10B981' }}>{user.points} pt</strong></td>
                <td>
                  <div className="action-btns">
                    <button className="btn-edit">Chặn</button>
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

export default QuanLyKhachHang;
