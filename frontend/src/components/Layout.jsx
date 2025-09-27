// src/components/Layout.jsx
import React from 'react';
import { Outlet } from 'react-router-dom'; 
import CombinedHeader from './CombinedHeader'; // Правильный импорт
import Footer from './Footer';
import ChatBox from './ChatBox';

const Layout = () => {
  return (
    <div className="relative min-h-screen flex flex-col">
      <CombinedHeader /> {/* Правильное использование */}
      
      <main className="flex-grow">
        <Outlet />
      </main>
      
      <Footer />
      <ChatBox />
    </div>
  );
};

export default Layout;