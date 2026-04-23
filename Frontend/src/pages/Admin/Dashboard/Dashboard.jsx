import React from 'react';
import './Dashboard.css';
import { FaMoneyBillWave, FaTicketAlt, FaUsers, FaBus, FaArrowUp, FaArrowDown, FaRegClock, FaRoute } from 'react-icons/fa';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  ComposedChart, Line
} from 'recharts';

const Dashboard = () => {

  // --- MOCK DATA ---
  
  // 1. Dữ liệu Doanh thu 7 ngày (Khớp: Ngày 10/04 là 24.5 triệu)
  const revenueData = [
    { name: '04/04', value: 18.5 },
    { name: '05/04', value: 21.2 },
    { name: '06/04', value: 19.8 },
    { name: '07/04', value: 25.0 },
    { name: '08/04', value: 22.5 },
    { name: '09/04', value: 28.3 },
    { name: '10/04', value: 24.5 },
  ];

  // 2. Dữ liệu Đặt vé theo khung giờ hôm nay (Khớp: Tổng "Đã thanh toán" = 84 vé)
  const timeSlotData = [
    { name: '06:00-09:00', paid: 20, unpaid: 5, canceled: 1 },
    { name: '09:00-12:00', paid: 15, unpaid: 8, canceled: 2 },
    { name: '12:00-15:00', paid: 18, unpaid: 4, canceled: 1 },
    { name: '15:00-18:00', paid: 22, unpaid: 6, canceled: 0 },
    { name: '18:00-21:00', paid: 9, unpaid: 2, canceled: 1 },
  ];

  // 3. Top tuyến đường (Ngang)
  const topRoutesData = [
    { name: 'Sài Gòn - Đà Lạt', vé: 120 },
    { name: 'Sài Gòn - Nha Trang', vé: 85 },
    { name: 'Hà Nội - Hải Phòng', vé: 60 },
    { name: 'Đà Nẵng - Huế', vé: 45 },
    { name: 'Cần Thơ - Bạc Liêu', vé: 30 },
  ];

  // 4. Bảng xuất bến hôm nay
  const departures = [
    { id: 'CX-01', route: 'Sài Gòn - Đà Lạt', time: '08:30', bus: '51B-123.45', status: 'Đã khởi hành', empty: 0 },
    { id: 'CX-02', route: 'Hà Nội - Hải Phòng', time: '10:00', bus: '29B-987.65', status: 'Đã khởi hành', empty: 2 },
    { id: 'CX-03', route: 'Sài Gòn - Nha Trang', time: '13:00', bus: '51B-456.78', status: 'Đang chạy', empty: 5 },
    { id: 'CX-04', route: 'Đà Nẵng - Huế', time: '15:45', bus: '43B-111.22', status: 'Sắp khởi hành', empty: 10 },
    { id: 'CX-05', route: 'Cần Thơ - Bạc Liêu', time: '19:00', bus: '65B-333.44', status: 'Chưa khởi hành', empty: 15 },
  ];

  // 5. Bảng 10 vé gần nhất (Tất cả ngày 10/04, số tiền khớp trung bình)
  const recentTickets = [
    { id: '#V00921', name: 'Nguyễn Văn A', route: 'Sài Gòn - Đà Lạt', time: '10:45 10/04/2026', amount: '350.000', status: 'Đã thanh toán' },
    { id: '#V00920', name: 'Trần Thị B', route: 'Hà Nội - Hải Phòng', time: '10:30 10/04/2026', amount: '120.000', status: 'Chưa thanh toán' },
    { id: '#V00919', name: 'Lê Hoàng C', route: 'Sài Gòn - Nha Trang', time: '10:15 10/04/2026', amount: '280.000', status: 'Đã thanh toán' },
    { id: '#V00918', name: 'Phạm Minh D', route: 'Sài Gòn - Đà Lạt', time: '09:50 10/04/2026', amount: '350.000', status: 'Đã thanh toán' },
    { id: '#V00917', name: 'Vũ Quốc E', route: 'Đà Nẵng - Huế', time: '09:20 10/04/2026', amount: '150.000', status: 'Đã hủy' },
    { id: '#V00916', name: 'Hoàng Bích F', route: 'Cần Thơ - Bạc Liêu', time: '08:45 10/04/2026', amount: '180.000', status: 'Đã thanh toán' },
    { id: '#V00915', name: 'Đặng Tuấn G', route: 'Sài Gòn - Đà Lạt', time: '08:15 10/04/2026', amount: '350.000', status: 'Đã thanh toán' },
    { id: '#V00914', name: 'Bùi Lan H', route: 'Sài Gòn - Nha Trang', time: '07:50 10/04/2026', amount: '280.000', status: 'Chưa thanh toán' },
    { id: '#V00913', name: 'Ngô Vĩnh M', route: 'Hà Nội - Hải Phòng', time: '07:30 10/04/2026', amount: '120.000', status: 'Đã thanh toán' },
    { id: '#V00912', name: 'Lý Kim N', route: 'Đà Nẵng - Huế', time: '06:55 10/04/2026', amount: '150.000', status: 'Đã thanh toán' },
  ];

  // Custom Tooltip function for Revenue Chart
  const CustomRevenueTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="w-custom-tooltip">
          <p className="w-tooltip-label">{`Ngày: ${label}`}</p>
          <p className="w-tooltip-value">
            Doanh thu: <span className="text-blue-600 font-bold">{payload[0].value} Tr VNĐ</span>
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="w-dashboard-page fade-in">
      
      {/* Hàng 1: 4 Thẻ thống kê */}
      <div className="w-stats-grid">
        <div className="w-stat-card">
          <div className="w-stat-icon bg-blue-100 text-blue-600"><FaTicketAlt /></div>
          <div className="w-stat-content">
            <p className="w-stat-title">Vé bán hôm nay</p>
            <h3 className="w-stat-value">84 <span className="w-stat-unit">vé</span></h3>
          </div>
        </div>
        <div className="w-stat-card">
          <div className="w-stat-icon bg-emerald-100 text-emerald-600"><FaMoneyBillWave /></div>
          <div className="w-stat-content">
            <p className="w-stat-title">Doanh thu hôm nay</p>
            <h3 className="w-stat-value">24.5 <span className="w-stat-unit">Tr VNĐ</span></h3>
          </div>
        </div>
        <div className="w-stat-card">
          <div className="w-stat-icon bg-amber-100 text-amber-600"><FaBus /></div>
          <div className="w-stat-content">
            <p className="w-stat-title">Chuyến đang chạy</p>
            <h3 className="w-stat-value">12 <span className="w-stat-unit">chuyến</span></h3>
          </div>
        </div>
        <div className="w-stat-card">
          <div className="w-stat-icon bg-purple-100 text-purple-600"><FaUsers /></div>
          <div className="w-stat-content">
            <p className="w-stat-title">Khách hàng mới</p>
            <h3 className="w-stat-value">15 <span className="w-stat-unit">người</span></h3>
          </div>
        </div>
      </div>

      {/* Hàng 2: Biểu đồ doanh thu 7 ngày (Trái) & Biểu đồ theo giờ (Phải) */}
      <div className="w-grid-2-col">
        {/* Biểu đồ 1 */}
        <div className="w-card w-chart-card">
          <div className="w-card-header-flex">
            <div>
              <h3 className="w-card-title">Doanh Thu 7 Ngày</h3>
              <p className="w-card-subtitle">Xu hướng doanh thu tuần qua</p>
            </div>
          </div>
          <div className="w-chart-wrapper" style={{ height: 300, width: '100%' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6B7280' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6B7280' }} />
                <Tooltip content={<CustomRevenueTooltip />} cursor={{ fill: '#F3F4F6' }} />
                <Bar dataKey="value" fill="#06B6D4" radius={[4, 4, 0, 0]} maxBarSize={50} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Biểu đồ 2 */}
        <div className="w-card w-chart-card">
          <div className="w-card-header-flex">
            <div>
              <h3 className="w-card-title">Vé Theo Khung Giờ (Hôm nay)</h3>
              <p className="w-card-subtitle">Tình trạng vé đã đặt trong ngày</p>
            </div>
          </div>
          <div className="w-chart-wrapper" style={{ height: 300, width: '100%' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={timeSlotData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6B7280' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6B7280' }} />
                <Tooltip cursor={{ fill: '#F3F4F6' }} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: 12, paddingTop: 10 }} />
                <Bar dataKey="paid" name="Đã thanh toán" stackId="a" fill="#10B981" radius={[0, 0, 4, 4]} />
                <Bar dataKey="unpaid" name="Chưa thanh toán" stackId="a" fill="#F59E0B" />
                <Bar dataKey="canceled" name="Đã hủy" stackId="a" fill="#EF4444" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Hàng 3: Top Tuyến (Trái) & Chuyến Xe Hôm Nay (Phải) */}
      <div className="w-grid-2-col">
        {/* Biểu đồ 3 */}
        <div className="w-card w-chart-card">
          <div className="w-card-header-flex">
            <div>
              <h3 className="w-card-title">Top Tuyến Đường Bán Chạy</h3>
              <p className="w-card-subtitle">7 ngày gần nhất</p>
            </div>
          </div>
          <div className="w-chart-wrapper" style={{ height: 260, width: '100%' }}>
            <ResponsiveContainer width="100%" height="100%">
              {/* Using BarChart with layout="vertical" for horizontal bars */}
              <BarChart data={topRoutesData} layout="vertical" margin={{ top: 0, right: 20, left: 20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#E5E7EB" />
                <XAxis type="number" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6B7280' }} />
                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#374151', width: 120 }} width={120} />
                <Tooltip cursor={{ fill: '#F3F4F6' }} />
                <Bar dataKey="vé" name="Số vé" fill="#3B82F6" radius={[0, 4, 4, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Bảng 1: Chuyến xe hôm nay */}
        <div className="w-card w-latest-transactions">
          <div className="w-card-header-flex">
            <div>
              <h3 className="w-card-title">Chuyến Xe Hôm Nay</h3>
              <p className="w-card-subtitle">5 chuyến sắp & đang chạy</p>
            </div>
            <a href="#" className="w-view-all">Tất cả chuyến</a>
          </div>
          <div className="w-table-wrapper w-small-table-wrapper">
             <table className="w-table">
               <thead>
                 <tr>
                   <th>CHUYẾN / TUYẾN</th>
                   <th>GIỜ / XE</th>
                   <th>TRẠNG THÁI</th>
                 </tr>
               </thead>
               <tbody>
                 {departures.map((dep) => (
                   <tr key={dep.id}>
                     <td className="w-tx-name">
                       {dep.id}
                       <span>{dep.route}</span>
                     </td>
                     <td className="w-tx-name">
                       {dep.time}
                       <span>{dep.bus}</span>
                     </td>
                     <td>
                       <span className={`w-status-badge ${dep.status === 'Đã khởi hành' ? 'status-gray' : dep.status === 'Đang chạy' ? 'status-green' : 'status-blue'}`}>
                         {dep.status}
                       </span>
                     </td>
                   </tr>
                 ))}
               </tbody>
             </table>
          </div>
        </div>
      </div>

      {/* Hàng 4: Bảng vé gần nhất (Full width) */}
      <div className="w-card w-latest-transactions">
        <div className="w-card-header-flex">
          <div>
            <h3 className="w-card-title">Vé Đặt Gần Nhất</h3>
            <p className="w-card-subtitle">10 giao dịch mua vé mới nhất trong ngày</p>
          </div>
          <a href="#" className="w-view-all">Xem tất cả vé</a>
        </div>

        <div className="w-table-wrapper">
          <table className="w-table">
            <thead>
              <tr>
                <th>MÃ VÉ</th>
                <th>KHÁCH HÀNG</th>
                <th>TUYẾN ĐƯỜNG</th>
                <th>THỜI GIAN ĐẶT</th>
                <th>SỐ TIỀN</th>
                <th>TRẠNG THÁI</th>
              </tr>
            </thead>
            <tbody>
              {recentTickets.map((ticket, i) => (
                <tr key={i}>
                  <td className="w-tx-bold">{ticket.id}</td>
                  <td className="w-tx-name">{ticket.name}</td>
                  <td className="w-tx-route"><FaRoute className="inline mr-1 text-gray-400"/> {ticket.route}</td>
                  <td className="w-tx-date"><FaRegClock className="inline mr-1"/> {ticket.time}</td>
                  <td className="w-tx-amount">{ticket.amount} đ</td>
                  <td>
                    <span 
                      className={`w-status-badge ${
                        ticket.status === 'Đã thanh toán' ? 'status-green' : 
                        ticket.status === 'Đã hủy' ? 'status-red' : 'status-yellow'
                      }`}
                    >
                      {ticket.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};

export default Dashboard;
