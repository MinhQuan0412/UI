import React, { useState } from 'react';
import '../AdminShared.css';
import './QuanLyTuyen.css';
import { FaPlus, FaEdit, FaTrashAlt, FaSearch } from 'react-icons/fa';

const initialRoutes = [
  { id: 'T01', name: 'Sài Gòn - Đà Lạt', origin: 'TP. Hồ Chí Minh', destination: 'Đà Lạt', distance: '300 km', duration: '8 tiếng', price: '300.000đ', status: 'Đang hoạt động' },
  { id: 'T02', name: 'Đà Lạt - Sài Gòn', origin: 'Đà Lạt', destination: 'TP. Hồ Chí Minh', distance: '300 km', duration: '8 tiếng', price: '300.000đ', status: 'Đang hoạt động' },
  { id: 'T03', name: 'Sài Gòn - Nha Trang', origin: 'TP. Hồ Chí Minh', destination: 'Nha Trang', distance: '400 km', duration: '10 tiếng', price: '350.000đ', status: 'Đang hoạt động' },
  { id: 'T04', name: 'Nha Trang - Sài Gòn', origin: 'Nha Trang', destination: 'TP. Hồ Chí Minh', distance: '400 km', duration: '10 tiếng', price: '350.000đ', status: 'Đang hoạt động' },
  { id: 'T05', name: 'Đà Lạt - Nha Trang', origin: 'Đà Lạt', destination: 'Nha Trang', distance: '140 km', duration: '4 tiếng', price: '150.000đ', status: 'Tạm ngừng' }
];

const QuanLyTuyen = () => {
  const [routes, setRoutes] = useState(initialRoutes);
  const [searchTerm, setSearchTerm] = useState('');

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState(''); // 'add', 'edit'
  
  const [formData, setFormData] = useState({
    id: '',
    name: '',
    origin: '',
    destination: '',
    distance: '',
    duration: '',
    price: '',
    status: 'Đang hoạt động'
  });

  const openAddModal = () => {
    setFormData({
      id: '', name: '', origin: '', destination: '', distance: '', duration: '', price: '', status: 'Đang hoạt động'
    });
    setModalType('add');
    setIsModalOpen(true);
  };

  const openEditModal = (route) => {
    setFormData({ ...route });
    setModalType('edit');
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleDelete = (id) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa tuyến đường này không? Hành động này không thể hoàn tác.')) {
      setRoutes(routes.filter(r => r.id !== id));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (modalType === 'add') {
      const newId = formData.id || `T0${routes.length + 1}`;
      setRoutes([{ ...formData, id: newId }, ...routes]);
    } else {
      setRoutes(routes.map(r => r.id === formData.id ? formData : r));
    }
    setIsModalOpen(false);
  };

  const filteredRoutes = routes.filter(r => 
    r.id.toLowerCase().includes(searchTerm.toLowerCase()) || 
    r.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Pagination logic
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 3;
  const totalPages = Math.max(1, Math.ceil(filteredRoutes.length / itemsPerPage));
  const safeCurrentPage = Math.min(currentPage, totalPages);
  const indexOfLastItem = safeCurrentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentRoutes = filteredRoutes.slice(indexOfFirstItem, indexOfLastItem);

  const handlePageChange = (page) => setCurrentPage(page);

  return (
    <div className="admin-page fade-in">
      <div className="page-header" style={{ borderBottom: 'none', paddingBottom: '0', marginBottom: '15px' }}>
        <h2 style={{ color: '#1565C0' }}>Quản lý Tuyến</h2>
      </div>

      <div className="quan-ly-tuyen-container">
        {/* Header Actions */}
        <div className="qlt-header-actions">
          <div className="qlt-search">
            <input 
              type="text" 
              className="qlt-search-input" 
              placeholder="Tìm kiếm theo mã hoặc tên tuyến..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div>
            <button className="btn-primary" onClick={openAddModal}>
              <FaPlus /> Thêm Tuyến Mới
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="table-container">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Mã Tuyến</th>
                <th>Tên Tuyến</th>
                <th>Điểm Đi</th>
                <th>Điểm Đến</th>
                <th>Khoảng Cách</th>
                <th>Thời Gian Dự Kiến</th>
                <th>Giá Vé</th>
                <th>Trạng Thái</th>
                <th>Thao Tác</th>
              </tr>
            </thead>
            <tbody>
              {currentRoutes.length > 0 ? currentRoutes.map((route) => (
                <tr key={route.id}>
                  <td><strong>{route.id}</strong></td>
                  <td style={{ color: '#1565C0', fontWeight: 'bold' }}>{route.name}</td>
                  <td>{route.origin}</td>
                  <td>{route.destination}</td>
                  <td>{route.distance}</td>
                  <td>{route.duration}</td>
                  <td style={{ color: '#E53935', fontWeight: 'bold' }}>{route.price}</td>
                  <td>
                    <span className={`status-badge ${route.status === 'Đang hoạt động' ? 'status-active' : 'status-suspended'}`}>
                      {route.status}
                    </span>
                  </td>
                  <td>
                    <button className="btn-action btn-edit-route" onClick={() => openEditModal(route)}>
                      <FaEdit />
                    </button>
                    <button className="btn-action btn-delete-route" onClick={() => handleDelete(route.id)}>
                      <FaTrashAlt />
                    </button>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan="9" style={{ textAlign: 'center', padding: '20px' }}>Không tìm thấy tuyến nào phù hợp.</td>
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

      {/* Edit/Add Modal */}
      {isModalOpen && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-content" onClick={e => e.stopPropagation()} style={{ maxWidth: '600px' }}>
            <div className="modal-header">
              <h3>{modalType === 'add' ? 'Thêm Tuyến Mới' : 'Chỉnh Sửa Tuyến'}</h3>
              <button className="close-btn" onClick={handleCloseModal}>&times;</button>
            </div>
            
            <div className="modal-body">
              <form id="route-form" onSubmit={handleSubmit}>
                <div style={{ display: 'flex', gap: '15px' }}>
                  <div className="form-group" style={{ flex: 1 }}>
                    <label>Mã Tuyến</label>
                    <input 
                      type="text" 
                      required 
                      value={formData.id} 
                      onChange={e => setFormData({...formData, id: e.target.value})} 
                      placeholder="VD: T01"
                      disabled={modalType === 'edit'}
                    />
                  </div>
                  <div className="form-group" style={{ flex: 2 }}>
                    <label>Tên Tuyến</label>
                    <input 
                      type="text" 
                      required 
                      value={formData.name} 
                      onChange={e => setFormData({...formData, name: e.target.value})} 
                      placeholder="VD: Sài Gòn - Đà Lạt" 
                    />
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '15px' }}>
                  <div className="form-group" style={{ flex: 1 }}>
                    <label>Điểm Đi</label>
                    <input type="text" required value={formData.origin} onChange={e => setFormData({...formData, origin: e.target.value})} />
                  </div>
                  <div className="form-group" style={{ flex: 1 }}>
                    <label>Điểm Đến</label>
                    <input type="text" required value={formData.destination} onChange={e => setFormData({...formData, destination: e.target.value})} />
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '15px' }}>
                  <div className="form-group" style={{ flex: 1 }}>
                    <label>Khoảng Cách</label>
                    <input type="text" required value={formData.distance} onChange={e => setFormData({...formData, distance: e.target.value})} placeholder="VD: 300 km" />
                  </div>
                  <div className="form-group" style={{ flex: 1 }}>
                    <label>Thời Gian Dự Kiến</label>
                    <input type="text" required value={formData.duration} onChange={e => setFormData({...formData, duration: e.target.value})} placeholder="VD: 8 tiếng" />
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '15px' }}>
                   <div className="form-group" style={{ flex: 1 }}>
                    <label>Giá Vé</label>
                    <input type="text" required value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} placeholder="VD: 300.000đ" />
                  </div>
                  <div className="form-group" style={{ flex: 1 }}>
                    <label>Trạng Thái</label>
                    <select value={formData.status} onChange={e => setFormData({...formData, status: e.target.value})}>
                      <option value="Đang hoạt động">Đang hoạt động</option>
                      <option value="Tạm ngừng">Tạm ngừng</option>
                    </select>
                  </div>
                </div>
              </form>
            </div>

            <div className="modal-footer">
              <button className="btn-cancel" onClick={handleCloseModal}>Hủy</button>
              <button type="submit" form="route-form" className="btn-submit" style={{ backgroundColor: '#1565C0' }}>Lưu Tuyến</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default QuanLyTuyen;
