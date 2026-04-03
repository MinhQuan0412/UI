import React from 'react';
import '../AdminShared.css';

const mockBuses = [
  { id: 'X01', plate: '51B-123.45', type: 'Limousine 34 giường', seats: 34, status: 'Hoạt động' },
  { id: 'X02', plate: '51B-678.90', type: 'Giường nằm 40 chỗ', seats: 40, status: 'Hoạt động' },
  { id: 'X03', plate: '29B-456.78', type: 'Phòng Cung Điện', seats: 22, status: 'Bảo trì' },
];

const QuanLyXe = () => {
  return (
    <div className="admin-page fade-in">
      <div className="page-header">
        <h2>Danh Sách Xe & Biển Số</h2>
        <button className="btn-add">+ Thêm Xe Mới</button>
      </div>

      <div className="table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Mã Xe</th>
              <th>Biển Số</th>
              <th>Loại Xe</th>
              <th>Số Chỗ</th>
              <th>Trạng Thái</th>
              <th>Thao Tác</th>
            </tr>
          </thead>
          <tbody>
            {mockBuses.map((bus) => (
              <tr key={bus.id}>
                <td><strong>{bus.id}</strong></td>
                <td>{bus.plate}</td>
                <td>{bus.type}</td>
                <td>{bus.seats}</td>
                <td>
                  <span className={`status-badge ${bus.status === 'Hoạt động' ? 'status-active' : 'status-warning'}`}>
                    {bus.status}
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

export default QuanLyXe;
