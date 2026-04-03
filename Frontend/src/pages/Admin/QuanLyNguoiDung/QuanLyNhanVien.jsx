import React from 'react';
import '../AdminShared.css';

const mockStaff = [
  { id: 'NV01', name: 'Lê Văn C', phone: '0909090909', status: 'Đang làm việc' },
  { id: 'NV02', name: 'Phạm Thị D', phone: '0911223344', status: 'Đang làm việc' },
  { id: 'NV03', name: 'Hoàng Trọng E', phone: '0988776655', status: 'Đang làm việc' },
];

const QuanLyNhanVien = () => {
  return (
    <div className="admin-page fade-in">
      <div className="page-header">
        <h2>Quản Lý Nhân Sự Của Nhà Xe</h2>
        <button className="btn-add">+ Cấp tài khoản Nhân Viên</button>
      </div>

      <div className="table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Mã NV</th>
              <th>Họ và Tên</th>
              <th>Số điện thoại</th>
              <th>Trạng thái</th>
              <th>Thao Tác</th>
            </tr>
          </thead>
          <tbody>
            {mockStaff.map((staff) => (
              <tr key={staff.id}>
                <td><strong>{staff.id}</strong></td>
                <td>{staff.name}</td>
                <td>{staff.phone}</td>
                <td>
                  <span className="status-badge status-active">{staff.status}</span>
                </td>
                <td>
                  <div className="action-btns">
                    <button className="btn-edit">Sửa</button>
                    <button className="btn-delete">Nghỉ việc</button>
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

export default QuanLyNhanVien;
