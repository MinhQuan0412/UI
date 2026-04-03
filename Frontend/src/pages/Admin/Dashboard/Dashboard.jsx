import React from 'react';
import './Dashboard.css';
import { FaMoneyBillWave, FaTicketAlt, FaUsers, FaBus } from 'react-icons/fa';

const Dashboard = () => {
  return (
    <div className="dashboard-page fade-in">
      <h1 className="admin-page-title">Tổng quan Thống kê (Tháng 12)</h1>
      
      <div className="stats-cards-grid">
        <div className="stat-card">
          <div className="stat-icon income"><FaMoneyBillWave /></div>
          <div className="stat-details">
            <p>Doanh thu tháng</p>
            <h3>145.500.000 đ</h3>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon tickets"><FaTicketAlt /></div>
          <div className="stat-details">
            <p>Vé đã bán</p>
            <h3>1,248 Vé</h3>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon users"><FaUsers /></div>
          <div className="stat-details">
            <p>Khách hàng mới</p>
            <h3>+324 Khách</h3>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon buses"><FaBus /></div>
          <div className="stat-details">
            <p>Chuyến xe chạy</p>
            <h3>86 Chuyến</h3>
          </div>
        </div>
      </div>

      <div className="dashboard-charts">
        <div className="chart-placeholder">
          <h3>Biểu đồ Doanh thu (Mô phỏng)</h3>
          <div className="fake-chart">
             {/* Hiệu ứng đồ thị giả để User xem trực quan */}
             <div className="bar" style={{height: '40%'}}></div>
             <div className="bar" style={{height: '60%'}}></div>
             <div className="bar" style={{height: '35%'}}></div>
             <div className="bar" style={{height: '80%'}}></div>
             <div className="bar" style={{height: '50%'}}></div>
             <div className="bar" style={{height: '95%'}}></div>
             <div className="bar" style={{height: '70%'}}></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
