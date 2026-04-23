import React, { useState } from 'react';
import '../AdminShared.css';
import './QuanLyVe.css';
import { FaFileExcel, FaTicketAlt, FaSearch, FaCheck, FaTimes, FaPrint, FaEye } from 'react-icons/fa';

const initialTickets = [
  { id: 'VE8932', customer: 'Nguyễn Văn A', tripId: 'C01', seat: 'A2', dateOrder: '2024-12-20', total: '250.000đ', status: 'Đã thanh toán' },
  { id: 'VE8933', customer: 'Trần Thị B', tripId: 'C01', seat: 'B1', dateOrder: '2024-12-21', total: '250.000đ', status: 'Đã thanh toán' },
  { id: 'VE8934', customer: 'Lê Hoàng C', tripId: 'C02', seat: 'A5, A6', dateOrder: '2024-12-22', total: '400.000đ', status: 'Chưa thanh toán' },
  { id: 'VE8935', customer: 'Phạm Văn D', tripId: 'C03', seat: 'B3', dateOrder: '2024-12-23', total: '300.000đ', status: 'Chưa thanh toán' },
  { id: 'VE8936', customer: 'Ngô Thị E', tripId: 'C04', seat: 'A1', dateOrder: '2024-12-24', total: '200.000đ', status: 'Đã hủy' }
];

const QuanLyVe = () => {
  const [tickets, setTickets] = useState(initialTickets);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('Tất cả');
  const [dateFilter, setDateFilter] = useState('');

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState(''); // 'create', 'print', 'view'
  const [selectedTicket, setSelectedTicket] = useState(null);

  // Form state for creating ticket
  const [createForm, setCreateForm] = useState({
    customer: '',
    tripId: 'C01',
    seat: '',
    total: ''
  });

  const handleAction = (ticket, actionType) => {
    if (actionType === 'confirm_payment') {
      const updatedTickets = tickets.map(t => t.id === ticket.id ? { ...t, status: 'Đã thanh toán' } : t);
      setTickets(updatedTickets);
    } else if (actionType === 'cancel') {
      if (window.confirm('Bạn có chắc chắn muốn hủy vé này không?')) {
        const updatedTickets = tickets.map(t => t.id === ticket.id ? { ...t, status: 'Đã hủy' } : t);
        setTickets(updatedTickets);
      }
    } else if (actionType === 'print' || actionType === 'view') {
      setSelectedTicket(ticket);
      setModalType(actionType);
      setIsModalOpen(true);
    }
  };

  const openCreateModal = () => {
    setCreateForm({ customer: '', tripId: 'C01', seat: '', total: '' });
    setModalType('create');
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedTicket(null);
  };

  const handleCreateSubmit = (e) => {
    e.preventDefault();
    const newId = `VE${Math.floor(1000 + Math.random() * 9000)}`;
    const today = new Date().toISOString().split('T')[0];
    const newTicket = {
      id: newId,
      customer: createForm.customer,
      tripId: createForm.tripId,
      seat: createForm.seat,
      dateOrder: today,
      total: createForm.total + 'đ',
      status: 'Đã thanh toán' // Typically counter tickets are paid immediately
    };
    setTickets([newTicket, ...tickets]);
    setIsModalOpen(false);
  };

  const filteredTickets = tickets.filter(t => {
    const matchSearch = t.id.toLowerCase().includes(searchTerm.toLowerCase()) || 
                        t.customer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchStatus = statusFilter === 'Tất cả' || t.status === statusFilter;
    const matchDate = dateFilter === '' || t.dateOrder === dateFilter;
    return matchSearch && matchStatus && matchDate;
  });

  // Pagination logic
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 3;
  const totalPages = Math.max(1, Math.ceil(filteredTickets.length / itemsPerPage));
  const safeCurrentPage = Math.min(currentPage, totalPages);
  const indexOfLastItem = safeCurrentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentTickets = filteredTickets.slice(indexOfFirstItem, indexOfLastItem);

  const handlePageChange = (page) => setCurrentPage(page);

  const getStatusClass = (status) => {
    if (status === 'Đã thanh toán') return 'status-paid';
    if (status === 'Chưa thanh toán') return 'status-unpaid';
    if (status === 'Đã hủy') return 'status-cancelled';
    return '';
  };

  return (
    <div className="admin-page fade-in">
      <div className="page-header" style={{ borderBottom: 'none', paddingBottom: '0', marginBottom: '15px' }}>
        <h2 style={{ color: '#1565C0' }}>Quản lý Vé Đặt</h2>
      </div>

      <div className="quan-ly-ve-container">
        {/* Filters and Actions */}
        <div className="qlv-header-actions">
          <div className="qlv-filters">
            <input 
              type="text" 
              className="qlv-filter-input" 
              placeholder="Tìm mã vé, tên khách hàng..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <select 
              className="qlv-filter-select"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="Tất cả">Tất cả trạng thái</option>
              <option value="Đã thanh toán">Đã thanh toán</option>
              <option value="Chưa thanh toán">Chưa thanh toán</option>
              <option value="Đã hủy">Đã hủy</option>
            </select>
            <input 
              type="date" 
              className="qlv-filter-date"
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
            />
          </div>
          <div className="qlv-buttons">
            <button className="btn-outline" onClick={() => alert('Chức năng xuất Excel đang được phát triển!')}>
              <FaFileExcel /> Xuất Excel
            </button>
            <button className="btn-primary" onClick={openCreateModal}>
              <FaTicketAlt /> Xuất vé tại quầy
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="table-container">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Mã Vé</th>
                <th>Khách Hàng</th>
                <th>Chuyến</th>
                <th>Vị Trí Ghế</th>
                <th>Ngày Đặt</th>
                <th>Tổng Tiền</th>
                <th>Tình Trạng</th>
                <th>Thao Tác</th>
              </tr>
            </thead>
            <tbody>
              {currentTickets.length > 0 ? currentTickets.map((ticket) => (
                <tr key={ticket.id}>
                  <td><strong>{ticket.id}</strong></td>
                  <td>{ticket.customer}</td>
                  <td><span style={{color: '#1565C0', fontWeight: 'bold'}}>{ticket.tripId}</span></td>
                  <td><strong>{ticket.seat}</strong></td>
                  <td>{ticket.dateOrder}</td>
                  <td style={{ color: '#E53935', fontWeight: 'bold' }}>{ticket.total}</td>
                  <td>
                    <span className={`status-badge ${getStatusClass(ticket.status)}`}>
                      {ticket.status}
                    </span>
                  </td>
                  <td>
                    <div className="action-btns">
                      {ticket.status === 'Chưa thanh toán' && (
                        <>
                          <button className="btn-action btn-confirm" onClick={() => handleAction(ticket, 'confirm_payment')} title="Xác nhận">
                            <FaCheck /> Xác nhận
                          </button>
                          <button className="btn-action btn-cancel-ticket" onClick={() => handleAction(ticket, 'cancel')} title="Hủy">
                            <FaTimes /> Hủy
                          </button>
                        </>
                      )}
                      {ticket.status === 'Đã thanh toán' && (
                        <>
                          <button className="btn-action btn-print" onClick={() => handleAction(ticket, 'print')} title="In vé">
                            <FaPrint /> In vé
                          </button>
                          <button className="btn-action btn-cancel-ticket" onClick={() => handleAction(ticket, 'cancel')} title="Hủy">
                            <FaTimes /> Hủy
                          </button>
                        </>
                      )}
                      {ticket.status === 'Đã hủy' && (
                        <button className="btn-action btn-view" onClick={() => handleAction(ticket, 'view')} title="Xem chi tiết">
                          <FaEye /> Chi tiết
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan="8" style={{ textAlign: 'center', padding: '20px' }}>Không tìm thấy vé nào phù hợp.</td>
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

      {/* Modals */}
      {isModalOpen && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>
                {modalType === 'create' ? 'Xuất vé tại quầy' : 
                 modalType === 'print' ? 'In Vé' : 'Chi Tiết Vé'}
              </h3>
              <button className="close-btn" onClick={handleCloseModal}>&times;</button>
            </div>
            
            <div className="modal-body">
              {modalType === 'create' ? (
                <form id="create-ticket-form" onSubmit={handleCreateSubmit}>
                  <div className="form-group">
                    <label>Tên khách hàng</label>
                    <input required type="text" value={createForm.customer} onChange={e => setCreateForm({...createForm, customer: e.target.value})} placeholder="Nhập tên khách hàng" />
                  </div>
                  <div className="form-group">
                    <label>Chuyến (ID)</label>
                    <select value={createForm.tripId} onChange={e => setCreateForm({...createForm, tripId: e.target.value})}>
                      <option value="C01">C01 - Sài Gòn đi Đà Lạt</option>
                      <option value="C02">C02 - Đà Lạt đi Sài Gòn</option>
                      <option value="C03">C03 - Sài Gòn đi Nha Trang</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Vị trí ghế (VD: A1, B2)</label>
                    <input required type="text" value={createForm.seat} onChange={e => setCreateForm({...createForm, seat: e.target.value})} placeholder="Nhập vị trí ghế" />
                  </div>
                  <div className="form-group">
                    <label>Số tiền (VNĐ)</label>
                    <input required type="text" value={createForm.total} onChange={e => setCreateForm({...createForm, total: e.target.value})} placeholder="VD: 300.000" />
                  </div>
                </form>
              ) : (
                <div className="ticket-details">
                  <p><strong>Mã Vé:</strong> {selectedTicket?.id}</p>
                  <p><strong>Khách Hàng:</strong> {selectedTicket?.customer}</p>
                  <p><strong>Chuyến:</strong> {selectedTicket?.tripId}</p>
                  <p><strong>Ghế:</strong> {selectedTicket?.seat}</p>
                  <p><strong>Ngày Đặt:</strong> {selectedTicket?.dateOrder}</p>
                  <p><strong>Tổng Tiền:</strong> {selectedTicket?.total}</p>
                  <p><strong>Trạng Thái:</strong> {selectedTicket?.status}</p>
                  {modalType === 'print' && (
                    <div style={{ marginTop: '20px', padding: '15px', border: '1px dashed #ccc', textAlign: 'center' }}>
                      <h4>--- BIÊN LAI VÉ ---</h4>
                      <p>Cảm ơn quý khách đã sử dụng dịch vụ của BlueBus!</p>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="modal-footer">
              <button className="btn-cancel" onClick={handleCloseModal}>Đóng</button>
              {modalType === 'create' && (
                <button type="submit" form="create-ticket-form" className="btn-submit" style={{ backgroundColor: '#1565C0' }}>Xuất Vé</button>
              )}
              {modalType === 'print' && (
                <button className="btn-submit" style={{ backgroundColor: '#4caf50' }} onClick={() => { alert('Đang in vé...'); handleCloseModal(); }}>Thực hiện In</button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default QuanLyVe;
