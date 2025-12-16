import { Check, Clock, MapPin, Receipt, StickyNote, Store, ShoppingBag } from 'lucide-react';
import { FoodItem } from './FoodCard';

interface OrderSuccessProps {
  isOpen: boolean;
  orderNumber: string;
  paymentMethod: string;
  orderType?: 'dine-in' | 'take-away';
  tableNumber?: string;
  items: Array<FoodItem & { quantity: number; note?: string }>;
  total: number;
  onClose: () => void;
}

export function OrderSuccess({ 
  isOpen, 
  orderNumber, 
  paymentMethod, 
  orderType,
  tableNumber,
  items, 
  total,
  onClose 
}: OrderSuccessProps) {
  if (!isOpen) return null;

  const estimatedTime = 15; // minutes

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        {/* Success Header */}
        <div className="bg-gradient-to-br from-green-500 to-emerald-600 text-white p-8 text-center">
          <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-4">
            <Check className="w-12 h-12 text-green-500" />
          </div>
          <h2 className="mb-2">Pembayaran Berhasil!</h2>
          <p className="text-green-100">Pesanan Anda sedang diproses</p>
        </div>

        {/* Order Details */}
        <div className="p-6 space-y-6">
          {/* Order Number */}
          <div className="bg-purple-50 p-4 rounded-xl text-center border-2 border-dashed border-purple-200">
            <p className="text-sm text-gray-600 mb-1">Nomor Pesanan</p>
            <p className="text-2xl text-purple-600">{orderNumber}</p>
            <p className="text-xs text-gray-500 mt-2">
              Tunjukkan nomor ini saat mengambil pesanan
            </p>
          </div>

          {/* Payment Method */}
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
            <span className="text-gray-600">Dibayar dengan</span>
            <span>{paymentMethod}</span>
          </div>

          {/* Order Type */}
          {orderType && (
            <div className={`flex items-center gap-4 p-4 rounded-xl ${
              orderType === 'dine-in' ? 'bg-purple-50' : 'bg-orange-50'
            }`}>
              <div className={`p-3 rounded-lg text-white ${
                orderType === 'dine-in' ? 'bg-purple-500' : 'bg-orange-500'
              }`}>
                {orderType === 'dine-in' ? (
                  <Store className="w-6 h-6" />
                ) : (
                  <ShoppingBag className="w-6 h-6" />
                )}
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-600">Tipe Pesanan</p>
                <p className={orderType === 'dine-in' ? 'text-purple-600' : 'text-orange-600'}>
                  {orderType === 'dine-in' ? 'Dine In' : 'Take Away'}
                  {orderType === 'dine-in' && tableNumber && (
                    <span className="ml-2">- Meja {tableNumber}</span>
                  )}
                </p>
              </div>
            </div>
          )}

          {/* Estimated Time */}
          <div className="flex items-center gap-4 p-4 bg-blue-50 rounded-xl">
            <div className="bg-blue-500 p-3 rounded-lg text-white">
              <Clock className="w-6 h-6" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-gray-600">Estimasi Waktu</p>
              <p className="text-blue-600">{estimatedTime} menit</p>
            </div>
          </div>

          {/* Pickup Location */}
          <div className="flex items-center gap-4 p-4 bg-orange-50 rounded-xl">
            <div className="bg-orange-500 p-3 rounded-lg text-white">
              <MapPin className="w-6 h-6" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-gray-600">Lokasi Pengambilan</p>
              <p className="text-orange-600">Kantin Taste Your Food</p>
            </div>
          </div>

          {/* Order Items */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-gray-700">
              <Receipt className="w-5 h-5" />
              <span>Detail Pesanan</span>
            </div>
            <div className="space-y-2">
              {items.map((item) => (
                <div key={item.id}>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">
                      {item.quantity}x {item.name}
                    </span>
                    <span className="text-gray-900">
                      Rp {(item.price * item.quantity).toLocaleString('id-ID')}
                    </span>
                  </div>
                  {item.note && (
                    <div className="flex items-start gap-1 text-xs text-orange-600 mt-1 ml-4">
                      <StickyNote className="w-3 h-3 mt-0.5 flex-shrink-0" />
                      <span>{item.note}</span>
                    </div>
                  )}
                </div>
              ))}
              <div className="border-t border-gray-200 pt-2 mt-2">
                <div className="flex justify-between">
                  <span>Total</span>
                  <span className="text-purple-600">
                    Rp {total.toLocaleString('id-ID')}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Close Button */}
          <button
            onClick={onClose}
            className="w-full bg-purple-600 hover:bg-purple-700 text-white py-4 rounded-xl transition-colors"
          >
            Kembali ke Beranda
          </button>

          <p className="text-xs text-gray-500 text-center">
            Anda akan menerima notifikasi saat pesanan siap diambil
          </p>
        </div>
      </div>
    </div>
  );
}