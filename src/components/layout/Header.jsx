import React from 'react';
import { LogOut } from 'lucide-react';

const Header = ({ currentUser, handleLogout, onUserClick }) => {
  return (
    <header className="bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-800 text-white shadow-lg">
      <div className="container mx-auto px-6 py-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">Dashboard Kerja Praktek</h1>
            <p className="text-blue-100 mt-2">Jurnal Kegiatan & Dokumentasi Kerja Praktek</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 cursor-pointer" onClick={onUserClick}>
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.121 17.804A9 9 0 1112 21a9 9 0 01-6.879-3.196z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
              </div>
              <div className="text-left">
                <p className="font-medium">{currentUser.nama}</p>
                <p className="text-blue-100 text-xs">{currentUser.nim} - {currentUser.jurusan}</p>
              </div>
            </div>
            <p className="text-blue-100 text-sm">{currentUser.instansi}</p>
            <button
              onClick={handleLogout}
              className="bg-gradient-to-r from-blue-700 to-indigo-700 hover:from-blue-800 hover:to-indigo-800 p-2 rounded-lg transition duration-200 shadow-md"
              title="Logout"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header; 