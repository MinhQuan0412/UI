import React, { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import './AdminLayout.css';
import { FaChartPie, FaTicketAlt, FaCalendarAlt, FaRoute, FaBus, FaUsers, FaUserTie, FaChartBar, FaSignOutAlt, FaSearch, FaBell, FaUserCircle, FaBars } from 'react-icons/fa';

const AdminLayout = () => {
  const navigate = useNavigate();
  const [currentUserRole, setCurrentUserRole] = useState('Admin'); // 'Admin' or 'NhanVien'
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleLogout = (e) => {
    e.preventDefault();
    if(window.confirm('Bạn có chắc chắn muốn đăng xuất tài khoản?')) {
      navigate('/dang-nhap');
    }
  };

  const closeSidebar = () => setIsSidebarOpen(false);

  return (
    <div className="admin-layout windster-theme fade-in">
      <nav className="w-navbar">
        <div className="w-nav-left">
          <button className="mobile-toggle" onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
            <FaBars />
          </button>
          <div className="w-logo">
             <div className="w-logo-icon">
               <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#0ea5e9" width="32" height="32"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
             </div>
             <h2>BlueBus</h2>
          </div>
          <div className="w-search-bar">
             <FaSearch className="w-search-icon" />
             <input type="text" placeholder="Tìm kiếm giao dịch, người dùng..." />
          </div>
        </div>
        <div className="w-nav-right">
           <div className="role-switcher" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <FaUserCircle style={{ color: '#1565C0', fontSize: '20px' }} />
              <select 
                value={currentUserRole} 
                onChange={e => setCurrentUserRole(e.target.value)}
                style={{ padding: '6px', borderRadius: '4px', border: '1px solid #ccc', outline: 'none', backgroundColor: '#f9f9f9', fontWeight: 'bold', color: '#333', maxWidth: '140px' }}
              >
                 <option value="Admin">Admin</option>
                 <option value="NhanVien">Nhân viên</option>
              </select>
           </div>
           <span className="w-nav-label">Quản lý xe ❤️</span>
           <button className="w-icon-btn"><FaBell/></button>
        </div>
      </nav>

      <div className="w-main-container">
        {/* Mobile Overlay */}
        <div className={`sidebar-overlay ${isSidebarOpen ? 'open' : ''}`} onClick={closeSidebar}></div>

        {/* Sidebar */}
        <aside className={`w-sidebar ${isSidebarOpen ? 'open' : ''}`}>
          <ul className="w-sidebar-menu">
             <li className="menu-group-title">QUẢN LÝ CHUNG</li>
             <li><NavLink to="/admin" end onClick={closeSidebar}><FaChartPie/> Tổng quan (Dashboard)</NavLink></li>
             <li><NavLink to="/admin/ve" onClick={closeSidebar}><FaTicketAlt/> Quản lý Vé đặt</NavLink></li>
             
             <li className="menu-group-title">VẬN HÀNH</li>
             <li><NavLink to="/admin/chuyen" onClick={closeSidebar}><FaCalendarAlt/> Quản lý Chuyến</NavLink></li>
             {currentUserRole === 'Admin' && (
               <>
                 <li><NavLink to="/admin/tuyen" onClick={closeSidebar}><FaRoute/> Quản lý Tuyến</NavLink></li>
                 <li><NavLink to="/admin/xe" onClick={closeSidebar}><FaBus/> Quản lý Xe</NavLink></li>
               </>
             )}
             
             <li className="menu-group-title">TÀI KHOẢN</li>
             <li><NavLink to="/admin/khach-hang" onClick={closeSidebar}><FaUsers/> Khách Hàng</NavLink></li>
             {currentUserRole === 'Admin' && (
               <li><NavLink to="/admin/nhan-vien" onClick={closeSidebar}><FaUserTie/> Nhân Viên</NavLink></li>
             )}
             
             <li className="menu-group-title">MỞ RỘNG</li>
             {/* Nhân viên vẫn vào được Báo Cáo nhưng nội dung sẽ bị hạn chế bên trong component  */}
             <li><NavLink to="/admin/bao-cao" onClick={closeSidebar}><FaChartBar/> Báo cáo Thống kê</NavLink></li>

             <li className="logout-wrapper"><a href="#" onClick={handleLogout} className="w-logout-btn"><FaSignOutAlt/> Đăng xuất</a></li>
          </ul>
        </aside>

        {/* Main Content Area */}
        <main className="w-content-area">
           <Outlet context={{ userRole: currentUserRole }} />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
