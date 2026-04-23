import React, { useState, useRef, useEffect, useMemo } from 'react';
import './SearchForm.css';
import { FaExchangeAlt, FaCalendarAlt, FaMapMarkerAlt } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

const LOCATIONS = [
  { group: 'TỈNH/THÀNH PHỐ', items: ['Hồ Chí Minh', 'Hà Nội', 'Đà Lạt', 'Đà Nẵng', 'Nha Trang', 'Cần Thơ', 'Bình Dương'] }
];

const RECENT_SEARCHES = [
  { origin: 'Đà Lạt', dest: 'Đà Nẵng', date: '06/04/2026' },
  { origin: 'Bến xe Miền Tây', dest: 'Bến xe Đà Lạt', date: '05/04/2026' },
  { origin: 'Hồ Chí Minh', dest: 'Đà Lạt', date: '10/04/2026' }
];

const SearchForm = ({ 
  initialOrigin = '', 
  initialDest = '', 
  initialDate = '', 
  initialTickets = '1' 
}) => {
  const navigate = useNavigate();
  const [origin, setOrigin] = useState(initialOrigin);
  const [destination, setDestination] = useState(initialDest);
  const [date, setDate] = useState(initialDate);
  const [tickets, setTickets] = useState(initialTickets);
  
  // Custom Date Picker States
  const today = new Date();
  const [viewMonth, setViewMonth] = useState(new Date(today.getFullYear(), today.getMonth(), 1));

  const [showOriginDropdown, setShowOriginDropdown] = useState(false);
  const [showDestDropdown, setShowDestDropdown] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);
  
  const originRef = useRef(null);
  const destRef = useRef(null);
  const dateRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (originRef.current && !originRef.current.contains(event.target)) setShowOriginDropdown(false);
      if (destRef.current && !destRef.current.contains(event.target)) setShowDestDropdown(false);
      if (dateRef.current && !dateRef.current.contains(event.target)) setShowDatePicker(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearch = () => {
    navigate('/tim-chuyen', { 
      state: { origin, destination, date, tickets } 
    });
  };

  const handleSwap = () => {
    const temp = origin;
    setOrigin(destination);
    setDestination(temp);
  };

  const handleRecentClick = (item) => {
    setOrigin(item.origin.split(' - ')[0] || item.origin);
    setDestination(item.dest);
    setDate(item.date);
  };

  const renderDropdown = (value, setValue, setShow) => (
    <div className="sf-location-dropdown">
      <div className="sf-dropdown-title">TỈNH/THÀNH PHỐ</div>
      <ul className="sf-dropdown-list">
        {LOCATIONS[0].items.filter(l => l.toLowerCase().includes(value.toLowerCase())).map(loc => (
          <li key={loc} onClick={() => { setValue(loc); setShow(false); }}>
            <FaMapMarkerAlt className="sf-loc-icon"/> {loc}
          </li>
        ))}
      </ul>
    </div>
  );

  const renderDatePicker = () => {
    const year = viewMonth.getFullYear();
    const month = viewMonth.getMonth();
    
    // Calendar logic
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const firstDay = new Date(year, month, 1).getDay();
    // Adjust so Monday is 0, Sunday is 6
    const emptySlots = (firstDay + 6) % 7; 

    const daysOut = [];
    for(let i=0; i<emptySlots; i++) daysOut.push(<div key={`e${i}`} className="cal-cell empty"></div>);
    
    for(let i=1; i<=daysInMonth; i++) {
       const cellDateObj = new Date(year, month, i);
       // Reset hours for accurate comparison
       const todayDateOnly = new Date(today.getFullYear(), today.getMonth(), today.getDate());
       
       const isPast = cellDateObj < todayDateOnly;
       const isToday = cellDateObj.getTime() === todayDateOnly.getTime();
       
       const dStr = `${i<10?'0'+i:i}/${month+1<10?'0'+(month+1):(month+1)}/${year}`;
       const isSel = date === dStr;
       
       // Handle the "Highlight" logic requested by user
       // If a date is selected, highlight that date
       // If NO date is selected, highlight 'Today'
       const isHighlighted = isSel || (!date && isToday);

       daysOut.push(
         <div key={i} 
           className={`cal-cell ${isHighlighted ? 'active' : ''} ${isPast ? 'past-date' : ''} ${!isPast && !isHighlighted ? 'normal-date' : ''}`} 
           onClick={() => {
             if (isPast) return; // Prevent selecting past dates
             setDate(dStr); setShowDatePicker(false);
           }}
         >
           {i}
           {isHighlighted && <span className="today-dot"></span>}
         </div>
       );
    }
    
    const nextMonth = () => setViewMonth(new Date(year, month + 1, 1));
    const prevMonth = () => setViewMonth(new Date(year, month - 1, 1));
    
    // Days of week mapping for Vietnamese
    // 0 = Sunday, 1 = Monday. We want to show "Thứ X, DD/MM"
    const getWeekdayStr = (dateString) => {
       if(!dateString) return '';
       const [d, m, y] = dateString.split('/');
       const dateObj = new Date(y, m-1, d);
       const wd = dateObj.getDay();
       return wd === 0 ? 'Chủ nhật' : `Thứ ${wd + 1}`;
    };

    return (
      <div className="bb-calendar-overlay" onClick={(e) => e.stopPropagation()}>
         {/* Desktop Input Display */}
         <div className="bb-cal-desktop-only">
           <label>Ngày đi</label>
           <div className="bb-cal-display-box">{date || 'Chọn ngày'}</div>
         </div>

         {/* Mobile Header */}
         <div className="bb-cal-mobile-header">
            <button className="bb-cal-back" onClick={() => setShowDatePicker(false)}>{"<"}</button>
            <div className="bb-cal-title">
               <span className="bc-lbl">Ngày đi</span>
               <span className="bc-val">{date ? `${getWeekdayStr(date)}, ${date.substring(0,5)}` : 'Chọn ngày'}</span>
            </div>
            <div className="bb-cal-return">Thêm ngày về</div>
         </div>
         <div className="bb-cal-body">
            <div className="bb-cal-month-nav">
               <button className="nav-btn" onClick={prevMonth}>{"<"}</button>
               <strong>THÁNG {month + 1}/{year}</strong>
               <button className="nav-btn" onClick={nextMonth}>{">"}</button>
            </div>
            <div className="bb-cal-grid">
               <div className="cal-head">T2</div>
               <div className="cal-head">T3</div>
               <div className="cal-head">T4</div>
               <div className="cal-head">T5</div>
               <div className="cal-head">T6</div>
               <div className="cal-head">T7</div>
               <div className="cal-head">CN</div>
               {daysOut}
            </div>
         </div>
      </div>
    );
  };

  return (
    <div className="modern-search-card">
      <div className="ms-card-inner">
        {/* Top Header Row within Form */}
        <div className="ms-top-actions">
          <div className="ms-guide-link">Hướng dẫn mua vé</div>
        </div>

        {/* Input Wrapper Row */}
        <div className="ms-inputs-wrapper">
          
          {/* Origin */}
          <div className="ms-input-box ms-box-left" ref={originRef}>
            <label>Điểm đi</label>
            <input 
              type="text" 
              value={origin} 
              onChange={(e) => setOrigin(e.target.value)} 
              onFocus={() => setShowOriginDropdown(true)}
              placeholder="Chọn điểm đi"
            />
            {showOriginDropdown && renderDropdown(origin, setOrigin, setShowOriginDropdown)}
          </div>

          <div className="ms-swap-btn-container">
            <button className="ms-swap-btn" onClick={handleSwap}>
              <FaExchangeAlt />
            </button>
          </div>

          {/* Destination */}
          <div className="ms-input-box ms-box-right" ref={destRef}>
            <label>Điểm đến</label>
            <input 
              type="text" 
              value={destination} 
              onChange={(e) => setDestination(e.target.value)}
              onFocus={() => setShowDestDropdown(true)}
              placeholder="Chọn điểm đến"
            />
            {showDestDropdown && renderDropdown(destination, setDestination, setShowDestDropdown)}
          </div>

          <div className="ms-divider"></div>

          {/* Date */}
          <div className="ms-input-box ms-date-box" ref={dateRef}>
            <label>Ngày đi</label>
            <div className="fake-date-input" onClick={() => setShowDatePicker(true)}>
               {date || 'Chọn ngày'}
            </div>
            {showDatePicker && renderDatePicker()}
          </div>

          <div className="ms-divider"></div>

          {/* Tickets */}
          <div className="ms-input-box ms-ticket-box">
            <label>Số vé</label>
            <select value={tickets} onChange={e => setTickets(e.target.value)}>
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
            </select>
          </div>

        </div>

        {/* Recent Searches Row */}
        <div className="ms-recent-searches">
          <span>Tìm kiếm gần đây</span>
          <div className="ms-recent-pills">
            {RECENT_SEARCHES.map((item, idx) => (
              <div key={idx} className="ms-pill" onClick={() => handleRecentClick(item)}>
                <strong>{item.origin} - {item.dest}</strong>
                <span>{item.date}</span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Floating Action Button */}
      <div className="ms-action-overlap">
        <button className="ms-search-submit" onClick={handleSearch}>
          Tìm chuyến xe
        </button>
      </div>

    </div>
  );
};

export default SearchForm;
