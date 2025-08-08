import React, { useState } from 'react';
import { Plus, Edit, Trash2, FileText, Download, Eye } from 'lucide-react';
import JournalDetailModal from '../modal/JournalDetailModal';

const EntriesTab = ({ entries, setIsModalOpen, handleEdit, handleDelete }) => {
  const [selectedEntry, setSelectedEntry] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  return (
    <div className="space-y-6">
      {/* Add Button */}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Jurnal Kegiatan KP</h2>
                 <button
           onClick={() => setIsModalOpen(true)}
           className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-700 hover:from-blue-700 hover:via-indigo-700 hover:to-purple-800 text-white px-4 py-2 rounded-lg flex items-center space-x-2 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 hover:scale-105"
         >
          <Plus className="w-4 h-4" />
          <span>Tambah Kegiatan</span>
        </button>
      </div>

      {/* Entries List */}
      <div className="grid gap-6">
        {entries.map((entry) => (
          <div key={entry.id} className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 p-6 cursor-pointer" onClick={() => {
            setSelectedEntry(entry);
            setShowDetailModal(true);
          }}>
            <div className="flex justify-between items-start mb-4">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h3 className="text-lg font-semibold text-gray-900">{entry.title}</h3>
                                     <span className="px-2 py-1 text-xs font-medium bg-gradient-to-r from-blue-100 to-indigo-100 text-indigo-800 rounded-full">
                    {entry.category}
                  </span>
                </div>
                <p className="text-sm text-gray-600 mb-2">{entry.date}</p>
                <p className="text-gray-700">{entry.description}</p>
              </div>
              <div className="flex space-x-2" onClick={(e) => e.stopPropagation()}>
                <button
                  onClick={() => {
                    setSelectedEntry(entry);
                    setShowDetailModal(true);
                  }}
                  className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-all duration-200"
                  title="Lihat Detail"
                >
                  <Eye className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleEdit(entry)}
                  className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200"
                  title="Edit"
                >
                  <Edit className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDelete(entry.id)}
                  className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all duration-200"
                  title="Hapus"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
            
            {entry.documentation && (
              <div className="mb-4">
                <p className="text-sm font-medium text-gray-700 mb-1">Dokumentasi:</p>
                <p className="text-sm text-gray-600">{entry.documentation}</p>
              </div>
            )}
            
            {entry.files && entry.files.length > 0 && (
              <div>
                <p className="text-sm font-medium text-gray-700 mb-2">File Terlampir:</p>
                <div className="flex flex-wrap gap-2">
                  {entry.files.map((file, index) => (
                    <div key={index} className="flex items-center space-x-1 bg-gray-100 hover:bg-gray-200 px-3 py-1 rounded-md transition-colors duration-200">
                      <FileText className="w-4 h-4 text-gray-500" />
                      <span className="text-sm text-gray-700">{file}</span>
                      <button className="text-gray-400 hover:text-blue-600 transition-colors duration-200">
                        <Download className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Detail Modal */}
      <JournalDetailModal 
        isOpen={showDetailModal}
        entry={selectedEntry}
        onClose={() => {
          setShowDetailModal(false);
          setSelectedEntry(null);
        }}
      />
    </div>
  );
};

export default EntriesTab; 