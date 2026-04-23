import React, { useState } from 'react';
import '../AdminShared.css';
import './QuanLyNhanVien.css';
import { FaPlus, FaEdit, FaUserTimes, FaEye } from 'react-icons/fa';

const initialEmployees = [
  { id: 'NV001', name: 'Lê Minh Quân', phone: '0987654321', startDate: '2023-01-10', status: 'Đang làm việc' },
  { id: 'NV002', name: 'Phạm Thị Thảo', phone: '0978563412', startDate: '2023-05-15', status: 'Đang làm việc' },
  { id: 'NV003', name: 'Ngô Tấn Tài', phone: '0967452301', startDate: '2023-08-20', status: 'Đang làm việc' },
  { id: 'NV004', name: 'Trần Khoa Nam', phone: '0956341290', startDate: '2024-01-05', status: 'Đang làm việc' },
  { id: 'NV005', name: 'Vũ Bích Ngọc', phone: '0945230189', startDate: '2022-11-01', status: 'Đã nghỉ việc' },
];

const QuanLyNhanVien = () => {
  const [employees, setEmployees] = useState(initialEmployees);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('Tất cả');

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState(''); // 'add', 'edit', 'view'
  const [selectedEmployee, setSelectedEmployee] = useState(null);

  const [formData, setFormData] = useState({ id: '', name: '', phone: '', startDate: '', grantAccount: false });

  const getStatusClass = (status) => {
    return status === 'Đang làm việc' ? 'status-working' : 'status-left';
  };

  const handleAction = (employee, action) => {
    if (action === 'edit') {
      setFormData({ id: employee.id, name: employee.name, phone: employee.phone, startDate: employee.startDate, grantAccount: true });
      setModalType('edit');
      setIsModalOpen(true);
    } else if (action === 'fire') {
      if (window.confirm(`Bạn có chắc chắn muốn cho nhân viên ${employee.name} nghỉ việc? (Hành động này sẽ khóa quyền truy cập hệ thống của họ)`)) {
        setEmployees(employees.map(e => e.id === employee.id ? { ...e, status: 'Đã nghỉ việc' } : e));
      }
    } else if (action === 'view') {
      setSelectedEmployee(employee);
      setModalType('view');
      setIsModalOpen(true);
    }
  };

  const openAddModal = () => {
    setFormData({ id: '', name: '', phone: '', startDate: '', grantAccount: true });
    setModalType('add');
    setIsModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (modalType === 'add') {
      const newId = `NV00${employees.length + 1}`;
      setEmployees([{ id: newId, name: formData.name, phone: formData.phone, startDate: formData.startDate, status: 'Đang làm việc' }, ...employees]);
    } else {
      setEmployees(employees.map(emp => emp.id === formData.id ? { ...emp, name: formData.name, phone: formData.phone, startDate: formData.startDate } : emp));
    }
    setIsModalOpen(false);
  };

  const filteredEmployees = employees.filter(e => {
    const matchSearch = e.name.toLowerCase().includes(searchTerm.toLowerCase()) || e.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchStatus = statusFilter === 'Tất cả' || e.status === statusFilter;
    return matchSearch && matchStatus;
  });

  // Pagination logic
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 3;
  const totalPages = Math.max(1, Math.ceil(filteredEmployees.length / itemsPerPage));
  const safeCurrentPage = Math.min(currentPage, totalPages);
  const indexOfLastItem = safeCurrentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentEmployees = filteredEmployees.slice(indexOfFirstItem, indexOfLastItem);

  const handlePageChange = (page) => setCurrentPage(page);

  return (
    <div className="admin-page fade-in">
      <div className="page-header" style={{ borderBottom: 'none', paddingBottom: '0', marginBottom: '15px' }}>
        <h2 style={{ color: '#1565C0' }}>Quản lý Nhân Viên</h2>
      </div>

      <div className="quan-ly-nhan-vien-container">
        <div className="qlnv-header-actions">
          <div className="qlnv-filters">
            <input 
              type="text" 
              className="qlnv-filter-input" 
              placeholder="Tìm kiếm theo mã nhân viên hoặc họ tên..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <select 
              className="qlnv-filter-select"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="Tất cả">Tất cả trạng thái</option>
              <option value="Đang làm việc">Đang làm việc</option>
              <option value="Đã nghỉ việc">Đã nghỉ việc</option>
            </select>
          </div>
          <div>
            <button className="btn-primary" onClick={openAddModal}>
              <FaPlus /> Thêm Nhân Viên Mới
            </button>
          </div>
        </div>

        <div className="table-container">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Mã Nhân Viên</th>
                <th>Họ Tên</th>
                <th>Số Điện Thoại</th>
                <th>Ngày Vào Làm</th>
                <th>Trạng Thái</th>
                <th>Thao Tác</th>
              </tr>
            </thead>
            <tbody>
              {currentEmployees.length > 0 ? currentEmployees.map((employee) => (
                <tr key={employee.id}>
                  <td><strong>{employee.id}</strong></td>
                  <td style={{ color: '#1565C0', fontWeight: 'bold' }}>{employee.name}</td>
                  <td>{employee.phone}</td>
                  <td>{employee.startDate}</td>
                  <td><span className={`status-badge ${getStatusClass(employee.status)}`}>{employee.status}</span></td>
                  <td>
                    {employee.status === 'Đang làm việc' ? (
                      <>
                        <button className="btn-action btn-edit" onClick={() => handleAction(employee, 'edit')} title="Chỉnh sửa"><FaEdit /> Sửa</button>
                        <button className="btn-action btn-fire" onClick={() => handleAction(employee, 'fire')} title="Cho nghỉ việc"><FaUserTimes /> Cho nghỉ</button>
                      </>
                    ) : (
                      <button className="btn-action btn-view" onClick={() => handleAction(employee, 'view')} title="Xem chi tiết"><FaEye /> Chi tiết</button>
                    )}
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan="6" style={{ textAlign: 'center', padding: '20px' }}>Không tìm thấy nhân viên nào phù hợp.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="admin-pagination">
            <button 
              className="page-btn" 
              onClick={() => handlePageChange(safeCurrentPage - 1)} 
              disabled={safeCurrentPage === 1}
            >
              Trước
            </button>
            {[...Array(totalPages)].map((_, index) => (
              <button 
                key={index + 1} 
                className={`page-btn ${safeCurrentPage === index + 1 ? 'active' : ''}`}
                onClick={() => handlePageChange(index + 1)}
              >
                {index + 1}
              </button>
            ))}
            <button 
              className="page-btn" 
              onClick={() => handlePageChange(safeCurrentPage + 1)} 
              disabled={safeCurrentPage === totalPages}
            >
              Sau
            </button>
          </div>
        )}
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()} style={{ maxWidth: '500px' }}>
            <div className="modal-header">
              <h3>
                {modalType === 'add' ? 'Thêm Nhân Viên' : 
                 modalType === 'edit' ? 'Chỉnh Sửa Thông Tin' : 'Chi Tiết Nhân Viên'}
              </h3>
              <button className="close-btn" onClick={() => setIsModalOpen(false)}>&times;</button>
            </div>
            
            <div className="modal-body">
              {modalType === 'view' && selectedEmployee ? (
                <div>
                  <p><strong>Mã Nhân Viên:</strong> {selectedEmployee.id}</p>
                  <p><strong>Họ Tên:</strong> {selectedEmployee.name}</p>
                  <p><strong>Số Điện Thoại:</strong> {selectedEmployee.phone}</p>
                  <p><strong>Ngày Vào Làm:</strong> {selectedEmployee.startDate}</p>
                  <p><strong>Trạng Thái:</strong> <span className={`status-badge ${getStatusClass(selectedEmployee.status)}`}>{selectedEmployee.status}</span></p>
                  <div style={{ marginTop: '15px', padding: '10px', backgroundColor: '#ffebee', borderLeft: '4px solid #f44336', color: '#c62828' }}>
                    Tài khoản của nhân viên này đã bị thu hồi quyền truy cập.
                  </div>
                </div>
              ) : (
                <form id="employee-form" onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label>Họ Tên</label>
                    <input type="text" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} placeholder="Nhập họ và tên" />
                  </div>
                  <div style={{ display: 'flex', gap: '15px' }}>
                    <div className="form-group" style={{ flex: 1 }}>
                      <label>Số Điện Thoại</label>
                      <input type="text" required value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} placeholder="Nhập số điện thoại" />
                    </div>
                    <div className="form-group" style={{ flex: 1 }}>
                      <label>Ngày Vào Làm</label>
                      <input type="date" required value={formData.startDate} onChange={e => setFormData({...formData, startDate: e.target.value})} />
                    </div>
                  </div>
                  
                  <div className="form-group" style={{ marginTop: '10px', padding: '15px', border: '1px dashed #ccc', borderRadius: '4px', backgroundColor: '#f9f9f9' }}>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '10px', margin: 0, cursor: 'pointer' }}>
                      <input type="checkbox" checked={formData.grantAccount} onChange={e => setFormData({...formData, grantAccount: e.target.checked})} style={{ width: 'auto' }} />
                      Cấp tài khoản đăng nhập cho nhân viên này
                    </label>
                    {formData.grantAccount && (
                      <p style={{ fontSize: '12px', color: '#666', marginTop: '10px', marginBottom: 0 }}>
                        <strong>Lưu ý:</strong> Tài khoản này sẽ có vai trò là <strong>Nhân Viên</strong> (được bán/quản lý vé, nhưng KHÔNG được quản lý Tuyến, Xe, Nhân Viên Khác hoặc Báo cáo Thống kê).
                      </p>
                    )}
                  </div>
                </form>
              )}
            </div>

            <div className="modal-footer">
              <button className="btn-cancel" onClick={() => setIsModalOpen(false)}>Đóng</button>
              {modalType !== 'view' && (
                <button type="submit" form="employee-form" className="btn-submit" style={{ backgroundColor: '#1565C0' }}>Lưu Thông Tin</button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default QuanLyNhanVien;
