import { X, CreditCard, Smartphone, QrCode, Wallet } from 'lucide-react';
import { useState } from 'react';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  total: number;
  orderType?: 'dine-in' | 'take-away';
  tableNumber?: string;
  onPaymentSuccess: (orderNumber: string, paymentMethod: string) => void;
}

type PaymentMethod = 'gopay' | 'ovo' | 'dana' | 'qris' | 'shopeepay';

const paymentMethods = [
  { id: 'gopay' as PaymentMethod, name: 'GoPay', icon: Smartphone, color: 'bg-green-500' },
  { id: 'ovo' as PaymentMethod, name: 'OVO', icon: Wallet, color: 'bg-purple-500' },
  { id: 'dana' as PaymentMethod, name: 'DANA', icon: Wallet, color: 'bg-blue-500' },
  { id: 'shopeepay' as PaymentMethod, name: 'ShopeePay', icon: Wallet, color: 'bg-orange-500' },
  { id: 'qris' as PaymentMethod, name: 'QRIS', icon: QrCode, color: 'bg-red-500' },
];

export function PaymentModal({ isOpen, onClose, total, orderType, tableNumber, onPaymentSuccess }: PaymentModalProps) {
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod | null>(null);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  if (!isOpen) return null;

  const handlePayment = () => {
    if (!selectedMethod) return;
    
    setIsProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      const orderNumber = `TYF${Date.now().toString().slice(-8)}`;
      onPaymentSuccess(orderNumber, paymentMethods.find(m => m.id === selectedMethod)?.name || '');
      setIsProcessing(false);
      setSelectedMethod(null);
      setPhoneNumber('');
    }, 2000);
  };

  return (
    <>
      <div 
        className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <div 
          className="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-2">
                <CreditCard className="w-6 h-6 text-purple-600" />
                Pilih Metode Pembayaran
              </h2>
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="p-6 space-y-6">
            {/* Total */}
            <div className="bg-gradient-to-br from-purple-600 to-pink-600 text-white p-6 rounded-xl">
              <p className="text-sm opacity-90 mb-1">Total Pembayaran</p>
              <p className="text-3xl">Rp {total.toLocaleString('id-ID')}</p>
            </div>

            {/* Payment Methods */}
            <div className="space-y-3">
              <p className="text-sm text-gray-600">Pilih E-Wallet atau QRIS</p>
              {paymentMethods.map((method) => {
                const Icon = method.icon;
                return (
                  <button
                    key={method.id}
                    onClick={() => setSelectedMethod(method.id)}
                    className={`w-full p-4 rounded-xl border-2 transition-all flex items-center gap-4 ${
                      selectedMethod === method.id
                        ? 'border-purple-600 bg-purple-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className={`${method.color} p-3 rounded-lg text-white`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="flex-1 text-left">{method.name}</span>
                    <div className={`w-5 h-5 rounded-full border-2 transition-all ${
                      selectedMethod === method.id
                        ? 'border-purple-600 bg-purple-600'
                        : 'border-gray-300'
                    }`}>
                      {selectedMethod === method.id && (
                        <div className="w-full h-full flex items-center justify-center">
                          <div className="w-2 h-2 bg-white rounded-full" />
                        </div>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Phone Number Input (for e-wallets) */}
            {selectedMethod && selectedMethod !== 'qris' && (
              <div className="space-y-2">
                <label className="text-sm text-gray-600">
                  Nomor {paymentMethods.find(m => m.id === selectedMethod)?.name}
                </label>
                <input
                  type="tel"
                  placeholder="08xxxxxxxxxx"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:outline-none focus:border-purple-600"
                />
              </div>
            )}

            {/* QRIS Info */}
            {selectedMethod === 'qris' && (
              <div className="bg-gray-50 p-4 rounded-xl text-center">
                <QrCode className="w-32 h-32 mx-auto mb-4 text-gray-400" />
                <p className="text-sm text-gray-600">
                  Scan QR Code akan muncul setelah konfirmasi
                </p>
              </div>
            )}

            {/* Pay Button */}
            <button
              onClick={handlePayment}
              disabled={!selectedMethod || (selectedMethod !== 'qris' && !phoneNumber) || isProcessing}
              className="w-full bg-purple-600 hover:bg-purple-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white py-4 rounded-xl transition-colors"
            >
              {isProcessing ? (
                <span className="flex items-center justify-center gap-2">
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Memproses...
                </span>
              ) : (
                'Bayar Sekarang'
              )}
            </button>

            <p className="text-xs text-gray-500 text-center">
              Pembayaran aman dan terenkripsi. Pesanan akan langsung diproses setelah pembayaran berhasil.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}