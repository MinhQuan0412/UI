import React from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import './AdminLayout.css';
import { FaTachometerAlt, FaBus, FaRoute, FaUsers, FaSignOutAlt, FaMoneyBillWave, FaUserTie, FaTicketAlt, FaCalendarCheck } from 'react-icons/fa';

const AdminLayout = () => {
  const navigate = useNavigate();

  const handleLogout = (e) => {
    e.preventDefault();
    if(window.confirm('Bạn có chắc chắn muốn đăng xuất tài khoản Quản trị viên?')) {
      navigate('/dang-nhap');
    }
  };

  return (
    <div className="admin-layout fade-in">
      <aside className="admin-sidebar">
        <div className="sidebar-header">
           <h2>BlueBus Admin</h2>
        </div>
        <ul className="sidebar-menu">
           <li><NavLink to="/admin" end><FaTachometerAlt/> Tổng quan</NavLink></li>
           <li><NavLink to="/admin/xe"><FaBus/> Quản lý Xe</NavLink></li>
           <li><NavLink to="/admin/tuyen"><FaRoute/> Quản lý Tuyến</NavLink></li>
           <li><NavLink to="/admin/chuyen"><FaCalendarCheck/> Quản lý Chuyến</NavLink></li>
           <li><NavLink to="/admin/khach-hang"><FaUsers/> Khách Hàng</NavLink></li>
           <li><NavLink to="/admin/nhan-vien"><FaUserTie/> Nhân Viên</NavLink></li>
           <li><NavLink to="/admin/ve"><FaTicketAlt/> Quản lý Vé đặt</NavLink></li>
           <li><a href="#" onClick={handleLogout} className="logout-btn"><FaSignOutAlt/> Đăng xuất</a></li>
        </ul>
      </aside>
      <main className="admin-main">
        <header className="admin-topbar">
           <span>Xin chào, <strong>Quản trị viên Hệ thống</strong></span>
        </header>
        <div className="admin-content">
           <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;
