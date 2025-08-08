import React from 'react';

const StatisticsTab = ({ entries, categories }) => {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">Statistik KP</h2>
      
      {/* Category Stats */}
      <div className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 p-6">
        <h3 className="text-lg font-semibold mb-4">Kegiatan per Kategori</h3>
        <div className="space-y-3">
          {categories.map((category) => {
            const count = entries.filter(entry => entry.category === category).length;
            const percentage = entries.length > 0 ? (count / entries.length) * 100 : 0;
            
            return (
              <div key={category} className="flex items-center justify-between hover:bg-gray-50 p-2 rounded-lg transition-colors duration-200">
                <span className="text-sm font-medium text-gray-700">{category}</span>
                <div className="flex items-center space-x-3">
                  <div className="w-32 bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-blue-600 h-2 rounded-full transition-all duration-500" 
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                  <span className="text-sm text-gray-600 w-8">{count}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      
      {/* Progress Overview */}
      <div className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 p-6">
        <h3 className="text-lg font-semibold mb-4">Progress KP</h3>
        <div className="space-y-4">
          <div className="flex justify-between text-sm">
            <span>Progress Keseluruhan</span>
            <span>{Math.round((entries.length / 40) * 100)}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div 
              className="bg-gradient-to-r from-blue-500 to-blue-600 h-3 rounded-full transition-all duration-700" 
              style={{ width: `${Math.round((entries.length / 40) * 100)}%` }}
            ></div>
          </div>
          <p className="text-sm text-gray-600">{entries.length} dari 40 kegiatan target telah dicatat</p>
        </div>
      </div>
    </div>
  );
};

export default StatisticsTab; 