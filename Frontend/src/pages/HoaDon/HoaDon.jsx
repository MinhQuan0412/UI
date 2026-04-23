import React, { useState } from 'react';
import TraCuuHoaDon from './TraCuuHoaDon';
import XacThucHoaDon from './XacThucHoaDon';
import { FaSearch, FaFileInvoice } from 'react-icons/fa';
import './HoaDon.css';

const HoaDon = () => {
  const [activeTab, setActiveTab] = useState('tra-cuu');

  return (
    <div className="invoice-action-page">
      <div className="invoice-tabs-header-bar">
        <div className="invoice-bar-content-wrapper">
          <div className="invoice-bar-logo">
            <img src="/bluebus_logo.png" alt="BlueBus" />
          </div>
          <div className="invoice-bar-tabs">
            <div 
              className={`invoice-bar-tab ${activeTab === 'tra-cuu' ? 'active' : ''}`} 
              onClick={() => setActiveTab('tra-cuu')}
            >
              <FaSearch style={{fontSize: '18px', fontWeight: 'normal'}}/> Tra cứu hóa đơn
            </div>
            <div 
               className={`invoice-bar-tab ${activeTab === 'xac-thuc' ? 'active' : ''}`} 
               onClick={() => setActiveTab('xac-thuc')}
            >
              <FaFileInvoice style={{fontSize: '18px', fontWeight: 'normal'}}/> Xác thực hóa đơn
            </div>
          </div>
        </div>
      </div>

      <div className="invoice-wrapper-outer">

        <div className="invoice-tab-content">
           {activeTab === 'tra-cuu' ? <TraCuuHoaDon /> : <XacThucHoaDon />}
        </div>
      </div>
    </div>
  );
};

export default HoaDon;
