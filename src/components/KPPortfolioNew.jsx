import React, { useState, useEffect } from 'react';
import AuthPage from './auth/AuthPage';
import Header from './layout/Header';
import Navigation from './layout/Navigation';
import DashboardTab from './dashboard/DashboardTab';
import EntriesTab from './entries/EntriesTab';
import AttendanceTab from './attendance/AttendanceTab';

import EntryModal from './modal/EntryModal';
import AkunSayaModal from './modal/AkunSayaModal';
import Swal from 'sweetalert2'; // <-- Import SweetAlert2

const InfoUserModal = ({ isOpen, onClose, user }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
      <div className="bg-white rounded-xl shadow-xl p-6 w-full max-w-xs relative">
        <button onClick={onClose} className="absolute top-2 right-2 text-gray-400 hover:text-gray-700 text-xl">✕</button>
        <div className="flex flex-col items-center mb-4">
          <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-blue-400 via-indigo-400 to-purple-400 flex items-center justify-center mb-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12 text-white/80" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.121 17.804A9 9 0 1112 21a9 9 0 01-6.879-3.196z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
          </div>
        </div>
        <div className="w-full text-center space-y-1 mt-2 mb-2">
          {/* Menggunakan nama field yang sesuai dengan backend */}
          <div className="text-lg font-bold text-indigo-800">{user?.nama_lengkap}</div>
          <div className="text-xs text-indigo-400">{user?.nim} • {user?.jurusan}</div>
          <div className="text-xs text-indigo-400">{user?.instansi_kp}</div>
          <div className="text-xs text-indigo-400">@{user?.username}</div>
        </div>
      </div>
    </div>
  );
};

const KPPortfolioWebsite = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showRegister, setShowRegister] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoginLoading, setIsLoginLoading] = useState(false);
  const [isRegisterLoading, setIsRegisterLoading] = useState(false);
  
  // Login/Register form states
  const [loginForm, setLoginForm] = useState({
    username: '',
    password: ''
  });
  
  const [registerForm, setRegisterForm] = useState({
    nama: '',
    nim: '',
    jurusan: '',
    instansi: '',
    username: '',
    password: '',
    confirmPassword: ''
  });

  // Sample entries
  const [entries, setEntries] = useState([
    {
      id: 1,
      date: '2024-07-15',
      title: 'Orientasi dan Pengenalan Kantor',
      description: 'Mengikuti sesi orientasi dan pengenalan struktur organisasi instansi. Mempelajari visi misi perusahaan, struktur organisasi, dan tata cara kerja di departemen IT.',
      documentation: 'Foto kegiatan orientasi',
      files: ['surat_penugasan.pdf', 'materi_orientasi.pptx'],
      category: 'Orientasi',
      duration: '8 jam',
      supervisor: 'Budi Santoso',
      achievements: ['Memahami struktur organisasi', 'Mengenal tim IT']
    },
    {
      id: 2,
      date: '2024-07-18',
      title: 'Analisis Sistem Informasi',
      description: 'Melakukan analisis terhadap sistem informasi yang sedang berjalan. Mengidentifikasi kelemahan sistem dan memberikan rekomendasi perbaikan.',
      documentation: 'Screenshot sistem, flowchart proses',
      files: ['analisis_sistem.docx', 'flowchart.png'],
      category: 'Analisis',
      duration: '6 jam',
      supervisor: 'Ani Wijaya',
      achievements: ['Membuat flowchart sistem', 'Identifikasi 5 area perbaikan']
    },
    {
      id: 3,
      date: '2024-07-20',
      title: 'Pengembangan Modul Login',
      description: 'Mengembangkan modul authentikasi dan authorization untuk sistem internal perusahaan menggunakan Laravel dan MySQL.',
      documentation: 'Screenshot code, demo aplikasi',
      files: ['login_module.zip', 'database_schema.sql'],
      category: 'Pengembangan',
      duration: '7 jam',
      supervisor: 'Budi Santoso',
      achievements: ['Implementasi JWT Auth', 'Unit testing 95% coverage']
    }
  ]);
  
  const [formData, setFormData] = useState({
    date: '',
    title: '',
    description: '',
    documentation: '',
    category: '',
    files: [],
    duration: '',
    supervisor: '',
    achievements: []
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEntry, setEditingEntry] = useState(null);
  const [isInfoUserOpen, setIsInfoUserOpen] = useState(false);

  // Login handlers
  const handleLoginChange = (e) => {
    const { name, value } = e.target;
    setLoginForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleRegisterChange = (e) => {
    const { name, value } = e.target;
    setRegisterForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoginLoading(true);

    try {
      const response = await fetch('http://localhost:3000/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username: loginForm.username,
          password: loginForm.password,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        Swal.fire({ // <-- Menggunakan Swal untuk notifikasi sukses
          icon: 'success',
          title: 'Login Berhasil!',
          text: 'Anda berhasil masuk ke dashboard.',
          showConfirmButton: false,
          timer: 1500
        });
        localStorage.setItem('token', data.token);

        const loggedInUser = {
          nama_lengkap: loginForm.username,
          nim: 'NIM-Dummy',
          jurusan: 'Jurusan-Dummy',
          instansi_kp: 'Instansi-Dummy',
          username: loginForm.username
        };
        
        setCurrentUser(loggedInUser);
        setIsLoggedIn(true);
        setLoginForm({ username: '', password: '' });
      } else {
        Swal.fire({ // <-- Menggunakan Swal untuk notifikasi gagal
          icon: 'error',
          title: 'Gagal Login',
          text: data.msg || 'Kredensial tidak valid',
        });
      }
    } catch (error) {
      console.error('Error saat login:', error);
      Swal.fire({ // <-- Menggunakan Swal untuk error koneksi
        icon: 'error',
        title: 'Error Koneksi',
        text: 'Koneksi ke server gagal. Pastikan backend berjalan dan CORS sudah diatur.',
      });
    } finally {
      setIsLoginLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setIsRegisterLoading(true);
    
    // Validasi password di sisi frontend
    if (registerForm.password !== registerForm.confirmPassword) {
      Swal.fire({ // <-- Menggunakan Swal untuk validasi password
        icon: 'warning',
        title: 'Validasi Gagal',
        text: 'Password tidak sama!',
      });
      setIsRegisterLoading(false);
      return;
    }
    
    try {
      // Sesuaikan nama field dari frontend ke backend
      const response = await fetch('http://localhost:3000/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          nama_lengkap: registerForm.nama,
          nim: registerForm.nim,
          jurusan: registerForm.jurusan,
          instansi_kp: registerForm.instansi,
          username: registerForm.username,
          password: registerForm.password,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        Swal.fire({ // <-- Menggunakan Swal untuk notifikasi sukses
          icon: 'success',
          title: 'Registrasi Berhasil!',
          text: 'Silakan login dengan akun yang baru Anda buat.',
          showConfirmButton: false,
          timer: 2000
        });
        setShowRegister(false); 
        setRegisterForm({ nama: '', nim: '', jurusan: '', instansi: '', username: '', password: '', confirmPassword: '' });
      } else {
        Swal.fire({ // <-- Menggunakan Swal untuk notifikasi gagal
          icon: 'error',
          title: 'Gagal Mendaftar',
          text: data.msg || 'Terjadi kesalahan saat registrasi',
        });
      }
    } catch (error) {
      console.error('Error saat registrasi:', error);
      Swal.fire({ // <-- Menggunakan Swal untuk error koneksi
        icon: 'error',
        title: 'Error Koneksi',
        text: 'Koneksi ke server gagal. Pastikan backend berjalan dan CORS sudah diatur.',
      });
    } finally {
      setIsRegisterLoading(false);
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentUser(null);
    setActiveTab('dashboard');
    localStorage.removeItem('token'); // Hapus token saat logout
  };

  // Existing handlers for entries
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files);
    setFormData(prev => ({
      ...prev,
      files: [...prev.files, ...files.map(f => f.name)]
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingEntry) {
      setEntries(prev => prev.map(entry => 
        entry.id === editingEntry.id 
          ? { ...formData, id: editingEntry.id }
          : entry
      ));
    } else {
      const newEntry = {
        ...formData,
        id: Date.now()
      };
      setEntries(prev => [...prev, newEntry]);
    }
    
    setFormData({
      date: '',
      title: '',
      description: '',
      documentation: '',
      category: '',
      files: [],
      duration: '',
      supervisor: '',
      achievements: []
    });
    setIsModalOpen(false);
    setEditingEntry(null);
  };

  const handleEdit = (entry) => {
    setFormData(entry);
    setEditingEntry(entry);
    setIsModalOpen(true);
  };

  const handleDelete = (id) => {
    setEntries(prev => prev.filter(entry => entry.id !== id));
  };

  const categories = ['Orientasi', 'Analisis', 'Pengembangan', 'Testing', 'Dokumentasi', 'Presentasi'];

  // Helper functions
  const getDaysFromToday = (dateStr) => {
    const today = new Date();
    const entryDate = new Date(dateStr);
    const diffTime = today - entryDate;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'Hari ini';
    if (diffDays === 1) return 'Kemarin';
    if (diffDays < 7) return `${diffDays} hari lalu`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} minggu lalu`;
    return `${Math.floor(diffDays / 30)} bulan lalu`;
  };

  const getCategoryIcon = (category) => {
    const icons = {
      'Orientasi': '🎯',
      'Analisis': '📊',
      'Pengembangan': '💻',
      'Testing': '🧪',
      'Dokumentasi': '📝',
      'Presentasi': '📽️'
    };
    return icons[category] || '📋';
  };

  const getCategoryColor = (category) => {
    const colors = {
      'Orientasi': 'bg-blue-100 text-blue-800 border-blue-200',
      'Analisis': 'bg-green-100 text-green-800 border-green-200',
      'Pengembangan': 'bg-purple-100 text-purple-800 border-purple-200',
      'Testing': 'bg-orange-100 text-orange-800 border-orange-200',
      'Dokumentasi': 'bg-yellow-100 text-yellow-800 border-yellow-200',
      'Presentasi': 'bg-pink-100 text-pink-800 border-pink-200'
    };
    return colors[category] || 'bg-gray-100 text-gray-800 border-gray-200';
  };

  const handleUserClick = () => setIsInfoUserOpen(true);
  const handleInfoUserClose = () => setIsInfoUserOpen(false);

  // Login/Register Page
  if (!isLoggedIn) {
    return (
      <AuthPage 
        showRegister={showRegister}
        setShowRegister={setShowRegister}
        loginForm={loginForm}
        registerForm={registerForm}
        handleLoginChange={handleLoginChange}
        handleRegisterChange={handleRegisterChange}
        handleLogin={handleLogin}
        handleRegister={handleRegister}
        showPassword={showPassword}
        setShowPassword={setShowPassword}
        showConfirmPassword={showConfirmPassword}
        setShowConfirmPassword={setShowConfirmPassword}
        isLoginLoading={isLoginLoading}
        isRegisterLoading={isRegisterLoading}
      />
    );
  }

  // Main Application (after login)
  return (
    <div className="min-h-screen bg-gray-50">
      <Header currentUser={currentUser} handleLogout={handleLogout} onUserClick={handleUserClick} />
      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />

      <div className="container mx-auto px-6 py-8">
        {/* Dashboard Tab */}
        {activeTab === 'dashboard' && (
          <DashboardTab 
            entries={entries}
            setActiveTab={setActiveTab}
            handleEdit={handleEdit}
            getDaysFromToday={getDaysFromToday}
            getCategoryIcon={getCategoryIcon}
            getCategoryColor={getCategoryColor}
          />
        )}

        {/* Entries Tab */}
        {activeTab === 'entries' && (
          <EntriesTab 
            entries={entries}
            setIsModalOpen={setIsModalOpen}
            handleEdit={handleEdit}
            handleDelete={handleDelete}
          />
        )}

        {/* Attendance Tab */}
        {activeTab === 'attendance' && (
          <AttendanceTab />
        )}
      </div>

      {/* Modal Form */}
      <EntryModal 
        isModalOpen={isModalOpen}
        editingEntry={editingEntry}
        formData={formData}
        handleInputChange={handleInputChange}
        handleFileUpload={handleFileUpload}
        handleSubmit={handleSubmit}
        setIsModalOpen={setIsModalOpen}
        setEditingEntry={setEditingEntry}
        setFormData={setFormData}
        categories={categories}
      />
      <InfoUserModal isOpen={isInfoUserOpen} onClose={handleInfoUserClose} user={currentUser} />
    </div>
  );
};

export default KPPortfolioWebsite;
