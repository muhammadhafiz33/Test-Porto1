import React, { useState, useEffect } from 'react';

// AttendanceTab Component
const AttendanceTab = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [attendanceRecords, setAttendanceRecords] = useState([]);
  const [todayAttendance, setTodayAttendance] = useState(null);

  // Update waktu setiap detik
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Load data absensi saat komponen dimount
  useEffect(() => {
    const today = new Date().toDateString();
    const existingRecords = [
      {
        id: 1,
        date: new Date(Date.now() - 86400000).toISOString(),
        checkIn: '08:15:23',
        checkOut: '17:05:12',
        status: 'Terlambat'
      },
      {
        id: 2,
        date: new Date(Date.now() - 172800000).toISOString(),
        checkIn: '07:58:45',
        checkOut: '17:15:30',
        status: 'Tepat Waktu'
      }
    ];
    
    setAttendanceRecords(existingRecords);
    
    // Cek apakah sudah absen hari ini
    const todayRecord = existingRecords.find(record => 
      new Date(record.date).toDateString() === today
    );
    setTodayAttendance(todayRecord);
  }, []);

  // Cek apakah hari kerja (Senin-Jumat)
  const isWorkingDay = (date = new Date()) => {
    const day = date.getDay(); // 0 = Minggu, 1 = Senin, ..., 6 = Sabtu
    return day >= 1 && day <= 5; // Senin (1) sampai Jumat (5)
  };

  // Cek apakah dalam jam kerja
  const isWorkingHours = (date = new Date()) => {
    const currentHour = date.getHours();
    const currentMinute = date.getMinutes();
    const currentTimeInMinutes = currentHour * 60 + currentMinute;
    
    // Jam kerja: 07:00 - 18:00 (420 menit - 1080 menit dari 00:00)
    const workStartTime = 7 * 60; // 07:00 dalam menit
    const workEndTime = 18 * 60;  // 18:00 dalam menit
    
    return currentTimeInMinutes >= workStartTime && currentTimeInMinutes <= workEndTime;
  };

  // Cek apakah bisa absen masuk (jam 07:30 dengan toleransi 30 menit = sampai 08:00)
  const canCheckInTime = (date = new Date()) => {
    const currentHour = date.getHours();
    const currentMinute = date.getMinutes();
    const currentTimeInMinutes = currentHour * 60 + currentMinute;
    
    const checkInStart = 7 * 60 + 30; // 07:30
    const checkInEnd = 8 * 60;        // 08:00 (07:30 + 30 menit toleransi)
    
    return currentTimeInMinutes >= checkInStart && currentTimeInMinutes <= checkInEnd;
  };

  // Cek apakah bisa absen keluar (jam 16:00 - 18:00)
  const canCheckOutTime = (date = new Date()) => {
    const currentHour = date.getHours();
    const currentMinute = date.getMinutes();
    const currentTimeInMinutes = currentHour * 60 + currentMinute;
    
    const checkOutStart = 16 * 60;  // 16:00
    const checkOutEnd = 18 * 60;    // 18:00
    
    return currentTimeInMinutes >= checkOutStart && currentTimeInMinutes <= checkOutEnd;
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString('id-ID', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    });
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('id-ID', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getWorkingDayName = (dayNumber) => {
    const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    return days[dayNumber];
  };

  const getAttendanceStatus = (checkIn) => {
    const checkInTime = new Date(`1970-01-01T${checkIn}`);
    const standardStart = new Date(`1970-01-01T07:30:00`); // Jam masuk standar 07:30
    const toleranceEnd = new Date(`1970-01-01T08:00:00`);  // Batas toleransi 30 menit
    
    if (checkInTime <= standardStart) {
      return { status: 'Tepat Waktu', color: 'text-green-600', bgColor: 'bg-green-100' };
    } else if (checkInTime <= toleranceEnd) {
      return { status: 'Toleransi', color: 'text-yellow-600', bgColor: 'bg-yellow-100' };
    } else {
      return { status: 'Terlambat', color: 'text-red-600', bgColor: 'bg-red-100' };
    }
  };

  const calculateWorkDuration = (checkIn, checkOut) => {
    if (!checkOut) return '-';
    
    const start = new Date(`1970-01-01T${checkIn}`);
    const end = new Date(`1970-01-01T${checkOut}`);
    const diff = end - start;
    
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    
    return `${hours} jam ${minutes} menit`;
  };

  const showAlert = (type, title, text) => {
    alert(`${title}\n${text}`);
  };

  const handleCheckIn = () => {
    const now = new Date();
    
    if (!isWorkingDay(now)) {
      showAlert('error', 'Tidak Bisa Absen', 'Absensi hanya tersedia pada hari kerja (Senin - Jumat)');
      return;
    }

    if (!canCheckInTime(now)) {
      showAlert('error', 'Waktu Absen Masuk Habis', 'Waktu absen masuk: 07:30 - 08:00 WIB (Toleransi 30 menit)');
      return;
    }

    const timeString = formatTime(now);

    const newRecord = {
      id: Date.now(),
      date: now.toISOString(),
      checkIn: timeString,
      checkOut: null,
      status: getAttendanceStatus(timeString).status
    };

    setAttendanceRecords(prev => [...prev, newRecord]);
    setTodayAttendance(newRecord);

    showAlert('success', 'Absen Masuk Berhasil!', `Tercatat pada ${timeString}`);
  };

  const handleCheckOut = () => {
    const now = new Date();

    if (!isWorkingDay(now)) {
      showAlert('error', 'Tidak Bisa Absen', 'Absensi hanya tersedia pada hari kerja (Senin - Jumat)');
      return;
    }

    if (!canCheckOutTime(now)) {
      showAlert('error', 'Belum Waktunya Absen Keluar', 'Waktu absen keluar: 16:00 - 18:00 WIB');
      return;
    }

    if (todayAttendance) {
      const timeString = formatTime(now);
      
      const updatedRecord = {
        ...todayAttendance,
        checkOut: timeString
      };

      setAttendanceRecords(prev => 
        prev.map(record => 
          record.id === todayAttendance.id ? updatedRecord : record
        )
      );
      setTodayAttendance(updatedRecord);

      showAlert('success', 'Absen Keluar Berhasil!', `Tercatat pada ${timeString}`);
    }
  };

  const canCheckIn = () => {
    const now = new Date();
    return !todayAttendance && isWorkingDay(now) && canCheckInTime(now);
  };

  const canCheckOut = () => {
    const now = new Date();
    return todayAttendance && 
           !todayAttendance.checkOut && 
           isWorkingDay(now) && 
           canCheckOutTime(now);
  };

  const getCheckInButtonMessage = () => {
    const now = new Date();
    
    if (todayAttendance) {
      return 'Sudah absen masuk hari ini';
    }
    
    if (!isWorkingDay(now)) {
      return `Hari ini ${getWorkingDayName(now.getDay())} - Bukan hari kerja`;
    }
    
    if (!canCheckInTime(now)) {
      const currentHour = now.getHours();
      const currentMinute = now.getMinutes();
      if (currentHour < 7 || (currentHour === 7 && currentMinute < 30)) {
        return 'Belum jam absen masuk (07:30 - 08:00)';
      } else {
        return 'Waktu absen masuk sudah habis (07:30 - 08:00)';
      }
    }
    
    return 'Klik untuk absen masuk';
  };

  const getCheckOutButtonMessage = () => {
    const now = new Date();
    
    if (!todayAttendance) {
      return 'Belum absen masuk';
    }
    
    if (todayAttendance.checkOut) {
      return 'Sudah absen keluar';
    }
    
    if (!isWorkingDay(now)) {
      return `Hari ini ${getWorkingDayName(now.getDay())} - Bukan hari kerja`;
    }
    
    if (!canCheckOutTime(now)) {
      const currentHour = now.getHours();
      if (currentHour < 16) {
        return 'Belum jam absen keluar (16:00 - 18:00)';
      } else {
        return 'Waktu absen keluar sudah habis (16:00 - 18:00)';
      }
    }
    
    return 'Klik untuk absen keluar';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800">Absensi Kerja Praktik</h1>
        <div className="text-right">
          <div className="text-2xl font-mono text-indigo-600">{formatTime(currentTime)}</div>
          <div className="text-sm text-gray-600">{formatDate(currentTime)}</div>
          <div className={`text-xs font-medium mt-1 ${isWorkingDay(currentTime) ? 'text-green-600' : 'text-red-600'}`}>
            {isWorkingDay(currentTime) ? 'Hari Kerja' : 'Bukan Hari Kerja'}
          </div>
        </div>
      </div>

      {/* Working Hours Status */}
      <div className={`p-4 rounded-lg border ${isWorkingDay(currentTime) && isWorkingHours(currentTime) 
        ? 'bg-green-50 border-green-200' 
        : 'bg-red-50 border-red-200'}`}>
        <div className="flex items-center space-x-2">
          <div className={`w-3 h-3 rounded-full ${isWorkingDay(currentTime) && isWorkingHours(currentTime) 
            ? 'bg-green-500' 
            : 'bg-red-500'}`}></div>
          <span className={`font-medium ${isWorkingDay(currentTime) && isWorkingHours(currentTime) 
            ? 'text-green-700' 
            : 'text-red-700'}`}>
            {isWorkingDay(currentTime) && isWorkingHours(currentTime) 
              ? 'Dalam Jam Kerja (07:00 - 18:00)' 
              : 'Di Luar Jam Kerja'}
          </span>
        </div>
      </div>

      {/* Current Status Card */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Status Absensi Hari Ini</h2>
        
        {todayAttendance ? (
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div>
                <div className="text-sm text-gray-600">Jam Masuk</div>
                <div className="text-xl font-mono text-green-600">{todayAttendance.checkIn}</div>
              </div>
              <div className="text-right">
                <div className="text-sm text-gray-600">Jam Keluar</div>
                <div className="text-xl font-mono text-red-600">
                  {todayAttendance.checkOut || '-'}
                </div>
              </div>
            </div>

            {todayAttendance.checkOut && (
              <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                <div>
                  <div className="text-sm text-gray-600">Total Jam Kerja</div>
                  <div className="text-lg font-semibold text-blue-600">
                    {calculateWorkDuration(todayAttendance.checkIn, todayAttendance.checkOut)}
                  </div>
                </div>
                <div className="text-right">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getAttendanceStatus(todayAttendance.checkIn).bgColor} ${getAttendanceStatus(todayAttendance.checkIn).color}`}>
                    {todayAttendance.status}
                  </span>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="text-center py-8">
            <div className="text-gray-400 text-lg">
              {isWorkingDay(currentTime) 
                ? 'Belum melakukan absensi hari ini' 
                : 'Hari ini bukan hari kerja'}
            </div>
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Check In Button */}
        <button
          onClick={handleCheckIn}
          disabled={!canCheckIn()}
          className={`p-6 rounded-xl font-semibold text-lg transition-all duration-200 ${
            canCheckIn()
              ? 'bg-green-500 hover:bg-green-600 text-white shadow-lg hover:shadow-xl transform hover:-translate-y-1'
              : 'bg-gray-200 text-gray-500 cursor-not-allowed'
          }`}
        >
          <div className="flex items-center justify-center space-x-2">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
            </svg>
            <span>Absen Masuk</span>
          </div>
          <div className="text-sm mt-1 opacity-80">
            {getCheckInButtonMessage()}
          </div>
        </button>

        {/* Check Out Button */}
        <button
          onClick={handleCheckOut}
          disabled={!canCheckOut()}
          className={`p-6 rounded-xl font-semibold text-lg transition-all duration-200 ${
            canCheckOut()
              ? 'bg-red-500 hover:bg-red-600 text-white shadow-lg hover:shadow-xl transform hover:-translate-y-1'
              : 'bg-gray-200 text-gray-500 cursor-not-allowed'
          }`}
        >
          <div className="flex items-center justify-center space-x-2">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            <span>Absen Keluar</span>
          </div>
          <div className="text-sm mt-1 opacity-80">
            {getCheckOutButtonMessage()}
          </div>
        </button>
      </div>

      {/* Attendance History */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Riwayat Absensi</h2>
        
        {attendanceRecords.length > 0 ? (
          <div className="space-y-3">
            {attendanceRecords
              .sort((a, b) => new Date(b.date) - new Date(a.date))
              .map((record) => {
                const recordDate = new Date(record.date);
                const statusInfo = getAttendanceStatus(record.checkIn);
                
                return (
                  <div key={record.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                    <div className="flex-1">
                      <div className="font-medium text-gray-800">
                        {recordDate.toLocaleDateString('id-ID', {
                          weekday: 'long',
                          day: 'numeric',
                          month: 'long',
                          year: 'numeric'
                        })}
                      </div>
                      <div className="text-sm text-gray-600 mt-1">
                        Masuk: {record.checkIn} | Keluar: {record.checkOut || '-'}
                        {record.checkOut && (
                          <span className="ml-2">
                            | Durasi: {calculateWorkDuration(record.checkIn, record.checkOut)}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="text-right">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusInfo.bgColor} ${statusInfo.color}`}>
                        {record.status}
                      </span>
                    </div>
                  </div>
                );
              })}
          </div>
        ) : (
          <div className="text-center py-8 text-gray-400">
            <svg className="w-12 h-12 mx-auto mb-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            <div>Belum ada riwayat absensi</div>
          </div>
        )}
      </div>

      {/* Info Card */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
        <div className="flex items-start space-x-3">
          <svg className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <div className="text-sm text-blue-700">
            <div className="font-medium mb-1">Ketentuan Absensi:</div>
            <ul className="space-y-1 text-xs">
              <li>• <strong>Hari Kerja:</strong> Senin - Jumat</li>
              <li>• <strong>Jam Masuk Standar:</strong> 07:30 WIB</li>
              <li>• <strong>Toleransi Keterlambatan:</strong> 30 menit (sampai 08:00)</li>
              <li>• <strong>Waktu Absen Masuk:</strong> 07:30 - 08:00 WIB</li>
              <li>• <strong>Waktu Absen Keluar:</strong> 16:00 - 18:00 WIB</li>
              <li>• <strong>Status:</strong> Tepat Waktu (≤ 07:30), Toleransi (07:31-08:00), Terlambat (&gt; 08:00)</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

// Main App Component
const KPAttendanceDemo = () => {
  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                Absensi
              </h1>
              <p className="text-gray-600 mt-2">
                Sistem absensi otomatis untuk Kerja Praktek (Senin - Jumat)
              </p>
            </div>
            <div className="text-right">
              <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-blue-400 via-indigo-400 to-purple-400 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <div className="text-sm text-gray-600 mt-2">Mahasiswa KP</div>
            </div>
          </div>
        </div>

        {/* Demo Instructions */}
        <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-6">
          <div className="flex items-start space-x-3">
            <svg className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div className="text-sm text-green-700">
              <div className="font-medium mb-1">Fitur Absensi Terbaru:</div>
              <ul className="space-y-1 text-xs">
                <li>• <strong>Hari Kerja:</strong> Hanya aktif Senin-Jumat</li>
                <li>• <strong>Jam Masuk:</strong> 07:30 dengan toleransi 30 menit (sampai 08:00)</li>
                <li>• <strong>Jam Keluar:</strong> 16:00 - 18:00 WIB</li>
                <li>• <strong>Deteksi Jam Kerja:</strong> Status real-time jam kerja (07:00-18:00)</li>
                <li>• <strong>Validasi Otomatis:</strong> Cek hari dan jam sebelum absen</li>
                <li>• <strong>Status Kehadiran:</strong> Tepat Waktu, Toleransi, atau Terlambat</li>
                <li>• <strong>Pesan Dinamis:</strong> Tombol menampilkan alasan jika tidak bisa digunakan</li>
              </ul>
            </div>
          </div>
        </div>

        {/* AttendanceTab Component */}
        <AttendanceTab />
      </div>
    </div>
  );
};

export default KPAttendanceDemo;