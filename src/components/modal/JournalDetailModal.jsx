import React from 'react';
import { X, Calendar, Clock, User, FileText, Download, Award, MapPin } from 'lucide-react';

const JournalDetailModal = ({ isOpen, entry, onClose }) => {
  if (!isOpen || !entry) return null;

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

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex justify-between items-start p-6 border-b border-gray-200">
          <div className="flex-1">
            <div className="flex items-center space-x-3 mb-2">
              <span className="text-2xl">{getCategoryIcon(entry.category)}</span>
              <h2 className="text-2xl font-bold text-gray-900">{entry.title}</h2>
            </div>
            <div className="flex items-center space-x-2">
              <span className={`px-3 py-1 text-sm font-medium rounded-full border ${getCategoryColor(entry.category)}`}>
                {entry.category}
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-all duration-200"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Basic Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Calendar className="w-5 h-5 text-gray-500" />
                <div>
                  <p className="text-sm text-gray-600">Tanggal</p>
                  <p className="font-medium text-gray-900">{entry.date}</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Clock className="w-5 h-5 text-gray-500" />
                <div>
                  <p className="text-sm text-gray-600">Durasi</p>
                  <p className="font-medium text-gray-900">{entry.duration}</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <User className="w-5 h-5 text-gray-500" />
                <div>
                  <p className="text-sm text-gray-600">Pembimbing</p>
                  <p className="font-medium text-gray-900">{entry.supervisor}</p>
                </div>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <MapPin className="w-5 h-5 text-gray-500" />
                <div>
                  <p className="text-sm text-gray-600">Lokasi</p>
                  <p className="font-medium text-gray-900">Kantor Pusat PT Technology Indonesia</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Award className="w-5 h-5 text-gray-500" />
                <div>
                  <p className="text-sm text-gray-600">Status</p>
                  <p className="font-medium text-green-600">Selesai</p>
                </div>
              </div>
            </div>
          </div>

          {/* Description */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Deskripsi Kegiatan</h3>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-gray-700 leading-relaxed">{entry.description}</p>
            </div>
          </div>

          {/* Documentation */}
          {entry.documentation && (
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Dokumentasi</h3>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-gray-700">{entry.documentation}</p>
              </div>
            </div>
          )}

          {/* Achievements */}
          {entry.achievements && entry.achievements.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Pencapaian</h3>
              <div className="space-y-2">
                {entry.achievements.map((achievement, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-gray-700">{achievement}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Files */}
          {entry.files && entry.files.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">File Terlampir</h3>
              <div className="grid gap-3">
                {entry.files.map((file, index) => (
                  <div key={index} className="flex items-center justify-between bg-gray-50 p-3 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <FileText className="w-5 h-5 text-gray-500" />
                      <span className="text-gray-700">{file}</span>
                    </div>
                    <button className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200">
                      <Download className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Skills Learned */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Keterampilan yang Dipelajari</h3>
            <div className="flex flex-wrap gap-2">
              {entry.category === 'Orientasi' && (
                <>
                  <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">Struktur Organisasi</span>
                  <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">Kebijakan Perusahaan</span>
                  <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">Tim Building</span>
                </>
              )}
              {entry.category === 'Analisis' && (
                <>
                  <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">System Analysis</span>
                  <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">Flowchart Design</span>
                  <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">Requirement Gathering</span>
                </>
              )}
              {entry.category === 'Pengembangan' && (
                <>
                  <span className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm">Laravel Framework</span>
                  <span className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm">MySQL Database</span>
                  <span className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm">JWT Authentication</span>
                  <span className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm">Unit Testing</span>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end space-x-3 p-6 border-t border-gray-200">
          <button
            onClick={onClose}
            className="px-6 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors duration-200"
          >
            Tutup
          </button>
          <button className="px-6 py-2 bg-blue-600 text-white hover:bg-blue-700 rounded-lg transition-colors duration-200">
            Edit Entry
          </button>
        </div>
      </div>
    </div>
  );
};

export default JournalDetailModal; 