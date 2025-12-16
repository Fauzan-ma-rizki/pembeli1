import { Store, ShoppingBag, X } from 'lucide-react';

interface DineInTakeAwayModalProps {
  isOpen: boolean;
  onClose: () => void;
  onChooseOrderType: (type: 'dine-in' | 'take-away') => void;
}

export function DineInTakeAwayModal({ isOpen, onClose, onChooseOrderType }: DineInTakeAwayModalProps) {
  if (!isOpen) return null;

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
              <h3>Pilih Tipe Pesanan</h3>
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-sm text-gray-600 mt-2">
              Pilih apakah Anda ingin makan di tempat atau dibungkus
            </p>
          </div>

          {/* Options */}
          <div className="p-6 space-y-4">
            {/* Dine In Option */}
            <button
              onClick={() => onChooseOrderType('dine-in')}
              className="w-full p-6 rounded-xl border-2 border-gray-200 hover:border-purple-600 hover:bg-purple-50 transition-all group"
            >
              <div className="flex items-center gap-4">
                <div className="bg-purple-100 group-hover:bg-purple-600 p-4 rounded-xl transition-colors">
                  <Store className="w-8 h-8 text-purple-600 group-hover:text-white transition-colors" />
                </div>
                <div className="flex-1 text-left">
                  <h4 className="mb-1 group-hover:text-purple-600">Dine In</h4>
                  <p className="text-sm text-gray-600">
                    Makan di tempat dengan nomor meja
                  </p>
                </div>
              </div>
            </button>

            {/* Take Away Option */}
            <button
              onClick={() => onChooseOrderType('take-away')}
              className="w-full p-6 rounded-xl border-2 border-gray-200 hover:border-orange-600 hover:bg-orange-50 transition-all group"
            >
              <div className="flex items-center gap-4">
                <div className="bg-orange-100 group-hover:bg-orange-600 p-4 rounded-xl transition-colors">
                  <ShoppingBag className="w-8 h-8 text-orange-600 group-hover:text-white transition-colors" />
                </div>
                <div className="flex-1 text-left">
                  <h4 className="mb-1 group-hover:text-orange-600">Take Away</h4>
                  <p className="text-sm text-gray-600">
                    Dibungkus untuk dibawa pulang
                  </p>
                </div>
              </div>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}