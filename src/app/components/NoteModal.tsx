import { X, StickyNote } from 'lucide-react';
import { useState } from 'react';

interface NoteModalProps {
  isOpen: boolean;
  itemName: string;
  onClose: () => void;
  onSubmit: (note: string) => void;
  currentNote?: string;
}

export function NoteModal({ isOpen, itemName, onClose, onSubmit, currentNote = '' }: NoteModalProps) {
  const [note, setNote] = useState(currentNote);

  if (!isOpen) return null;

  const handleSubmit = () => {
    onSubmit(note);
    setNote('');
    onClose();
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
                <StickyNote className="w-5 h-5 text-purple-600" />
                Tambah Catatan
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
              <p className="text-sm text-gray-600 mb-2">Untuk: <span className="text-gray-900">{itemName}</span></p>
              <p className="text-sm text-gray-500 mb-4">
                Contoh: Jus Mangga, Jus Jeruk, Jus Alpukat, dll.
              </p>
            </div>

            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Tulis catatan di sini..."
              className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:outline-none focus:border-purple-600 resize-none"
              rows={4}
              autoFocus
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
                className="flex-1 bg-purple-600 hover:bg-purple-700 text-white px-4 py-3 rounded-xl transition-colors"
              >
                Simpan
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
