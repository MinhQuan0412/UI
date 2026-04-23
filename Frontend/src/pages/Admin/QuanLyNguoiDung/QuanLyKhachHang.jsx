import React, { useState } from 'react';
import '../AdminShared.css';
import './QuanLyKhachHang.css';
import { FaPlus, FaHistory, FaEdit, FaLock, FaUnlock } from 'react-icons/fa';

const initialCustomers = [
  { id: 'KH001', name: 'Nguyễn Văn A', phone: '0901234567', createdAt: '15/01/2024', booked: 5, status: 'Đang hoạt động' },
  { id: 'KH002', name: 'Trần Thị B', phone: '0912345678', createdAt: '20/02/2024', booked: 2, status: 'Đang hoạt động' },
  { id: 'KH003', name: 'Lê Hoàng C', phone: '0923456789', createdAt: '05/03/2024', booked: 8, status: 'Đang hoạt động' },
  { id: 'KH004', name: 'Phạm Văn D', phone: '0934567890', createdAt: '10/05/2024', booked: 0, status: 'Đang hoạt động' },
  { id: 'KH005', name: 'Ngô Thị E', phone: '0945678901', createdAt: '12/06/2024', booked: 1, status: 'Đã khóa' },
];

const QuanLyKhachHang = () => {
  const [customers, setCustomers] = useState(initialCustomers);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('Tất cả');

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState(''); // 'add', 'edit', 'history'
  const [selectedCustomer, setSelectedCustomer] = useState(null);

  const [formData, setFormData] = useState({ id: '', name: '', phone: '' });

  const getStatusClass = (status) => {
    return status === 'Đang hoạt động' ? 'status-active' : 'status-locked';
  };

  const handleAction = (customer, action) => {
    if (action === 'history') {
      setSelectedCustomer(customer);
      setModalType('history');
      setIsModalOpen(true);
    } else if (action === 'edit') {
      setFormData({ id: customer.id, name: customer.name, phone: customer.phone });
      setModalType('edit');
      setIsModalOpen(true);
    } else if (action === 'lock') {
      if (window.confirm(`Bạn có chắc chắn muốn khóa tài khoản của khách hàng ${customer.name}?`)) {
        setCustomers(customers.map(c => c.id === customer.id ? { ...c, status: 'Đã khóa' } : c));
      }
    } else if (action === 'unlock') {
      if (window.confirm(`Bạn có muốn mở khóa cho khách hàng ${customer.name}?`)) {
        setCustomers(customers.map(c => c.id === customer.id ? { ...c, status: 'Đang hoạt động' } : c));
      }
    }
  };

  const openAddModal = () => {
    setFormData({ id: '', name: '', phone: '' });
    setModalType('add');
    setIsModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (modalType === 'add') {
      const newId = `KH00${customers.length + 1}`;
      const today = new Date().toLocaleDateString('vi-VN');
      setCustomers([{ id: newId, name: formData.name, phone: formData.phone, createdAt: today, booked: 0, status: 'Đang hoạt động' }, ...customers]);
    } else {
      setCustomers(customers.map(c => c.id === formData.id ? { ...c, name: formData.name, phone: formData.phone } : c));
    }
    setIsModalOpen(false);
  };

  const filteredCustomers = customers.filter(c => {
    const matchSearch = c.name.toLowerCase().includes(searchTerm.toLowerCase()) || c.phone.includes(searchTerm);
    const matchStatus = statusFilter === 'Tất cả' || c.status === statusFilter;
    return matchSearch && matchStatus;
  });

  // Pagination logic
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 3;
  const totalPages = Math.max(1, Math.ceil(filteredCustomers.length / itemsPerPage));
  const safeCurrentPage = Math.min(currentPage, totalPages);
  const indexOfLastItem = safeCurrentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentCustomers = filteredCustomers.slice(indexOfFirstItem, indexOfLastItem);

  const handlePageChange = (page) => setCurrentPage(page);

  return (
    <div className="admin-page fade-in">
      <div className="page-header" style={{ borderBottom: 'none', paddingBottom: '0', marginBottom: '15px' }}>
        <h2 style={{ color: '#1565C0' }}>Quản lý Khách Hàng</h2>
      </div>

      <div className="quan-ly-khach-hang-container">
        <div className="qlkh-header-actions">
          <div className="qlkh-filters">
            <input 
              type="text" 
              className="qlkh-filter-input" 
              placeholder="Tìm kiếm theo tên hoặc số điện thoại..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <select 
              className="qlkh-filter-select"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="Tất cả">Tất cả trạng thái</option>
              <option value="Đang hoạt động">Đang hoạt động</option>
              <option value="Đã khóa">Đã khóa</option>
            </select>
          </div>
          <div>
            <button className="btn-primary" onClick={openAddModal}>
              <FaPlus /> Thêm Khách Hàng Mới
            </button>
          </div>
        </div>

        <div className="table-container">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Mã Khách Hàng</th>
                <th>Họ Tên</th>
                <th>Số Điện Thoại</th>
                <th>Ngày Tạo Tài Khoản</th>
                <th>Số Vé Đã Đặt</th>
                <th>Trạng Thái</th>
                <th>Thao Tác</th>
              </tr>
            </thead>
            <tbody>
              {currentCustomers.length > 0 ? currentCustomers.map((customer) => (
                <tr key={customer.id}>
                  <td><strong>{customer.id}</strong></td>
                  <td style={{ color: '#1565C0', fontWeight: 'bold' }}>{customer.name}</td>
                  <td>{customer.phone}</td>
                  <td>{customer.createdAt}</td>
                  <td><span style={{ backgroundColor: '#e3f2fd', padding: '2px 8px', borderRadius: '12px', fontWeight: 'bold', color: '#1565C0' }}>{customer.booked} vé</span></td>
                  <td><span className={`status-badge ${getStatusClass(customer.status)}`}>{customer.status}</span></td>
                  <td>
                    <button className="btn-action btn-history" onClick={() => handleAction(customer, 'history')} title="Lịch sử đặt vé"><FaHistory /></button>
                    <button className="btn-action btn-edit" onClick={() => handleAction(customer, 'edit')} title="Chỉnh sửa"><FaEdit /></button>
                    {customer.status === 'Đang hoạt động' ? (
                      <button className="btn-action btn-lock" onClick={() => handleAction(customer, 'lock')} title="Khóa tài khoản"><FaLock /></button>
                    ) : (
                      <button className="btn-action btn-unlock" onClick={() => handleAction(customer, 'unlock')} title="Mở khóa tài khoản"><FaUnlock /></button>
                    )}
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan="7" style={{ textAlign: 'center', padding: '20px' }}>Không tìm thấy khách hàng nào.</td>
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
          <div className="modal-content" onClick={e => e.stopPropagation()} style={{ maxWidth: modalType === 'history' ? '600px' : '450px' }}>
            <div className="modal-header">
              <h3>
                {modalType === 'add' ? 'Thêm Khách Hàng' : 
                 modalType === 'edit' ? 'Chỉnh Sửa Thông Tin' : 'Lịch Sử Đặt Vé'}
              </h3>
              <button className="close-btn" onClick={() => setIsModalOpen(false)}>&times;</button>
            </div>
            
            <div className="modal-body">
              {modalType === 'history' && selectedCustomer ? (
                <div>
                  <p><strong>Khách hàng:</strong> {selectedCustomer.name} ({selectedCustomer.phone})</p>
                  <p><strong>Tổng số vé đã đặt:</strong> {selectedCustomer.booked}</p>
                  
                  <div className="ticket-history-list">
                    {selectedCustomer.booked > 0 ? (
                      <>
                        <div className="ticket-history-item">
                          <strong>Mã vé: VE8932</strong> - Chuyến Sài Gòn - Đà Lạt (20/12/2024) - Ghế A2 - <span style={{ color: '#2e7d32' }}>Đã thanh toán</span>
                        </div>
                        {selectedCustomer.booked > 1 && (
                          <div className="ticket-history-item">
                            <strong>Mã vé: VE8501</strong> - Chuyến Đà Lạt - Sài Gòn (15/11/2024) - Ghế B5 - <span style={{ color: '#2e7d32' }}>Đã thanh toán</span>
                          </div>
                        )}
                      </>
                    ) : (
                      <p style={{ color: '#888', textAlign: 'center' }}>Khách hàng chưa đặt vé nào.</p>
                    )}
                  </div>
                </div>
              ) : (
                <form id="customer-form" onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label>Họ Tên</label>
                    <input type="text" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} placeholder="Nhập họ và tên" />
                  </div>
                  <div className="form-group">
                    <label>Số Điện Thoại</label>
                    <input type="text" required value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} placeholder="Nhập số điện thoại" />
                  </div>
                </form>
              )}
            </div>

            <div className="modal-footer">
              <button className="btn-cancel" onClick={() => setIsModalOpen(false)}>Đóng</button>
              {modalType !== 'history' && (
                <button type="submit" form="customer-form" className="btn-submit" style={{ backgroundColor: '#1565C0' }}>Lưu Thông Tin</button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default QuanLyKhachHang;
