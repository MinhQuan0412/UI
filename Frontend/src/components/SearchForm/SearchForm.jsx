import React, { useState } from 'react';
import './SearchForm.css';
import { FaMapMarkerAlt, FaCalendarAlt, FaExchangeAlt, FaSearch } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

const SearchForm = () => {
  const navigate = useNavigate();

  const handleSearch = () => {
    navigate('/tim-chuyen');
  }

  return (
    <div className="search-form-container">
      {/* Search Inputs */}
      <div className="search-inputs">
        <div className="input-group location-group">
          <div className="input-field">
            <span className="label">Nơi xuất phát</span>
            <div className="input-wrapper">
              <FaMapMarkerAlt className="icon origin-icon" />
              <input type="text" placeholder="VD: Hồ Chí Minh" />
            </div>
          </div>
          
          <div className="exchange-btn">
            <FaExchangeAlt />
          </div>

          <div className="input-field">
            <span className="label">Nơi đến</span>
            <div className="input-wrapper">
              <FaMapMarkerAlt className="icon dest-icon" />
              <input type="text" placeholder="VD: Đà Lạt" />
            </div>
          </div>
        </div>

        <div className="input-group date-group">
          <div className="input-field">
            <span className="label">Ngày đi</span>
            <div className="input-wrapper">
              <FaCalendarAlt className="icon" />
              <input type="date" />
            </div>
          </div>
        </div>
      </div>

      {/* Search Button */}
      <div className="search-action">
        <button className="btn-search" onClick={handleSearch}>
          <FaSearch /> Tìm chuyến xe
        </button>
      </div>
    </div>
  );
};

export default SearchForm;
