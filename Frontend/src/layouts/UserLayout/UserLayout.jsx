import React from 'react';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import { Outlet } from 'react-router-dom';

const UserLayout = () => {
  return (
    <div className="app-container">
      <Header />
      <main>
        {/* Nơi chứa các trang con như Trang chủ, Lịch trình, Tìm chuyến */}
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default UserLayout;
