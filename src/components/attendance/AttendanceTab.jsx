import React, { useState } from 'react';
import { Plus, Calendar, Clock, MapPin, CheckCircle, XCircle } from 'lucide-react';

const AttendanceTab = () => {
  const [attendanceRecords, setAttendanceRecords] = useState([
    {
      id: 1,
      date: '2024-07-15',
      timeIn: '08:00',
      timeOut: '17:00',
      location: 'WFO',
      status: 'present'
    },
    {
      id: 2,
      date: '2024-07-16',
      timeIn: '08:30',
      timeOut: '16:30',
      location: 'WFO',
      status: 'present'
    },
    {
      id: 3,
      date: '2024-07-17',
      timeIn: '09:00',
      timeOut: '17:00',
      location: 'WFH',
      status: 'present'
    }
  ]);

  const [showAddForm, setShowAddForm] = useState(false);
  const [newRecord, setNewRecord] = useState({
    date: new Date().toISOString().split('T')[0], // Set today's date as default
    timeIn: new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }), // Current time
    timeOut: '',
    location: 'WFO' // Default to WFO
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewRecord(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const record = {
      ...newRecord,
      id: Date.now(),
      status: 'present'
    };
    setAttendanceRecords(prev => [...prev, record]);
    setNewRecord({
      date: new Date().toISOString().split('T')[0],
      timeIn: new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }),
      timeOut: '',
      location: 'WFO'
    });
    setShowAddForm(false);
  };

  const handleOpenForm = () => {
    // Set current time when opening the form
    const now = new Date();
    setNewRecord({
      date: now.toISOString().split('T')[0],
      timeIn: now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }),
      timeOut: '',
      location: 'WFO'
    });
    setShowAddForm(true);
  };

  const getStatusIcon = (status) => {
    return status === 'present' ? (
      <CheckCircle className="w-5 h-5 text-green-500" />
    ) : (
      <XCircle className="w-5 h-5 text-red-500" />
    );
  };

  const getStatusText = (status) => {
    return status === 'present' ? 'Hadir' : 'Tidak Hadir';
  };

  const getStatusColor = (status) => {
    return status === 'present' 
      ? 'bg-green-100 text-green-800 border-green-200' 
      : 'bg-red-100 text-red-800 border-red-200';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Absensi KP</h2>
        <button
          onClick={handleOpenForm}
          className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
        >
          <Plus className="w-4 h-4" />
          <span>Tambah Absensi</span>
        </button>
      </div>

      {/* Add Form Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold mb-4">Tambah Absensi</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Tanggal</label>
                <input
                  type="date"
                  name="date"
                  value={newRecord.date}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Jam Masuk</label>
                  <div className="flex space-x-2">
                    <input
                      type="time"
                      name="timeIn"
                      value={newRecord.timeIn}
                      onChange={handleInputChange}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setNewRecord(prev => ({
                        ...prev,
                        timeIn: new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })
                      }))}
                      className="px-3 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors text-sm"
                      title="Set waktu sekarang"
                    >
                      Sekarang
                    </button>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Jam Keluar</label>
                  <div className="flex space-x-2">
                    <input
                      type="time"
                      name="timeOut"
                      value={newRecord.timeOut}
                      onChange={handleInputChange}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                    <button
                      type="button"
                      onClick={() => setNewRecord(prev => ({
                        ...prev,
                        timeOut: new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })
                      }))}
                      className="px-3 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors text-sm"
                      title="Set waktu sekarang"
                    >
                      Sekarang
                    </button>
                  </div>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Lokasi</label>
                <div className="grid grid-cols-2 gap-3">
                  <label className="flex items-center p-3 border border-gray-300 rounded-md cursor-pointer hover:bg-gray-50 transition-colors">
                    <input
                      type="radio"
                      name="location"
                      value="WFO"
                      checked={newRecord.location === 'WFO'}
                      onChange={handleInputChange}
                      className="mr-2 text-blue-600 focus:ring-blue-500"
                    />
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-2">
                        <span className="text-blue-600 text-sm">🏢</span>
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">WFO</div>
                        <div className="text-xs text-gray-500">Work From Office</div>
                      </div>
                    </div>
                  </label>
                  <label className="flex items-center p-3 border border-gray-300 rounded-md cursor-pointer hover:bg-gray-50 transition-colors">
                    <input
                      type="radio"
                      name="location"
                      value="WFH"
                      checked={newRecord.location === 'WFH'}
                      onChange={handleInputChange}
                      className="mr-2 text-green-600 focus:ring-green-500"
                    />
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-2">
                        <span className="text-green-600 text-sm">🏠</span>
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">WFH</div>
                        <div className="text-xs text-gray-500">Work From Home</div>
                      </div>
                    </div>
                  </label>
                </div>
              </div>
              <div className="flex space-x-3">
                <button
                  type="submit"
                  className="flex-1 bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 transition-colors"
                >
                  Simpan
                </button>
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="flex-1 bg-gray-300 text-gray-700 py-2 px-4 rounded-md hover:bg-gray-400 transition-colors"
                >
                  Batal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Attendance Records */}
      <div className="grid gap-4">
        {attendanceRecords.map((record) => (
          <div key={record.id} className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 p-6">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-3">
                  {getStatusIcon(record.status)}
                  <span className={`px-3 py-1 text-sm font-medium rounded-full border ${getStatusColor(record.status)}`}>
                    {getStatusText(record.status)}
                  </span>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-4 h-4 text-gray-500" />
                    <span className="text-sm text-gray-600">{record.date}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4 text-gray-500" />
                    <span className="text-sm text-gray-600">{record.timeIn} - {record.timeOut}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <MapPin className="w-4 h-4 text-gray-500" />
                    <span className="text-sm text-gray-600 flex items-center">
                      {record.location === 'WFO' ? (
                        <>
                          <span className="mr-1">🏢</span>
                          Work From Office
                        </>
                      ) : (
                        <>
                          <span className="mr-1">🏠</span>
                          Work From Home
                        </>
                      )}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Summary */}
      <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-lg">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Ringkasan Absensi</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">{attendanceRecords.length}</div>
            <div className="text-sm text-gray-600">Total Hari</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">
              {attendanceRecords.filter(r => r.status === 'present').length}
            </div>
            <div className="text-sm text-gray-600">Hadir</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-red-600">
              {attendanceRecords.filter(r => r.status !== 'present').length}
            </div>
            <div className="text-sm text-gray-600">Tidak Hadir</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600">
              {Math.round((attendanceRecords.filter(r => r.status === 'present').length / attendanceRecords.length) * 100)}%
            </div>
            <div className="text-sm text-gray-600">Kehadiran</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AttendanceTab;


