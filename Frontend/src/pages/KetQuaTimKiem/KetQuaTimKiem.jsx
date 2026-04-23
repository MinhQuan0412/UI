import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import SearchForm from '../../components/SearchForm/SearchForm';
import './KetQuaTimKiem.css';

const SeatIcon = ({ status }) => {
  let strokeColor = "#80bfff";
  let fillColor = "#f1f7fd";
  if (status === 'sold') {
    strokeColor = "#cccccc";
    fillColor = "#e0e0e0";
  } else if (status === 'selected') {
    strokeColor = "#004b9b";
    fillColor = "#0060C4";
  }
  return (
    <svg width="28" height="34" viewBox="0 0 46 56" xmlns="http://www.w3.org/2000/svg" style={{ padding: '2px' }}>
      <rect x="2" y="18" width="6" height="22" rx="3" fill={fillColor} stroke={strokeColor} strokeWidth="2"/>
      <rect x="38" y="18" width="6" height="22" rx="3" fill={fillColor} stroke={strokeColor} strokeWidth="2"/>
      <rect x="8" y="4" width="30" height="38" rx="8" fill={fillColor} stroke={strokeColor} strokeWidth="2"/>
      <path d="M11 42 v5 a4 4 0 0 0 4 4 h16 a4 4 0 0 0 4 -4 v-5 Z" fill={fillColor} stroke={strokeColor} strokeWidth="2"/>
    </svg>
  );
};

const MOCK_TRIPS = [
  { id: 1, timeStart: '07:00', timeEnd: '17:30', duration: '10:30 h - 472Km', type: 'Limousine', price: '450.000đ', available: 17, stationStart: 'Liên tỉnh Đà Lạt', stationEnd: 'Trung tâm TP Cần Thơ', timeGroup: 'morning' },
  { id: 2, timeStart: '08:00', timeEnd: '18:30', duration: '10:30 h - 472Km', type: 'Limousine', price: '450.000đ', available: 14, stationStart: 'Liên tỉnh Đà Lạt', stationEnd: 'Trung tâm TP Cần Thơ', timeGroup: 'morning' },
  { id: 3, timeStart: '12:30', timeEnd: '23:00', duration: '10:30 h - 472Km', type: 'Limousine', price: '450.000đ', available: 24, stationStart: 'Liên tỉnh Đà Lạt', stationEnd: 'Trung tâm TP Cần Thơ', timeGroup: 'afternoon' },
  { id: 4, timeStart: '14:00', timeEnd: '00:30', duration: '10:30 h - 472Km', type: 'Giường', price: '250.000đ', available: 11, stationStart: 'Liên tỉnh Đà Lạt', stationEnd: 'Trung tâm TP Cần Thơ', timeGroup: 'afternoon' },
  { id: 5, timeStart: '20:00', timeEnd: '06:30', duration: '10:30 h - 472Km', type: 'Limousine', price: '450.000đ', available: 10, stationStart: 'Liên tỉnh Đà Lạt', stationEnd: 'Trung tâm TP Cần Thơ', timeGroup: 'evening' }
];

const RECENT_SEARCHES = [
  { origin: 'Đà Lạt', dest: 'Cần Thơ', date: '06/04/2026' },
  { origin: 'Bến xe Miền Tây', dest: 'Bến xe Đà Lạt', date: '05/04/2026' },
  { origin: 'Hồ Chí Minh', dest: 'Đà Lạt', date: '10/04/2026' }
];

const KetQuaTimKiem = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const searchState = location.state || { origin: 'Đà Lạt', destination: 'Đà Nẵng', date: '06/04/2026', tickets: '1' };

  // Header Search State using passed values from Home search (or default mock)
  const [origin, setOrigin] = useState(searchState.origin);
  const [dest, setDest] = useState(searchState.destination); 
  const [date, setDate] = useState(searchState.date);
  const [ticketCount, setTicketCount] = useState(searchState.tickets);

  // Filter State
  const [timeFilter, setTimeFilter] = useState([]);
  const [typeFilter, setTypeFilter] = useState([]);

  // Results State
  const [filteredTrips, setFilteredTrips] = useState(MOCK_TRIPS);
  const [selectedTripId, setSelectedTripId] = useState(null);
  
  // Expanded logic for seat map and tabs
  const [expandedTripId, setExpandedTripId] = useState(null);
  const [activeTab, setActiveTab] = useState('chon_ghe'); // chon_ghe, lich_trinh, trung_chuyen, chinh_sach
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [activeSort, setActiveSort] = useState('');

  // Extract price helper
  const getPrice = (priceStr) => {
    return parseFloat(priceStr.replace(/[^\d]/g, ''));
  };

  const toggleSeat = (seatId) => {
    setSelectedSeats(prev => 
      prev.includes(seatId) 
        ? prev.filter(s => s !== seatId) 
        : [...prev, seatId]
    );
  };

  // Apply filters automatically when inputs change
  useEffect(() => {
    let result = [...MOCK_TRIPS];
    
    if (timeFilter.length > 0) {
      result = result.filter(t => timeFilter.includes(t.timeGroup));
    }
    if (typeFilter.length > 0) {
      result = result.filter(t => typeFilter.includes(t.type));
    }

    // Sorting
    if (activeSort === 'price') {
      result.sort((a, b) => getPrice(a.price) - getPrice(b.price));
    } else if (activeSort === 'time') {
      result.sort((a, b) => a.timeStart.localeCompare(b.timeStart));
    } else if (activeSort === 'seats') {
      result.sort((a, b) => b.available - a.available);
    }

    setFilteredTrips(result);
  }, [timeFilter, typeFilter, activeSort]);

  const handleSwap = () => {
    setOrigin(dest);
    setDest(origin);
  };

  const toggleTimeFilter = (group) => {
    setTimeFilter(prev => prev.includes(group) ? prev.filter(x => x !== group) : [...prev, group]);
  };

  const toggleTypeFilter = (type) => {
    setTypeFilter(prev => prev.includes(type) ? prev.filter(x => x !== type) : [...prev, type]);
  };

  const clearFilters = () => {
    setTimeFilter([]);
    setTypeFilter([]);
  };

  const applyRecentSearch = (search) => {
    setOrigin(search.origin);
    setDest(search.dest);
    setDate(search.date);
  };

  const handleTripSelect = (tripId) => {
    setSelectedTripId(tripId);
  };

  const selectedTrip = MOCK_TRIPS.find(t => t.id === selectedTripId);

  return (
    <div className="search-results-page fade-in">
      {/* Banner Section */}
      <div className="search-ad-banner">
        <div className="ad-img-wrapper">
          <img src="/commercial_bus_banner_wide_new.png" alt="BlueBus Ads" className="ad-img" />
        </div>
      </div>

      {/* Top Search Form Header */}
      <div className="container" style={{ position: 'relative', top: '-40px', zIndex: 10 }}>
        <SearchForm 
          initialOrigin={origin} 
          initialDest={dest} 
          initialDate={date} 
          initialTickets={ticketCount} 
        />
      </div>

      {/* Main Content */}
      <div className="container search-layout-grid">
        
        {/* Sidebar Filters */}
        <div className="sidebar-container">
          
          {selectedTrip && (
            <div className="user-trip-card">
              <div className="ut-header">
                <h3>CHUYẾN ĐI CỦA BẠN</h3>
              </div>
              <div className="ut-body">
                <div className="ut-date-info">
                  <div className="ut-badge">1</div>
                  <div className="ut-date-text">
                    <strong>Thứ 2, {date}</strong>
                    <span>{origin} - {dest}</span>
                  </div>
                </div>
                <div className="ut-timeline">
                  <span className="ut-time">{selectedTrip.timeStart} <span className="status-dot origin-dot">●</span></span>
                  <div className="ut-line"></div>
                  <span className="ut-time"><span className="status-pin dest-pin">📍</span> {selectedTrip.timeEnd}</span>
                </div>
              </div>
            </div>
          )}

          <div className="search-sidebar">
            <div className="filter-header">
              <h3>BỘ LỌC TÌM KIẾM</h3>
              <span className="clear-filters" onClick={clearFilters}>Bỏ lọc 🗑️</span>
            </div>

            <div className="filter-section">
              <h4>Giờ đi</h4>
              <label className="checkbox-label">
                <input type="checkbox" disabled /> Sáng sớm 00:00 - 06:00 (0)
              </label>
              <label className="checkbox-label">
                <input type="checkbox" checked={timeFilter.includes('morning')} onChange={() => toggleTimeFilter('morning')} /> Buổi sáng 06:00 - 12:00 (2)
              </label>
              <label className="checkbox-label">
                <input type="checkbox" checked={timeFilter.includes('afternoon')} onChange={() => toggleTimeFilter('afternoon')} /> Buổi chiều 12:00 - 18:00 (2)
              </label>
              <label className="checkbox-label">
                <input type="checkbox" checked={timeFilter.includes('evening')} onChange={() => toggleTimeFilter('evening')} /> Buổi tối 18:00 - 24:00 (1)
              </label>
            </div>

            <div className="filter-section">
              <h4>Loại xe</h4>
              <div className="filter-button-group">
                <button className={typeFilter.includes('Ghế') ? 'active' : ''} onClick={() => toggleTypeFilter('Ghế')}>Ghế</button>
                <button className={typeFilter.includes('Giường') ? 'active' : ''} onClick={() => toggleTypeFilter('Giường')}>Giường</button>
                <button className={typeFilter.includes('Limousine') ? 'active' : ''} onClick={() => toggleTypeFilter('Limousine')}>Limousine</button>
              </div>
            </div>

            <div className="filter-section">
              <h4>Hàng ghế</h4>
              <div className="filter-button-group">
                <button>Hàng đầu</button>
                <button>Hàng giữa</button>
                <button>Hàng cuối</button>
              </div>
            </div>

            <div className="filter-section">
              <h4>Tầng</h4>
              <div className="filter-button-group">
                <button>Tầng trên</button>
                <button>Tầng dưới</button>
              </div>
            </div>
          </div>
        </div>

        {/* Main Results */}
        <div className="search-main-results">
          <div className="results-title-bar">
            <h2>{origin} - {dest} ({filteredTrips.length})</h2>
            <div className="sort-tabs bb-sort-tabs">
              <button 
                className={`sort-btn ${activeSort === 'price' ? 'active-sort' : ''}`}
                onClick={() => setActiveSort('price')}
              >
                Giá rẻ bất ngờ
              </button>
              <button 
                className={`sort-btn ${activeSort === 'time' ? 'active-sort' : ''}`}
                onClick={() => setActiveSort('time')}
              >
                Giờ khởi hành
              </button>
              <button 
                className={`sort-btn ${activeSort === 'seats' ? 'active-sort' : ''}`}
                onClick={() => setActiveSort('seats')}
              >
                Ghế trống
              </button>
            </div>
          </div>

          <div className="trips-list">
            {filteredTrips.length === 0 ? (
              <div className="empty-results">
                <img src="https://storage.googleapis.com/futa-busline-cms-dev/empty_state_4bb09a25b3.svg" alt="No routes" />
                <p>Không tìm thấy chuyến xe phù hợp với bộ lọc hiện tại.</p>
              </div>
            ) : (
              filteredTrips.map((trip, idx) => (
                <React.Fragment key={trip.id}>
                  {idx === 1 && (
                    <div className="login-promo-card">
                      <div className="promo-text">
                        <h4>Đăng nhập ngay để nhận được nhiều quyền lợi dành cho thành viên</h4>
                        <p>Khi đăng nhập và tải App, bạn sẽ dễ dàng quản lý thông tin đặt chỗ, hoặc nhận thông tin khuyến mãi khi mua vé, và còn nhiều ưu đãi khác...v.v...</p>
                        <button onClick={() => navigate('/dang-nhap')} className="promo-login-btn">Đăng nhập ngay</button>
                      </div>
                      <div className="promo-img-wrapper">
                        <img src="https://futa.vn/_next/image?url=%2Fimages%2Fticket%2Fblock-login.png&w=256&q=75" alt="promo" />
                      </div>
                    </div>
                  )}

                  <div className={`futa-trip-card ${selectedTripId === trip.id ? 'active-trip' : ''}`} onClick={() => handleTripSelect(trip.id)}>
                    <div className="trip-flight-row">
                      <div className="tf-main-col">
                         {/* Row 1: Time and Duration */}
                         <div className="tf-time-row">
                           <div className="tf-time-group start">
                             <span className="tf-time">{trip.timeStart}</span>
                             <span className="tf-dot origin"></span>
                           </div>
                           
                           <div className="tf-duration-dashed">
                              <span>{trip.duration}</span>
                              <div className="dashed-line"></div>
                              <span className="tz">(Asian/Ho Chi Minh)</span>
                           </div>
                           
                           <div className="tf-time-group end">
                             <span className="tf-icon dest">📍</span>
                             <span className="tf-time">{trip.timeEnd}</span>
                           </div>
                         </div>
                         
                         {/* Row 2: Stations */}
                         <div className="tf-station-row">
                           <span className="tf-station start">{trip.stationStart}</span>
                           <span className="tf-station end">{trip.stationEnd}</span>
                         </div>

                         {/* Row 3: Note */}
                         <div className="tf-note-row">
                           <a href="#">Lưu ý</a>
                         </div>
                      </div>

                      <div className="tf-side-col">
                         <div className="tf-type-seats">
                           <span className="dot-gray">•</span> {trip.type} <span className="dot-gray">•</span> <span className="text-blue">{trip.available} chỗ trống</span>
                         </div>
                         <div className="tf-price">
                           {trip.price}
                         </div>
                      </div>
                    </div>

                    <div className="trip-bottom-actions">
                      <div className="trip-links">
                        <span className={expandedTripId === trip.id && activeTab === 'chon_ghe' ? 'active-link' : ''} onClick={(e) => { e.stopPropagation(); setExpandedTripId(expandedTripId === trip.id && activeTab === 'chon_ghe' ? null : trip.id); setActiveTab('chon_ghe'); setSelectedSeats([]); }}>Chọn ghế</span>
                        <span className={expandedTripId === trip.id && activeTab === 'lich_trinh' ? 'active-link' : ''} onClick={(e) => { e.stopPropagation(); setExpandedTripId(expandedTripId === trip.id && activeTab === 'lich_trinh' ? null : trip.id); setActiveTab('lich_trinh'); }}>Lịch trình</span>
                        <span className={expandedTripId === trip.id && activeTab === 'trung_chuyen' ? 'active-link' : ''} onClick={(e) => { e.stopPropagation(); setExpandedTripId(expandedTripId === trip.id && activeTab === 'trung_chuyen' ? null : trip.id); setActiveTab('trung_chuyen'); }}>Trung chuyển</span>
                        <span className={expandedTripId === trip.id && activeTab === 'chinh_sach' ? 'active-link' : ''} onClick={(e) => { e.stopPropagation(); setExpandedTripId(expandedTripId === trip.id && activeTab === 'chinh_sach' ? null : trip.id); setActiveTab('chinh_sach'); }}>Chính sách</span>
                      </div>
                      
                      {!expandedTripId || expandedTripId !== trip.id ? (
                        <button 
                          className="btn-book-action"
                          onClick={(e) => { e.stopPropagation(); navigate('/dat-ve', { state: { trip } }); }}
                        >
                          Chọn chuyến
                        </button>
                      ) : (
                        <button 
                          className="btn-book-action active-book-btn"
                          onClick={(e) => { e.stopPropagation(); setExpandedTripId(null); }}
                        >
                          Đóng
                        </button>
                      )}
                    </div>

                    {/* Expandable Section */}
                    {expandedTripId === trip.id && (
                      <div className="trip-expanded-section" onClick={(e) => e.stopPropagation()}>
                        
                        {activeTab === 'chon_ghe' && (
                          <div className="tab-pane seat-pane">
                            <div className="seat-pane-header">
                               <h3 className="sp-title">Chọn ghế</h3>
                               <a href="#" className="sp-info-link">Thông tin xe</a>
                            </div>

                            <div className="seat-app-layout">
                               <div className="seat-floors-container">
                                 {/* Tầng dưới */}
                                 <div className="floor-col">
                                   <h5>Tầng dưới</h5>
                                   <div className="seat-layout-grid">
                                      {['A01', 'empty', 'A02', 'A03', 'A04', 'A05', 'A06', 'A07', 'A08', 'A09', 'A10', 'A11', 'A12', 'A13', 'A14', 'A15', 'A16', 'A17'].map((seat, i) => {
                                        if (seat === 'empty') return <div key={i} className="seat-unit empty"></div>;
                                        const isSold = ['A01','A02','A03','A04','A05','A06','A07','A08','A09','A10','A11','A12','A13','A14','A15','A16','A17'].slice(0,3).includes(seat);
                                        const isSelected = selectedSeats.includes(seat);
                                        const status = isSold ? 'sold' : isSelected ? 'selected' : 'available';
                                        return (
                                          <div key={seat} className={`seat-unit ${status}`} onClick={() => !isSold && toggleSeat(seat)}>
                                            <SeatIcon status={status} />
                                            <span className="seat-label">{seat}</span>
                                          </div>
                                        )
                                      })}
                                   </div>
                                 </div>

                                 {/* Tầng trên */}
                                 <div className="floor-col">
                                   <h5>Tầng trên</h5>
                                   <div className="seat-layout-grid">
                                      {['B01', 'empty', 'B02', 'B03', 'B04', 'B05', 'B06', 'B07', 'B08', 'B09', 'B10', 'B11', 'B12', 'B13', 'B14', 'B15', 'B16', 'B17'].map((seat, i) => {
                                        if (seat === 'empty') return <div key={i} className="seat-unit empty"></div>;
                                        const isSold = ['B01','B02','B03','B04','B05','B06','B08','B09'].includes(seat);
                                        const isSelected = selectedSeats.includes(seat);
                                        const status = isSold ? 'sold' : isSelected ? 'selected' : 'available';
                                        return (
                                          <div key={seat} className={`seat-unit ${status}`} onClick={() => !isSold && toggleSeat(seat)}>
                                            <SeatIcon status={status} />
                                            <span className="seat-label">{seat}</span>
                                          </div>
                                        )
                                      })}
                                   </div>
                                 </div>
                               </div>

                               {/* Right Side: Legend */}
                               <div className="seat-legend-vertical">
                                  <div className="legend-row"><SeatIcon status="sold" /> <span>Đã bán</span></div>
                                  <div className="legend-row"><SeatIcon status="available" /> <span>Còn trống</span></div>
                                  <div className="legend-row"><SeatIcon status="selected" /> <span>Đang chọn</span></div>
                               </div>
                            </div>
                            
                            {/* Summary at bottom of seat pane */}
                            <div className="seat-pane-footer">
                              <div className="spf-left">
                                <span className="spf-label">{selectedSeats.length} Vé</span>
                                <span className="spf-seats">{selectedSeats.join(', ')}</span>
                              </div>
                              <div className="spf-right">
                                <span className="spf-label">Tổng tiền</span>
                                <span className="spf-total">{(selectedSeats.length * getPrice(trip.price)).toLocaleString('vi-VN')}đ</span>
                                <button 
                                  className="btn-book-action active-book-btn"
                                  onClick={(e) => { e.stopPropagation(); navigate('/dat-ve', { state: { trip, selectedSeats } }); }}
                                  disabled={selectedSeats.length === 0}
                                >
                                  Chọn chuyến
                                </button>
                              </div>
                            </div>
                          </div>
                        )}

                        {activeTab === 'lich_trinh' && (
                          <div className="tab-pane timeline-pane">
                            <div className="timeline-item">
                              <strong>{trip.timeStart}</strong> - {trip.stationStart}
                            </div>
                            <div className="timeline-item divider-line">
                              {trip.duration}
                            </div>
                            <div className="timeline-item">
                              <strong>{trip.timeEnd}</strong> - {trip.stationEnd}
                            </div>
                          </div>
                        )}

                        {activeTab === 'trung_chuyen' && (
                          <div className="tab-pane transit-pane">
                            <h4>Đón/ trả tận nơi:</h4>
                            <ul>
                              <li><strong>Thời gian nhận khách:</strong> Trước 4 tiếng.</li>
                              <li><strong>Thời gian xe đón:</strong> Chuẩn bị trước 2 -3 tiếng, do mật độ giao thông trong thành phố và sẽ kết hợp đón nhiều điểm khác nhau nên thời gian đón cụ thể tài xế sẽ liên hệ hẹn giờ.</li>
                              <li><strong>Hẻm nhỏ xe không quay đầu được:</strong> Xe trung chuyển sẽ đón Khách đầu hẻm/ đầu đường.</li>
                              <li><strong>Khu vực có biển cấm dừng đỗ xe không đón được:</strong> Xe trung chuyển sẽ đón tại vị trí gần nhất có thể.</li>
                              <li><strong>Hành lý:</strong> Hành lý nhỏ gọn dưới 20 kg, không vận chuyển kèm động vật, thú cưng, không mang đồ có mùi, đồ chảy nước trên xe.</li>
                            </ul>
                          </div>
                        )}

                        {activeTab === 'chinh_sach' && (
                          <div className="tab-pane policy-pane">
                            <h4>Chính sách huỷ vé</h4>
                            <ul>
                              <li>Chỉ được chuyển đổi vé 1 lần duy nhất</li>
                              <li>Chi phí hủy vé từ 10% – 30% giá vé tùy thuộc thời gian hủy vé so với giờ khởi hành ghi trên vé và số lượng vé cá nhân/tập thể áp dụng theo các quy định hiện hành.</li>
                              <li>Quý khách khi có nhu cầu muốn thay đổi hoặc hủy vé đã thanh toán, cần liên hệ với Trung tâm tổng đài 1900 6067 hoặc quầy vé chậm nhất trước 24h so với giờ xe khởi hành được ghi trên vé, trên email hoặc tin nhắn để được hướng dẫn thêm.</li>
                            </ul>

                            <h4>Yêu cầu khi lên xe</h4>
                            <ul>
                              <li>Có mặt tại Văn phòng/Bến xe (Địa điểm xe đón trực tiếp) trước 30 phút để làm thủ tục lên xe (đối với ngày lễ tết cần ra trước 60 phút).</li>
                              <li>Xuất trình thông tin vé được gửi qua SMS/Email/Futa App hoặc liên hệ quầy vé để nhận thông tin vé trước khi lên xe.</li>
                              <li>Không mang thức ăn/đồ uống có mùi lên xe.</li>
                              <li>Không hút thuốc, không sử dụng đồ uống có cồn hoặc sử dụng chất kích thích trên xe.</li>
                              <li>Không mang các vật dễ cháy nổ lên xe.</li>
                              <li>Không vứt rác trên xe.</li>
                              <li>Không mang động vật lên xe.</li>
                            </ul>

                            <h4>Hành lý xách tay</h4>
                            <ul>
                              <li>Tổng trọng lượng hành lý không vượt quá 20kg</li>
                              <li>Không vận chuyển hàng hoá cồng kềnh</li>
                            </ul>

                            <h4>Trẻ em dưới 6 tuổi và phụ nữ có thai</h4>
                            <ul>
                              <li>Trẻ em dưới 6 tuổi, cao từ 1.3m trở xuống, cân nặng dưới 30kg thì không phải mua vé.</li>
                              <li>Trong trường hợp trẻ em không thoả 1 trong 3 tiêu chí trên sẽ mua 01 vé tương đương với người lớn.</li>
                              <li>Mỗi người lớn sẽ đi kèm tối đa một trẻ em.</li>
                              <li>Phụ nữ có thai cần đảm bảo sức khoẻ trong suốt quá trình di chuyển</li>
                            </ul>
                          </div>
                        )}

                      </div>
                    )}
                  </div>
                </React.Fragment>
              ))
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default KetQuaTimKiem;
