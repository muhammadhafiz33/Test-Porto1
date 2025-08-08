import React, { useState } from 'react';
import { FileText, Calendar, Upload, Camera, TrendingUp, Clock, Award, CheckCircle, User, Edit, Eye, Plus, Trash2, Save, X } from 'lucide-react';

const DashboardTab = ({ entries, setActiveTab, handleEdit, getDaysFromToday, getCategoryIcon, getCategoryColor }) => {
  const [tomorrowPlans, setTomorrowPlans] = useState([
    { id: 1, text: 'Review code dari kemarin', completed: true },
    { id: 2, text: 'Implementasi fitur search', completed: false },
    { id: 3, text: 'Meeting standup pagi', completed: false },
    { id: 4, text: 'Update progress laporan', completed: false }
  ]);
  const [newPlan, setNewPlan] = useState('');
  const [editingPlan, setEditingPlan] = useState(null);
  const [editText, setEditText] = useState('');

  const handleAddPlan = () => {
    if (newPlan.trim()) {
      setTomorrowPlans(prev => [...prev, { id: Date.now(), text: newPlan.trim(), completed: false }]);
      setNewPlan('');
    }
  };

  const handleTogglePlan = (id) => {
    setTomorrowPlans(prev => prev.map(plan => 
      plan.id === id ? { ...plan, completed: !plan.completed } : plan
    ));
  };

  const handleDeletePlan = (id) => {
    setTomorrowPlans(prev => prev.filter(plan => plan.id !== id));
  };

  const handleEditPlan = (plan) => {
    setEditingPlan(plan.id);
    setEditText(plan.text);
  };

  const handleSavePlan = () => {
    if (editText.trim()) {
      setTomorrowPlans(prev => prev.map(plan => 
        plan.id === editingPlan ? { ...plan, text: editText.trim() } : plan
      ));
      setEditingPlan(null);
      setEditText('');
    }
  };

  const handleCancelEdit = () => {
    setEditingPlan(null);
    setEditText('');
  };

  return (
    <div className="space-y-6">
             {/* Notification/Info Banner */}
       <div className="bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 border border-blue-200 rounded-lg p-4 shadow-md">
        <div className="flex items-start">
          <div className="flex-shrink-0">
                         <div className="w-8 h-8 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full flex items-center justify-center">
               <FileText className="w-4 h-4 text-indigo-600" />
            </div>
          </div>
          <div className="ml-3 flex-1">
                         <h3 className="text-sm font-semibold text-indigo-900">Selamat datang di Dashboard Kegiatan KP!</h3>
             <p className="text-sm text-indigo-700 mt-1">
               Jangan lupa untuk mencatat kegiatan harian Anda. Target minimal 2 kegiatan per hari untuk hasil maksimal.
             </p>
             <div className="mt-2 flex items-center space-x-4 text-xs text-indigo-600">
              <span>📅 Deadline laporan: 30 hari lagi</span>
              <span>📊 Progress saat ini: {Math.round((entries.length / 40) * 100)}%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 p-6">
                     <div className="flex items-center">
             <div className="p-2 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-lg">
               <FileText className="h-6 w-6 text-indigo-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Kegiatan</p>
              <p className="text-2xl font-semibold text-gray-900">{entries.length}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 p-6">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 rounded-lg">
              <Calendar className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Hari Aktif</p>
              <p className="text-2xl font-semibold text-gray-900">40</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 p-6">
          <div className="flex items-center">
            <div className="p-2 bg-purple-100 rounded-lg">
              <Upload className="h-6 w-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">File Upload</p>
              <p className="text-2xl font-semibold text-gray-900">28</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 p-6">
          <div className="flex items-center">
            <div className="p-2 bg-orange-100 rounded-lg">
              <Camera className="h-6 w-6 text-orange-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Dokumentasi</p>
              <p className="text-2xl font-semibold text-gray-900">15</p>
            </div>
          </div>
        </div>
      </div>

      {/* Statistics Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Category Stats */}
        <div className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 p-6">
          <h3 className="text-lg font-semibold mb-4">Kegiatan per Kategori</h3>
          <div className="space-y-3">
            {['Orientasi', 'Analisis', 'Pengembangan', 'Testing', 'Dokumentasi', 'Presentasi'].map((category) => {
              const count = entries.filter(entry => entry.category === category).length;
              const percentage = entries.length > 0 ? (count / entries.length) * 100 : 0;
              
              return (
                <div key={category} className="flex items-center justify-between hover:bg-gray-50 p-2 rounded-lg transition-colors duration-200">
                  <span className="text-sm font-medium text-gray-700">{category}</span>
                  <div className="flex items-center space-x-3">
                    <div className="w-32 bg-gray-200 rounded-full h-2">
                                           <div 
                       className="bg-gradient-to-r from-blue-500 to-indigo-600 h-2 rounded-full transition-all duration-500" 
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
               className="bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 h-3 rounded-full transition-all duration-700" 
               style={{ width: `${Math.round((entries.length / 40) * 100)}%` }}
             ></div>
            </div>
            <p className="text-sm text-gray-600">{entries.length} dari 40 kegiatan target telah dicatat</p>
          </div>
        </div>
      </div>

      {/* Recent Activities - Info Only */}
      <div className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-all duration-300">
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex justify-between items-center">
                         <h3 className="text-lg font-semibold text-gray-900 flex items-center">
               <TrendingUp className="w-5 h-5 mr-2 text-indigo-600" />
               Aktivitas Terbaru
            </h3>
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-500">
                <Clock className="w-4 h-4 inline mr-1" />
                Update terakhir: {getDaysFromToday(entries[0]?.date)}
              </span>
            </div>
          </div>
        </div>
        
        <div className="p-6">
          <div className="space-y-6">
            {entries.slice(0, 3).map((entry, index) => (
              <div key={entry.id} className="relative">
                {/* Timeline line */}
                {index < 2 && (
                  <div className="absolute left-6 top-16 w-0.5 h-12 bg-gradient-to-b from-blue-400 to-gray-200"></div>
                )}
                
                                 <div className="flex space-x-4 group hover:bg-gradient-to-r hover:from-gray-50 hover:to-indigo-50 p-4 rounded-xl transition-all duration-300">
                   {/* Timeline dot with category icon */}
                   <div className="flex-shrink-0 relative">
                     <div className="w-12 h-12 bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white font-medium shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-110">
                      <span className="text-lg">{getCategoryIcon(entry.category)}</span>
                    </div>
                    {/* Priority indicator */}
                    <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white">
                      <CheckCircle className="w-2 h-2 text-white absolute top-0.5 left-0.5" />
                    </div>
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    {/* Header */}
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                                                 <h4 className="text-lg font-semibold text-gray-900 group-hover:text-indigo-700 transition-colors duration-200">
                          {entry.title}
                        </h4>
                        <div className="flex items-center space-x-3 mt-1">
                          <span className={`px-2 py-1 text-xs font-medium rounded-full border ${getCategoryColor(entry.category)}`}>
                            {entry.category}
                          </span>
                          <span className="text-sm text-gray-500 flex items-center">
                            <Calendar className="w-3 h-3 mr-1" />
                            {entry.date}
                          </span>
                          <span className="text-sm text-gray-500 flex items-center">
                            <Clock className="w-3 h-3 mr-1" />
                            {entry.duration}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded-full">
                          {getDaysFromToday(entry.date)}
                        </span>
                      </div>
                    </div>
                    
                    {/* Description with truncation */}
                    <p className="text-gray-700 text-sm leading-relaxed mb-3 line-clamp-2">
                      {entry.description}
                    </p>
                    
                    {/* Achievements badges */}
                    {entry.achievements && entry.achievements.length > 0 && (
                      <div className="flex flex-wrap gap-2 mb-3">
                        {entry.achievements.slice(0, 2).map((achievement, idx) => (
                          <div key={idx} className="flex items-center bg-green-50 text-green-700 px-2 py-1 rounded-md text-xs border border-green-200">
                            <Award className="w-3 h-3 mr-1" />
                            {achievement}
                          </div>
                        ))}
                        {entry.achievements.length > 2 && (
                          <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-md">
                            +{entry.achievements.length - 2} lainnya
                          </span>
                        )}
                      </div>
                    )}
                    
                    {/* Supervisor and files info */}
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <div className="flex items-center space-x-4">
                        {entry.supervisor && (
                          <span className="flex items-center">
                            <User className="w-3 h-3 mr-1" />
                            Supervisor: {entry.supervisor}
                          </span>
                        )}
                        {entry.files && entry.files.length > 0 && (
                          <span className="flex items-center text-blue-600">
                            <FileText className="w-3 h-3 mr-1" />
                            {entry.files.length} file
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {/* View all button */}
          <div className="mt-6 text-center">
                         <button
               onClick={() => setActiveTab('entries')}
               className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-700 text-white text-sm font-medium rounded-lg hover:from-blue-700 hover:via-indigo-700 hover:to-purple-800 transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl"
             >
               <FileText className="w-4 h-4 mr-2" />
               Lihat Semua Kegiatan
               <span className="ml-2 bg-indigo-800 bg-opacity-50 px-2 py-1 rounded-full text-xs">
                {entries.length}
              </span>
            </button>
          </div>
        </div>
      </div>
      
      {/* Tomorrow's Notepad with CRUD */}
      <div className="bg-gradient-to-br from-yellow-50 to-amber-100 border border-yellow-200 rounded-lg p-6 hover:shadow-lg transition-all duration-300">
        <div className="flex items-start space-x-3">
          <div className="p-3 bg-amber-600 rounded-lg flex-shrink-0">
            <span className="text-xl">📝</span>
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-amber-900 mb-3">Rencana Besok</h3>
            <div className="space-y-2">
              {tomorrowPlans.map((plan) => (
                <div key={plan.id} className="flex items-start space-x-2">
                  <input 
                    type="checkbox" 
                    className="mt-1 rounded border-amber-400 text-amber-600 focus:ring-amber-500"
                    checked={plan.completed}
                    onChange={() => handleTogglePlan(plan.id)}
                  />
                  {editingPlan === plan.id ? (
                    <div className="flex-1 flex items-center space-x-2">
                      <input
                        type="text"
                        value={editText}
                        onChange={(e) => setEditText(e.target.value)}
                        className="flex-1 text-sm bg-white border border-amber-300 rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-amber-500"
                      />
                      <button
                        onClick={handleSavePlan}
                        className="p-1 text-green-600 hover:text-green-700"
                        title="Simpan"
                      >
                        <Save className="w-4 h-4" />
                      </button>
                      <button
                        onClick={handleCancelEdit}
                        className="p-1 text-gray-600 hover:text-gray-700"
                        title="Batal"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <div className="flex-1 flex items-center justify-between">
                      <span className={`text-sm text-amber-800 ${plan.completed ? 'line-through opacity-60' : ''}`}>
                        {plan.text}
                      </span>
                      <div className="flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                        <button
                          onClick={() => handleEditPlan(plan)}
                          className="p-1 text-amber-600 hover:text-amber-700"
                          title="Edit"
                        >
                          <Edit className="w-3 h-3" />
                        </button>
                        <button
                          onClick={() => handleDeletePlan(plan.id)}
                          className="p-1 text-red-600 hover:text-red-700"
                          title="Hapus"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
            <div className="mt-3 pt-2 border-t border-amber-200">
              <div className="flex space-x-2">
                <input 
                  type="text" 
                  value={newPlan}
                  onChange={(e) => setNewPlan(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleAddPlan()}
                  placeholder="Tambah rencana baru..."
                  className="flex-1 text-sm bg-white bg-opacity-60 border border-amber-300 rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white"
                />
                <button
                  onClick={handleAddPlan}
                  className="px-3 py-1 bg-amber-600 text-white rounded-md hover:bg-amber-700 transition-colors duration-200"
                  title="Tambah"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardTab; 