import React, { useRef } from 'react';

const AkunSayaModal = ({ isOpen, onClose, user, userPhoto, onPhotoUpload }) => {
  const fileInputRef = useRef();
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-blue-700 via-indigo-700 to-purple-800 transition-all duration-300">
      <div className="relative w-full max-w-xs">
        <div className="bg-white/90 rounded-2xl shadow-2xl border border-indigo-200 p-6 pt-8 flex flex-col items-center animate-fadeIn">
          <button onClick={onClose} className="absolute top-3 right-3 text-gray-400 hover:text-indigo-600 text-2xl transition-colors">✕</button>
          <div className="flex flex-col items-center mb-4">
            <div className="w-24 h-24 rounded-full overflow-hidden bg-gradient-to-tr from-blue-400 via-indigo-400 to-purple-400 flex items-center justify-center mb-2 border-4 border-indigo-200 shadow-lg">
              {userPhoto ? (
                <img src={userPhoto} alt="Foto Profil" className="object-cover w-full h-full" />
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="w-14 h-14 text-white/80" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.121 17.804A9 9 0 1112 21a9 9 0 01-6.879-3.196z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
              )}
            </div>
            <input
              type="file"
              accept="image/*"
              onChange={onPhotoUpload}
              ref={fileInputRef}
              className="hidden"
            />
            <button
              onClick={() => fileInputRef.current && fileInputRef.current.click()}
              className="text-xs px-4 py-1.5 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold shadow hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 mt-2"
            >
              Edit Foto
            </button>
          </div>
          <div className="w-full text-center space-y-1 mt-2 mb-2">
            <div className="text-lg font-bold text-indigo-800">{user?.nama}</div>
            <div className="text-xs text-indigo-400">{user?.nim} • {user?.jurusan}</div>
            <div className="text-xs text-indigo-400">{user?.instansi}</div>
            <div className="text-xs text-indigo-400">@{user?.username}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AkunSayaModal;
