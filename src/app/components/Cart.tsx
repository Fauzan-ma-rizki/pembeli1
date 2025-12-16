import { ShoppingCart, X, Trash2, StickyNote } from 'lucide-react';
import { FoodItem } from './FoodCard';

interface CartItem extends FoodItem {
  quantity: number;
  note?: string;
}

interface CartProps {
  items: CartItem[];
  isOpen: boolean;
  onClose: () => void;
  onRemoveItem: (id: number) => void;
  onCheckout: () => void;
}

export function Cart({ items, isOpen, onClose, onRemoveItem, onCheckout }: CartProps) {
  const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  
  if (!isOpen) return null;
  
  return (
    <>
      <div 
        className="fixed inset-0 bg-black/50 z-40"
        onClick={onClose}
      />
      
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl z-50 flex flex-col">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2">
              <ShoppingCart className="w-6 h-6 text-purple-600" />
              Keranjang Belanja
            </h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto p-6">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-gray-400">
              <ShoppingCart className="w-16 h-16 mb-4" />
              <p>Keranjang masih kosong</p>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div key={item.id} className="flex gap-4 p-4 bg-gray-50 rounded-xl">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <h3 className="text-sm mb-1">{item.name}</h3>
                    <p className="text-purple-600 text-sm mb-2">
                      Rp {item.price.toLocaleString('id-ID')}
                    </p>
                    <p className="text-sm text-gray-600">
                      Jumlah: {item.quantity}
                    </p>
                    {item.note && (
                      <div className="mt-2 flex items-start gap-1 text-xs text-orange-600 bg-orange-50 p-2 rounded">
                        <StickyNote className="w-3 h-3 mt-0.5 flex-shrink-0" />
                        <span>{item.note}</span>
                      </div>
                    )}
                  </div>
                  <button
                    onClick={() => onRemoveItem(item.id)}
                    className="self-start p-2 hover:bg-red-100 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-4 h-4 text-red-500" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
        
        {items.length > 0 && (
          <div className="p-6 border-t border-gray-200 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Total:</span>
              <span className="text-purple-600">
                Rp {total.toLocaleString('id-ID')}
              </span>
            </div>
            <button
              onClick={onCheckout}
              className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-xl transition-colors"
            >
              Checkout
            </button>
          </div>
        )}
      </div>
    </>
  );
}