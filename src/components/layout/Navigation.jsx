import React from 'react';

const Navigation = ({ activeTab, setActiveTab, onAkunSayaClick }) => {
  return (
    <nav className="bg-white shadow-sm border-b">
      <div className="container mx-auto px-6">
        <div className="flex space-x-8">
          <button
            onClick={() => setActiveTab('dashboard')}
                         className={`py-4 px-2 border-b-2 font-medium text-sm ${
               activeTab === 'dashboard'
                 ? 'border-indigo-500 text-indigo-600'
                 : 'border-transparent text-gray-500 hover:text-gray-700'
             }`}
          >
            Dashboard
          </button>
          <button
            onClick={() => setActiveTab('entries')}
                         className={`py-4 px-2 border-b-2 font-medium text-sm ${
               activeTab === 'entries'
                 ? 'border-indigo-500 text-indigo-600'
                 : 'border-transparent text-gray-500 hover:text-gray-700'
             }`}
          >
            Jurnal Kegiatan
          </button>
          <button
            onClick={() => setActiveTab('attendance')}
                         className={`py-4 px-2 border-b-2 font-medium text-sm ${
               activeTab === 'attendance'
                 ? 'border-indigo-500 text-indigo-600'
                 : 'border-transparent text-gray-500 hover:text-gray-700'
             }`}
          >
            Absensi
          </button>

        </div>
      </div>
    </nav>
  );
};

export default Navigation; 