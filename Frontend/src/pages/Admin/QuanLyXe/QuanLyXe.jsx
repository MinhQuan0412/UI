import React, { useState } from 'react';
import '../AdminShared.css';
import './QuanLyXe.css';
import { FaPlus, FaEdit, FaTrashAlt, FaWrench } from 'react-icons/fa';

const initialBuses = [
  { id: 'X01', plate: '51B-123.45', type: 'Limousine', seats: 34, driver: 'Nguyễn Văn A', status: 'Đang hoạt động' },
  { id: 'X02', plate: '51B-234.56', type: 'Giường nằm', seats: 40, driver: 'Trần Văn B', status: 'Đang hoạt động' },
  { id: 'X03', plate: '51B-345.67', type: 'Ghế ngồi', seats: 28, driver: 'Lê Văn C', status: 'Đang hoạt động' },
  { id: 'X04', plate: '51B-456.78', type: 'Limousine', seats: 34, driver: 'Phạm Văn D', status: 'Đang bảo trì' },
  { id: 'X05', plate: '51B-567.89', type: 'Giường nằm', seats: 40, driver: 'Không có', status: 'Ngừng hoạt động' }
];

const QuanLyXe = () => {
  const [buses, setBuses] = useState(initialBuses);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('Tất cả');

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState(''); // 'add', 'edit'
  
  const [formData, setFormData] = useState({
    id: '', plate: '', type: 'Limousine', seats: '', driver: '', status: 'Đang hoạt động'
  });

  const getStatusClass = (status) => {
    if (status === 'Đang hoạt động') return 'status-active';
    if (status === 'Đang bảo trì') return 'status-maintenance';
    if (status === 'Ngừng hoạt động') return 'status-inactive';
    return '';
  };

  const handleAction = (bus, action) => {
    if (action === 'delete') {
      if (window.confirm('Bạn có chắc chắn muốn xóa xe này không?')) {
        setBuses(buses.filter(b => b.id !== bus.id));
      }
    } else if (action === 'edit') {
      setFormData({ ...bus });
      setModalType('edit');
      setIsModalOpen(true);
    } else if (action === 'update_status') {
      // Toggle back to active
      if (window.confirm('Xác nhận xe đã bảo trì xong và chuyển sang "Đang hoạt động"?')) {
        setBuses(buses.map(b => b.id === bus.id ? { ...b, status: 'Đang hoạt động' } : b));
      }
    }
  };

  const openAddModal = () => {
    setFormData({ id: '', plate: '', type: 'Limousine', seats: '', driver: '', status: 'Đang hoạt động' });
    setModalType('add');
    setIsModalOpen(true);
  };

  const handleCloseModal = () => setIsModalOpen(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (modalType === 'add') {
      const newId = formData.id || `X0${buses.length + 1}`;
      setBuses([{ ...formData, id: newId }, ...buses]);
    } else {
      setBuses(buses.map(b => b.id === formData.id ? formData : b));
    }
    setIsModalOpen(false);
  };

  const filteredBuses = buses.filter(b => {
    const matchSearch = b.id.toLowerCase().includes(searchTerm.toLowerCase()) || 
                        b.plate.toLowerCase().includes(searchTerm.toLowerCase());
    const matchStatus = statusFilter === 'Tất cả' || b.status === statusFilter;
    return matchSearch && matchStatus;
  });

  // Pagination logic
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 3;
  const totalPages = Math.max(1, Math.ceil(filteredBuses.length / itemsPerPage));
  const safeCurrentPage = Math.min(currentPage, totalPages);
  const indexOfLastItem = safeCurrentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentBuses = filteredBuses.slice(indexOfFirstItem, indexOfLastItem);

  const handlePageChange = (page) => setCurrentPage(page);

  return (
    <div className="admin-page fade-in">
      <div className="page-header" style={{ borderBottom: 'none', paddingBottom: '0', marginBottom: '15px' }}>
        <h2 style={{ color: '#1565C0' }}>Quản lý Xe</h2>
      </div>

      <div className="quan-ly-xe-container">
        {/* Filters and Actions */}
        <div className="qlx-header-actions">
          <div className="qlx-filters">
            <input 
              type="text" 
              className="qlx-filter-input" 
              placeholder="Tìm kiếm theo mã xe, biển số..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <select 
              className="qlx-filter-select"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="Tất cả">Tất cả trạng thái</option>
              <option value="Đang hoạt động">Đang hoạt động</option>
              <option value="Đang bảo trì">Đang bảo trì</option>
              <option value="Ngừng hoạt động">Ngừng hoạt động</option>
            </select>
          </div>
          <div>
            <button className="btn-primary" onClick={openAddModal}>
              <FaPlus /> Thêm Xe Mới
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="table-container">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Mã Xe</th>
                <th>Biển Số</th>
                <th>Loại Xe</th>
                <th>Số Ghế</th>
                <th>Tài Xế Phụ Trách</th>
                <th>Trạng Thái</th>
                <th>Thao Tác</th>
              </tr>
            </thead>
            <tbody>
              {currentBuses.length > 0 ? currentBuses.map((bus) => (
                <tr key={bus.id}>
                  <td><strong>{bus.id}</strong></td>
                  <td style={{ color: '#1565C0', fontWeight: 'bold' }}>{bus.plate}</td>
                  <td>{bus.type}</td>
                  <td>{bus.seats}</td>
                  <td>{bus.driver}</td>
                  <td>
                    <span className={`status-badge ${getStatusClass(bus.status)}`}>
                      {bus.status}
                    </span>
                  </td>
                  <td>
                    <button className="btn-action btn-edit" onClick={() => handleAction(bus, 'edit')} title="Chỉnh sửa">
                      <FaEdit />
                    </button>
                    {bus.status === 'Đang bảo trì' && (
                      <button className="btn-action btn-update" onClick={() => handleAction(bus, 'update_status')} title="Cập nhật tình trạng">
                        <FaWrench />
                      </button>
                    )}
                    <button className="btn-action btn-delete" onClick={() => handleAction(bus, 'delete')} title="Xóa">
                      <FaTrashAlt />
                    </button>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan="7" style={{ textAlign: 'center', padding: '20px' }}>Không tìm thấy xe nào phù hợp.</td>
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
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{modalType === 'add' ? 'Thêm Xe Mới' : 'Chỉnh Sửa Thông Tin Xe'}</h3>
              <button className="close-btn" onClick={handleCloseModal}>&times;</button>
            </div>
            
            <div className="modal-body">
              <form id="bus-form" onSubmit={handleSubmit}>
                <div style={{ display: 'flex', gap: '15px' }}>
                  <div className="form-group" style={{ flex: 1 }}>
                    <label>Mã Xe</label>
                    <input type="text" required value={formData.id} onChange={e => setFormData({...formData, id: e.target.value})} disabled={modalType === 'edit'} placeholder="VD: X01" />
                  </div>
                  <div className="form-group" style={{ flex: 2 }}>
                    <label>Biển Số</label>
                    <input type="text" required value={formData.plate} onChange={e => setFormData({...formData, plate: e.target.value})} placeholder="VD: 51B-123.45" />
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '15px' }}>
                  <div className="form-group" style={{ flex: 1 }}>
                    <label>Loại Xe</label>
                    <select value={formData.type} onChange={e => setFormData({...formData, type: e.target.value})}>
                      <option value="Limousine">Limousine</option>
                      <option value="Giường nằm">Giường nằm</option>
                      <option value="Ghế ngồi">Ghế ngồi</option>
                    </select>
                  </div>
                  <div className="form-group" style={{ flex: 1 }}>
                    <label>Số Ghế</label>
                    <input type="number" required value={formData.seats} onChange={e => setFormData({...formData, seats: e.target.value})} />
                  </div>
                </div>

                <div className="form-group">
                  <label>Tài Xế Phụ Trách</label>
                  <input type="text" required value={formData.driver} onChange={e => setFormData({...formData, driver: e.target.value})} placeholder="Nhập tên tài xế" />
                </div>

                <div className="form-group">
                  <label>Trạng Thái</label>
                  <select value={formData.status} onChange={e => setFormData({...formData, status: e.target.value})}>
                    <option value="Đang hoạt động">Đang hoạt động</option>
                    <option value="Đang bảo trì">Đang bảo trì</option>
                    <option value="Ngừng hoạt động">Ngừng hoạt động</option>
                  </select>
                </div>
              </form>
            </div>

            <div className="modal-footer">
              <button className="btn-cancel" onClick={handleCloseModal}>Hủy</button>
              <button type="submit" form="bus-form" className="btn-submit" style={{ backgroundColor: '#1565C0' }}>Lưu Thông Tin</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default QuanLyXe;
