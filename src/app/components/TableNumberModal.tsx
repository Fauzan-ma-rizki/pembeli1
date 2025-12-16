import { X, Hash } from 'lucide-react';
import { useState } from 'react';

interface TableNumberModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSetTableNumber: (tableNumber: string) => void;
}

export function TableNumberModal({ isOpen, onClose, onSetTableNumber }: TableNumberModalProps) {
  const [tableNumber, setTableNumber] = useState('');

  if (!isOpen) return null;

  const handleSubmit = () => {
    if (tableNumber.trim()) {
      onSetTableNumber(tableNumber);
      setTableNumber('');
    }
  };

  return (
    <>
      <div 
        className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <div 
          className="bg-white rounded-2xl max-w-md w-full"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h3 className="flex items-center gap-2">
                <Hash className="w-5 h-5 text-purple-600" />
                Nomor Meja
              </h3>
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="p-6 space-y-4">
            <div>
              <p className="text-sm text-gray-600 mb-4">
                Masukkan nomor meja Anda untuk pesanan dine-in
              </p>
            </div>

            <input
              type="text"
              value={tableNumber}
              onChange={(e) => setTableNumber(e.target.value)}
              placeholder="Contoh: 5, A3, dll."
              className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:outline-none focus:border-purple-600"
              autoFocus
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  handleSubmit();
                }
              }}
            />

            <div className="flex gap-3">
              <button
                onClick={onClose}
                className="flex-1 px-4 py-3 rounded-xl border-2 border-gray-200 hover:bg-gray-50 transition-colors"
              >
                Batal
              </button>
              <button
                onClick={handleSubmit}
                disabled={!tableNumber.trim()}
                className="flex-1 bg-purple-600 hover:bg-purple-700 text-white px-4 py-3 rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Lanjutkan
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}