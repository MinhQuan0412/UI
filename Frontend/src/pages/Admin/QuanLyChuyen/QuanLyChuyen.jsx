import React, { useState } from 'react';
import '../AdminShared.css';
import './QuanLyChuyen.css';
import { FaPlus, FaCheck, FaTimes, FaEye, FaPlay } from 'react-icons/fa';

const initialTrips = [
  { id: 'C01', route: 'Sài Gòn - Đà Lạt', bus: '51B-123.45', startTime: '2024-12-01 08:00', endTime: '2024-12-01 16:00', totalSeats: 34, bookedSeats: 12, status: 'Chờ khởi hành' },
  { id: 'C02', route: 'Đà Lạt - Sài Gòn', bus: '51B-234.56', startTime: '2024-12-02 09:00', endTime: '2024-12-02 17:00', totalSeats: 40, bookedSeats: 5, status: 'Chờ khởi hành' },
  { id: 'C03', route: 'Sài Gòn - Nha Trang', bus: '51B-345.67', startTime: '2024-11-20 07:00', endTime: '2024-11-20 17:00', totalSeats: 28, bookedSeats: 28, status: 'Đang chạy' },
  { id: 'C04', route: 'Nha Trang - Sài Gòn', bus: '51B-456.78', startTime: '2024-10-15 08:00', endTime: '2024-10-15 18:00', totalSeats: 34, bookedSeats: 30, status: 'Đã hoàn thành' },
  { id: 'C05', route: 'Đà Lạt - Nha Trang', bus: '51B-567.89', startTime: '2024-09-01 07:00', endTime: '2024-09-01 11:00', totalSeats: 40, bookedSeats: 0, status: 'Đã hủy' }
];

const QuanLyChuyen = () => {
  const [trips, setTrips] = useState(initialTrips);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('Tất cả');
  const [dateFilter, setDateFilter] = useState('');

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState(''); // 'add', 'edit', 'view'
  const [selectedTrip, setSelectedTrip] = useState(null);

  const [formData, setFormData] = useState({
    id: '', route: '', bus: '', startTime: '', endTime: ''
  });

  const getStatusClass = (status) => {
    if (status === 'Chờ khởi hành') return 'status-pending';
    if (status === 'Đang chạy') return 'status-running';
    if (status === 'Đã hoàn thành') return 'status-completed';
    if (status === 'Đã hủy') return 'status-cancelled';
    return '';
  };

  const handleAction = (trip, action) => {
    if (action === 'start') {
      setTrips(trips.map(t => t.id === trip.id ? { ...t, status: 'Đang chạy' } : t));
    } else if (action === 'complete') {
      setTrips(trips.map(t => t.id === trip.id ? { ...t, status: 'Đã hoàn thành' } : t));
    } else if (action === 'cancel') {
      if (window.confirm('Bạn có chắc chắn muốn hủy chuyến này không?')) {
        setTrips(trips.map(t => t.id === trip.id ? { ...t, status: 'Đã hủy' } : t));
      }
    } else if (action === 'edit') {
      setFormData({ 
        id: trip.id, route: trip.route, bus: trip.bus, startTime: trip.startTime.replace(' ', 'T'), endTime: trip.endTime.replace(' ', 'T')
      });
      setModalType('edit');
      setIsModalOpen(true);
    } else if (action === 'view') {
      setSelectedTrip(trip);
      setModalType('view');
      setIsModalOpen(true);
    }
  };

  const openAddModal = () => {
    setFormData({ id: '', route: 'Sài Gòn - Đà Lạt', bus: '51B-123.45', startTime: '', endTime: '' });
    setModalType('add');
    setIsModalOpen(true);
  };

  const handleCloseModal = () => setIsModalOpen(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (modalType === 'add') {
      const newId = formData.id || `C0${trips.length + 1}`;
      const newTrip = {
        id: newId,
        route: formData.route,
        bus: formData.bus,
        startTime: formData.startTime.replace('T', ' '),
        endTime: formData.endTime.replace('T', ' '),
        totalSeats: 34,
        bookedSeats: 0,
        status: 'Chờ khởi hành'
      };
      setTrips([newTrip, ...trips]);
    } else {
      setTrips(trips.map(t => t.id === formData.id ? { 
        ...t, route: formData.route, bus: formData.bus, startTime: formData.startTime.replace('T', ' '), endTime: formData.endTime.replace('T', ' ')
      } : t));
    }
    setIsModalOpen(false);
  };

  const filteredTrips = trips.filter(t => {
    const matchSearch = t.id.toLowerCase().includes(searchTerm.toLowerCase()) || 
                        t.route.toLowerCase().includes(searchTerm.toLowerCase());
    const matchStatus = statusFilter === 'Tất cả' || t.status === statusFilter;
    const matchDate = dateFilter === '' || t.startTime.includes(dateFilter);
    return matchSearch && matchStatus && matchDate;
  });

  // Pagination logic
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 3;
  const totalPages = Math.max(1, Math.ceil(filteredTrips.length / itemsPerPage));
  const safeCurrentPage = Math.min(currentPage, totalPages);
  const indexOfLastItem = safeCurrentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentTrips = filteredTrips.slice(indexOfFirstItem, indexOfLastItem);

  const handlePageChange = (page) => setCurrentPage(page);

  return (
    <div className="admin-page fade-in">
      <div className="page-header" style={{ borderBottom: 'none', paddingBottom: '0', marginBottom: '15px' }}>
        <h2 style={{ color: '#1565C0' }}>Quản lý Chuyến Xe</h2>
      </div>

      <div className="quan-ly-chuyen-container">
        {/* Filters and Actions */}
        <div className="qlc-header-actions">
          <div className="qlc-filters">
            <input 
              type="text" 
              className="qlc-filter-input" 
              placeholder="Tìm mã chuyến, tên tuyến..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <select 
              className="qlc-filter-select"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="Tất cả">Tất cả trạng thái</option>
              <option value="Chờ khởi hành">Chờ khởi hành</option>
              <option value="Đang chạy">Đang chạy</option>
              <option value="Đã hoàn thành">Đã hoàn thành</option>
              <option value="Đã hủy">Đã hủy</option>
            </select>
            <input 
              type="date" 
              className="qlc-filter-date"
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
            />
          </div>
          <div>
            <button className="btn-primary" onClick={openAddModal}>
              <FaPlus /> Thêm Chuyến Mới
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="table-container">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Mã Chuyến</th>
                <th>Tuyến</th>
                <th>Xe</th>
                <th>Giờ Khởi Hành</th>
                <th>Giờ Dự Kiến Đến</th>
                <th>Số Ghế Tổng</th>
                <th>Số Ghế Đã Đặt</th>
                <th>Trạng Thái</th>
                <th>Thao Tác</th>
              </tr>
            </thead>
            <tbody>
              {currentTrips.length > 0 ? currentTrips.map((trip) => (
                <tr key={trip.id}>
                  <td><strong>{trip.id}</strong></td>
                  <td style={{ color: '#1565C0', fontWeight: 'bold' }}>{trip.route}</td>
                  <td>{trip.bus}</td>
                  <td>{trip.startTime}</td>
                  <td>{trip.endTime}</td>
                  <td>{trip.totalSeats}</td>
                  <td>{trip.bookedSeats}</td>
                  <td>
                    <span className={`status-badge ${getStatusClass(trip.status)}`}>
                      {trip.status}
                    </span>
                  </td>
                  <td>
                    {trip.status === 'Chờ khởi hành' && (
                      <>
                        <button className="btn-action btn-edit" onClick={() => handleAction(trip, 'edit')} title="Chỉnh sửa">Chỉnh sửa</button>
                        <button className="btn-action btn-start" onClick={() => handleAction(trip, 'start')} title="Bắt đầu chuyến"><FaPlay /> Bắt đầu</button>
                        <button className="btn-action btn-cancel-trip" onClick={() => handleAction(trip, 'cancel')} title="Hủy chuyến"><FaTimes /> Hủy</button>
                      </>
                    )}
                    {trip.status === 'Đang chạy' && (
                      <button className="btn-action btn-complete" onClick={() => handleAction(trip, 'complete')} title="Hoàn thành chuyến"><FaCheck /> Hoàn thành</button>
                    )}
                    {(trip.status === 'Đã hoàn thành' || trip.status === 'Đã hủy') && (
                      <button className="btn-action btn-view" onClick={() => handleAction(trip, 'view')} title="Xem chi tiết"><FaEye /> Xem chi tiết</button>
                    )}
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan="9" style={{ textAlign: 'center', padding: '20px' }}>Không tìm thấy chuyến nào phù hợp.</td>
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
          <div className="modal-content" onClick={e => e.stopPropagation()} style={{ maxWidth: modalType === 'view' ? '600px' : '500px' }}>
            <div className="modal-header">
              <h3>
                {modalType === 'add' ? 'Thêm Chuyến Mới' : 
                 modalType === 'edit' ? 'Chỉnh Sửa Chuyến' : 'Chi Tiết Chuyến'}
              </h3>
              <button className="close-btn" onClick={handleCloseModal}>&times;</button>
            </div>
            
            <div className="modal-body">
              {modalType === 'view' && selectedTrip ? (
                <div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                    <p><strong>Mã Chuyến:</strong> {selectedTrip.id}</p>
                    <p><strong>Tuyến:</strong> {selectedTrip.route}</p>
                    <p><strong>Xe:</strong> {selectedTrip.bus}</p>
                    <p><strong>Khởi Hành:</strong> {selectedTrip.startTime}</p>
                    <p><strong>Dự Kiến Đến:</strong> {selectedTrip.endTime}</p>
                    <p><strong>Số Ghế Tổng:</strong> {selectedTrip.totalSeats}</p>
                    <p><strong>Số Ghế Đã Đặt:</strong> {selectedTrip.bookedSeats}</p>
                    <p><strong>Trạng Thái:</strong> <span className={`status-badge ${getStatusClass(selectedTrip.status)}`}>{selectedTrip.status}</span></p>
                  </div>
                  
                  <div className="trip-details-list">
                    <h4>Danh sách vé đã đặt (Demo)</h4>
                    {selectedTrip.bookedSeats > 0 ? (
                      <ul>
                        <li>Vé VE8932 - Ghế A2 - Đã thanh toán</li>
                        <li>Vé VE8933 - Ghế B1 - Chưa thanh toán</li>
                      </ul>
                    ) : (
                      <p style={{ color: '#888' }}>Chưa có vé nào được đặt cho chuyến này.</p>
                    )}
                  </div>
                </div>
              ) : (
                <form id="trip-form" onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label>Mã Chuyến</label>
                    <input type="text" required value={formData.id} onChange={e => setFormData({...formData, id: e.target.value})} disabled={modalType === 'edit'} placeholder="VD: C01" />
                  </div>
                  <div className="form-group">
                    <label>Chọn Tuyến</label>
                    <select value={formData.route} onChange={e => setFormData({...formData, route: e.target.value})}>
                      <option value="Sài Gòn - Đà Lạt">Sài Gòn - Đà Lạt</option>
                      <option value="Đà Lạt - Sài Gòn">Đà Lạt - Sài Gòn</option>
                      <option value="Sài Gòn - Nha Trang">Sài Gòn - Nha Trang</option>
                      <option value="Nha Trang - Sài Gòn">Nha Trang - Sài Gòn</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Chọn Xe</label>
                    <select value={formData.bus} onChange={e => setFormData({...formData, bus: e.target.value})}>
                      <option value="51B-123.45">51B-123.45 (Limousine 34 chỗ)</option>
                      <option value="51B-234.56">51B-234.56 (Giường nằm 40 chỗ)</option>
                      <option value="51B-345.67">51B-345.67 (Ghế ngồi 28 chỗ)</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Giờ Khởi Hành</label>
                    <input type="datetime-local" required value={formData.startTime} onChange={e => setFormData({...formData, startTime: e.target.value})} />
                  </div>
                   <div className="form-group">
                    <label>Giờ Dự Kiến Đến</label>
                    <input type="datetime-local" required value={formData.endTime} onChange={e => setFormData({...formData, endTime: e.target.value})} />
                  </div>
                </form>
              )}
            </div>

            <div className="modal-footer">
              <button className="btn-cancel" onClick={handleCloseModal}>Đóng</button>
              {modalType !== 'view' && (
                <button type="submit" form="trip-form" className="btn-submit" style={{ backgroundColor: '#1565C0' }}>Lưu Chuyến</button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default QuanLyChuyen;
