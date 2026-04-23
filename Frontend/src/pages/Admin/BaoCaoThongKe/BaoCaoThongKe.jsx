import React, { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import '../AdminShared.css';
import './BaoCaoThongKe.css';
import { FaFileExcel, FaFilePdf, FaTicketAlt, FaBusAlt, FaMoneyBillWave, FaChartPie } from 'react-icons/fa';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const ticketData = [
  { date: '01/12', tickets: 45 }, { date: '02/12', tickets: 52 }, { date: '03/12', tickets: 38 },
  { date: '04/12', tickets: 65 }, { date: '05/12', tickets: 48 }, { date: '06/12', tickets: 70 },
  { date: '07/12', tickets: 85 }
];

const revenueData = [
  { date: '01/12', revenue: 13.5 }, { date: '02/12', revenue: 15.6 }, { date: '03/12', revenue: 11.4 },
  { date: '04/12', revenue: 19.5 }, { date: '05/12', revenue: 14.4 }, { date: '06/12', revenue: 21.0 },
  { date: '07/12', revenue: 25.5 }
];

const topRoutesData = [
  { name: 'Sài Gòn - Đà Lạt', tickets: 450 },
  { name: 'Sài Gòn - Nha Trang', tickets: 380 },
  { name: 'Đà Lạt - Sài Gòn', tickets: 350 },
  { name: 'Nha Trang - Sài Gòn', tickets: 320 },
  { name: 'Sài Gòn - Vũng Tàu', tickets: 290 }
];

const routeDetailsData = [
  { id: 1, name: 'Sài Gòn - Đà Lạt', trips: 15, tickets: 450, revenue: '135.000.000đ' },
  { id: 2, name: 'Sài Gòn - Nha Trang', trips: 12, tickets: 380, revenue: '133.000.000đ' },
  { id: 3, name: 'Đà Lạt - Sài Gòn', trips: 14, tickets: 350, revenue: '105.000.000đ' },
  { id: 4, name: 'Nha Trang - Sài Gòn', trips: 10, tickets: 320, revenue: '112.000.000đ' },
];

const BaoCaoThongKe = () => {
  const context = useOutletContext();
  const userRole = context?.userRole || 'Admin';
  
  const [timeFilter, setTimeFilter] = useState('7ngay'); // 'homnay', '7ngay', '30ngay', 'tuychon'
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  return (
    <div className="admin-page fade-in">
      <div className="page-header" style={{ borderBottom: 'none', paddingBottom: '0', marginBottom: '15px' }}>
        <h2 style={{ color: '#1565C0' }}>Báo Cáo Thống Kê</h2>
      </div>

      <div className="bao-cao-container">
        {/* Filters and Export */}
        <div className="bc-header-actions">
          <div className="bc-time-filters">
            <button className={`bc-filter-btn ${timeFilter === 'homnay' ? 'active' : ''}`} onClick={() => setTimeFilter('homnay')}>Hôm nay</button>
            <button className={`bc-filter-btn ${timeFilter === '7ngay' ? 'active' : ''}`} onClick={() => setTimeFilter('7ngay')}>7 ngày qua</button>
            <button className={`bc-filter-btn ${timeFilter === '30ngay' ? 'active' : ''}`} onClick={() => setTimeFilter('30ngay')}>30 ngày qua</button>
            <button className={`bc-filter-btn ${timeFilter === 'tuychon' ? 'active' : ''}`} onClick={() => setTimeFilter('tuychon')}>Tùy chọn</button>
            
            {timeFilter === 'tuychon' && (
              <div className="bc-custom-date fade-in">
                <input type="date" className="bc-date-input" value={startDate} onChange={e => setStartDate(e.target.value)} />
                <span>-</span>
                <input type="date" className="bc-date-input" value={endDate} onChange={e => setEndDate(e.target.value)} />
              </div>
            )}
          </div>
          
          <div className="bc-export-btns">
            <button className="btn-export btn-excel"><FaFileExcel /> Xuất Excel</button>
            <button className="btn-export btn-pdf"><FaFilePdf /> Xuất PDF</button>
          </div>
        </div>

        {/* Overview Cards */}
        <div className="bc-overview-cards">
          <div className="overview-card">
            <div className="oc-icon blue"><FaTicketAlt /></div>
            <div className="oc-info">
              <h4>Tổng vé đã bán</h4>
              <p>1,250</p>
            </div>
          </div>
          
          <div className="overview-card trips">
            <div className="oc-icon orange"><FaBusAlt /></div>
            <div className="oc-info">
              <h4>Tổng chuyến hoàn thành</h4>
              <p>48</p>
            </div>
          </div>

          {userRole === 'Admin' && (
            <div className="overview-card revenue fade-in">
              <div className="oc-icon green"><FaMoneyBillWave /></div>
              <div className="oc-info">
                <h4>Tổng doanh thu</h4>
                <p>325.5tr</p>
              </div>
            </div>
          )}

          <div className="overview-card cancelled">
            <div className="oc-icon red"><FaChartPie /></div>
            <div className="oc-info">
              <h4>Tỉ lệ vé bị hủy</h4>
              <p>4.2%</p>
            </div>
          </div>
        </div>

        {/* Charts */}
        <div className="bc-charts-wrapper">
          <div className="bc-chart-row">
            <div className="chart-box">
              <h3>Số vé bán theo ngày</h3>
              <div style={{ width: '100%', height: 300 }}>
                <ResponsiveContainer>
                  <BarChart data={ticketData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip cursor={{fill: '#f5f5f5'}} />
                    <Bar dataKey="tickets" fill="#1565C0" name="Số vé" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {userRole === 'Admin' && (
              <div className="chart-box fade-in">
                <h3>Doanh thu theo ngày (Triệu VNĐ)</h3>
                <div style={{ width: '100%', height: 300 }}>
                  <ResponsiveContainer>
                    <LineChart data={revenueData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} />
                      <XAxis dataKey="date" />
                      <YAxis />
                      <Tooltip />
                      <Line type="monotone" dataKey="revenue" stroke="#2e7d32" strokeWidth={3} name="Doanh thu" dot={{ r: 4 }} activeDot={{ r: 8 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            )}
          </div>

          <div className="bc-chart-row">
             <div className="chart-box">
              <h3>Top 5 Tuyến Đường Bán Chạy Nhất</h3>
              <div style={{ width: '100%', height: 300 }}>
                <ResponsiveContainer>
                  <BarChart data={topRoutesData} layout="vertical" margin={{ top: 5, right: 30, left: 40, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                    <XAxis type="number" />
                    <YAxis dataKey="name" type="category" width={120} tick={{fontSize: 12}} />
                    <Tooltip cursor={{fill: '#f5f5f5'}} />
                    <Bar dataKey="tickets" fill="#ff9800" name="Số vé bán ra" radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>

        {/* Tables */}
        <div className="bc-tables-row">
          <div className="table-box">
            <h3>Chi tiết theo tuyến đường</h3>
            <div className="table-container">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Tên Tuyến</th>
                    <th>Số Chuyến</th>
                    <th>Số Vé Bán</th>
                    {userRole === 'Admin' && <th>Doanh Thu</th>}
                  </tr>
                </thead>
                <tbody>
                  {routeDetailsData.map(route => (
                    <tr key={route.id}>
                      <td style={{ fontWeight: 'bold', color: '#1565C0' }}>{route.name}</td>
                      <td>{route.trips}</td>
                      <td>{route.tickets}</td>
                      {userRole === 'Admin' && <td style={{ color: '#E53935', fontWeight: 'bold' }}>{route.revenue}</td>}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="table-box">
            <h3>Thống kê trạng thái vé</h3>
            <div style={{ marginTop: '20px' }}>
              <div className="status-stat">
                <span style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div style={{ width: '15px', height: '15px', borderRadius: '3px', backgroundColor: '#e8f5e9' }}></div>
                  <strong>Đã thanh toán</strong>
                </span>
                <span>850 vé (68%)</span>
              </div>
              <div className="status-stat">
                <span style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div style={{ width: '15px', height: '15px', borderRadius: '3px', backgroundColor: '#fff3e0' }}></div>
                  <strong>Chưa thanh toán</strong>
                </span>
                <span>346 vé (27.7%)</span>
              </div>
              <div className="status-stat">
                <span style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div style={{ width: '15px', height: '15px', borderRadius: '3px', backgroundColor: '#ffebee' }}></div>
                  <strong>Đã hủy</strong>
                </span>
                <span>54 vé (4.3%)</span>
              </div>
              
              <div style={{ marginTop: '30px', background: '#f5f5f5', padding: '15px', borderRadius: '8px', textAlign: 'center' }}>
                <p style={{ margin: '0 0 5px 0', fontSize: '14px', color: '#666' }}>Tổng cộng</p>
                <h3 style={{ margin: 0, color: '#1565C0' }}>1,250 vé</h3>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default BaoCaoThongKe;
