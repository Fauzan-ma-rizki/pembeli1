import { useState } from "react";
import { ShoppingCart, Utensils, Search } from "lucide-react";
import { FoodCard, FoodItem } from "./components/FoodCard";
import { Cart } from "./components/Cart";
import { CategoryFilter } from "./components/CategoryFilter";
import { PaymentModal } from "./components/PaymentModal";
import { OrderSuccess } from "./components/OrderSuccess";
import { NoteModal } from "./components/NoteModal";
import { DineInTakeAwayModal } from "./components/DineInTakeAwayModal";
import { TableNumberModal } from "./components/TableNumberModal";
import { toast } from "sonner";
import { Toaster } from "sonner";

const foodItems: FoodItem[] = [
  {
    id: 1,
    name: "Nasi Goreng Special",
    price: 15000,
    image:
      "https://images.unsplash.com/photo-1680674814945-7945d913319c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRvbmVzaWFuJTIwZm9vZCUyMG5hc2klMjBnb3Jlbmd8ZW58MXx8fHwxNzY1ODc2MDcwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Makanan Berat",
    description:
      "Nasi goreng dengan telur, ayam, dan sayuran segar",
  },
  {
    id: 2,
    name: "Ayam Goreng Crispy",
    price: 18000,
    image:
      "https://images.unsplash.com/photo-1672856399624-61b47d70d339?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmllZCUyMGNoaWNrZW4lMjBjcmlzcHl8ZW58MXx8fHwxNzY1ODAxNTI1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Makanan Berat",
    description: "Ayam goreng renyah dengan bumbu spesial",
  },
  {
    id: 3,
    name: "Mie Goreng Pedas",
    price: 12000,
    image:
      "https://images.unsplash.com/photo-1680675494363-75bbf9838a09?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWUlMjBnb3JlbmclMjBub29kbGVzfGVufDF8fHx8MTc2NTg1NjIwOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Makanan Berat",
    description:
      "Mie goreng dengan level kepedasan yang bisa disesuaikan",
  },
  {
    id: 4,
    name: "Bakso Komplit",
    price: 13000,
    image:
      "https://images.unsplash.com/photo-1722239312531-486bbfd50f18?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYWtzbyUyMG1lYXRiYWxsJTIwc291cHxlbnwxfHx8fDE3NjU4Nzg0MjZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Makanan Berat",
    description: "Bakso sapi dengan mie, tahu, dan pangsit",
  },
  {
    id: 5,
    name: "Sate Ayam",
    price: 16000,
    image:
      "https://images.unsplash.com/photo-1744175331258-f4758acce6ca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYXRlJTIwc2F0YXklMjBza2V3ZXJzfGVufDF8fHx8MTc2NTg3MDExOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Makanan Ringan",
    description: "10 tusuk sate ayam dengan bumbu kacang",
  },
  {
    id: 6,
    name: "Gado-Gado",
    price: 10000,
    image:
      "https://images.unsplash.com/photo-1707269561481-a4a0370a980a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYWRvJTIwZ2FkbyUyMHNhbGFkfGVufDF8fHx8MTc2NTg3MDExOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Makanan Ringan",
    description:
      "Salad sayuran dengan saus kacang khas Indonesia",
  },
  {
    id: 7,
    name: "Nasihuy",
    price: 5000,
    image:
      "https://images.unsplash.com/photo-1743674452796-ad8d0cf38005?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aGl0ZSUyMHJpY2UlMjBib3dsfGVufDF8fHx8MTc2NTgzNTc5OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Makanan Ringan",
    description:
      "Nasi putih tambahan untuk melengkapi lauk favorit",
  },
  {
    id: 8,
    name: "Jus Buah Segar",
    price: 8000,
    image:
      "https://images.unsplash.com/photo-1666181898487-c57bf1da263f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMGp1aWNlJTIwZHJpbmtzfGVufDF8fHx8MTc2NTg4MzkxM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Minuman",
    description:
      "Pilihan jus: jeruk, mangga, alpukat, atau strawberry",
    allowNote: true,
  },
  {
    id: 9,
    name: "Kopi Susu",
    price: 7000,
    image:
      "https://images.unsplash.com/photo-1611564494260-6f21b80af7ea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBsYXR0ZXxlbnwxfHx8fDE3NjU4MTI4MzF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Minuman",
    description: "Kopi susu dingin yang creamy dan nikmat",
  },
  {
    id: 10,
    name: "Es Teh Manis",
    price: 4000,
    image:
      "https://images.unsplash.com/photo-1689861858317-902f3bc9071a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWElMjBkcmluayUyMGdsYXNzfGVufDF8fHx8MTc2NTg4MzkxOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Minuman",
    description: "Teh manis segar untuk menemani makan",
  },
  {
    id: 11,
    name: "Soto Ayam",
    price: 14000,
    image:
      "https://images.unsplash.com/photo-1572656631137-7935297eff55?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb3RvJTIwaW5kb25lc2lhbiUyMHNvdXB8ZW58MXx8fHwxNzY1ODAxNTIwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Makanan Berat",
    description:
      "Soto ayam kuning dengan telur, soun, dan sayuran",
  },
  {
    id: 12,
    name: "Chicken Katsu",
    price: 20000,
    image:
      "https://i.pinimg.com/originals/02/04/28/02042807ca6d023d652fcf3877d35b21.jpg",
    category: "Makanan Berat",
    description:
      "Chicken katsu crispy dengan nasi dan saus spesial",
  },
  {
    id: 13,
    name: "Air Mineral",
    price: 3000,
    image:
      "https://images.unsplash.com/photo-1556955827-2c81793a34da?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib3R0bGVkJTIwd2F0ZXIlMjBkcmlua3xlbnwxfHx8fDE3NjU4ODQ2Nzd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Minuman Kemasan",
    description: "Air mineral 600ml",
  },
  {
    id: 14,
    name: "Teh Pucuk",
    price: 4000,
    image:
      "https://cdn1.productnation.co/stg/sites/5/5f9a8afd6cd2b.jpeg",
    category: "Minuman Kemasan",
    description: "Teh melati dalam kemasan botol",
  },
  {
    id: 15,
    name: "Teh Kotak",
    price: 4000,
    image:
      "https://grandlagunashop.com/wp-content/uploads/ULTRA-TEH-KOTAK-300ML.jpg",
    category: "Minuman Kemasan",
    description: "Teh jasmine dalam kemasan kotak",
  },
  {
    id: 16,
    name: "Pocari Sweat",
    price: 6000,
    image:
      "https://1.bp.blogspot.com/-nW-_g1-7VkU/UKfk8vsZ06I/AAAAAAAAAB8/pvljzrE-1Dw/s1600/Pocari+Sweat.jpg",
    category: "Minuman Kemasan",
    description: "Minuman isotonik untuk mengembalikan energi",
  },
  {
    id: 17,
    name: "Teh Botol Sosro",
    price: 4000,
    image:
      "https://www.pinterpolitik.com/wp-content/uploads/2023/10/teh-botol-sosro.jpg",
    category: "Minuman Kemasan",
    description: "Teh asli dalam kemasan botol",
  },
  {
    id: 18,
    name: "Kentang Goreng",
    price: 10000,
    image:
      "https://asset-a.grid.id/crop/0x0:0x0/x/photo/2023/02/04/cara-membuat-kentang-goreng-reny-20230204071836.jpg",
    category: "Makanan Ringan",
    description: "Kentang goreng crispy dengan bumbu pilihan",
  },
];

export default function App() {
  const [cart, setCart] = useState<Record<number, number>>({});
  const [cartNotes, setCartNotes] = useState<Record<number, string>>({});
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [searchQuery, setSearchQuery] = useState("");
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [isDineInTakeAwayModalOpen, setIsDineInTakeAwayModalOpen] =
    useState(false);
  const [isTableNumberModalOpen, setIsTableNumberModalOpen] = useState(false);
  const [orderType, setOrderType] = useState<"dine-in" | "take-away" | null>(
    null,
  );
  const [tableNumber, setTableNumber] = useState<string>("");
  const [noteModal, setNoteModal] = useState<{
    isOpen: boolean;
    itemId: number | null;
  }>({
    isOpen: false,
    itemId: null,
  });
  const [orderSuccess, setOrderSuccess] = useState<{
    orderNumber: string;
    paymentMethod: string;
  } | null>(null);

  const categories = Array.from(
    new Set(foodItems.map((item) => item.category)),
  );

  const filteredItems = foodItems.filter((item) => {
    const matchesCategory =
      selectedCategory === "Semua" || item.category === selectedCategory;
    const matchesSearch = item.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const cartItems = foodItems
    .filter((item) => cart[item.id] > 0)
    .map((item) => ({
      ...item,
      quantity: cart[item.id],
      note: cartNotes[item.id],
    }));

  const totalItems = Object.values(cart).reduce((sum, qty) => sum + qty, 0);

  const handleAddToCart = (id: number) => {
    setCart((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
    toast.success("Ditambahkan ke keranjang");
  };

  const handleRemoveFromCart = (id: number) => {
    setCart((prev) => {
      const newCart = { ...prev };
      if (newCart[id] > 1) {
        newCart[id]--;
      } else {
        delete newCart[id];
      }
      return newCart;
    });
  };

  const handleRemoveItemFromCart = (id: number) => {
    setCart((prev) => {
      const newCart = { ...prev };
      delete newCart[id];
      return newCart;
    });
    setCartNotes((prev) => {
      const newNotes = { ...prev };
      delete newNotes[id];
      return newNotes;
    });
    toast.success("Item dihapus dari keranjang");
  };

  const handleOpenNoteModal = (id: number) => {
    setNoteModal({ isOpen: true, itemId: id });
  };

  const handleCloseNoteModal = () => {
    setNoteModal({ isOpen: false, itemId: null });
  };

  const handleSaveNote = (note: string) => {
    if (noteModal.itemId !== null) {
      setCartNotes((prev) => ({
        ...prev,
        [noteModal.itemId!]: note,
      }));
      toast.success("Catatan tersimpan");
    }
  };

  const handleCheckout = () => {
    setIsCartOpen(false);
    setIsDineInTakeAwayModalOpen(true);
  };

  const handleSelectOrderType = (type: "dine-in" | "take-away") => {
    setOrderType(type);
    setIsDineInTakeAwayModalOpen(false);

    if (type === "dine-in") {
      setIsTableNumberModalOpen(true);
    } else {
      setIsPaymentModalOpen(true);
    }
  };

  const handleSetTableNumber = (number: string) => {
    setTableNumber(number);
    setIsTableNumberModalOpen(false);
    setIsPaymentModalOpen(true);
  };

  const handlePaymentSuccess = (
    orderNumber: string,
    paymentMethod: string,
  ) => {
    setIsPaymentModalOpen(false);
    setOrderSuccess({ orderNumber, paymentMethod });
    toast.success(
      "Pembayaran berhasil! Silakan ambil pesanan Anda.",
    );
  };

  const handleCloseOrderSuccess = () => {
    setOrderSuccess(null);
    setCart({});
    setCartNotes({});
    setOrderType(null);
    setTableNumber("");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      <Toaster position="top-center" richColors />

      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md sticky top-0 z-30 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-purple-600 to-pink-600 p-3 rounded-xl">
                <Utensils className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-purple-900">
                  Taste Your Food
                </h1>
                <p className="text-sm text-gray-600">
                  Kantin Mahasiswa #1
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsCartOpen(true)}
              className="relative bg-purple-600 hover:bg-purple-700 text-white p-3 rounded-xl transition-colors"
            >
              <ShoppingCart className="w-6 h-6" />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-pink-500 text-white text-xs w-6 h-6 rounded-full flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-12">
        <div className="text-center mb-8">
          <h2 className="text-purple-900 mb-4">
            Pesan Makanan Favoritmu Sekarang! 🍽️
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Nikmati berbagai pilihan makanan lezat dengan harga
            terjangkau untuk mahasiswa. Bayar online, langsung
            ambil!
          </p>
        </div>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-8">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Cari makanan atau minuman..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-xl bg-white shadow-md focus:outline-none focus:ring-2 focus:ring-purple-600"
            />
          </div>
        </div>

        {/* Category Filter */}
        <div className="mb-8">
          <CategoryFilter
            categories={categories}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />
        </div>

        {/* Food Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredItems.map((item) => (
            <FoodCard
              key={item.id}
              item={item}
              quantity={cart[item.id] || 0}
              onAdd={() => handleAddToCart(item.id)}
              onRemove={() => handleRemoveFromCart(item.id)}
              onOpenNote={() => handleOpenNoteModal(item.id)}
              hasNote={!!cartNotes[item.id]}
            />
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            <p>Tidak ada makanan yang ditemukan</p>
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="bg-white/80 backdrop-blur-md mt-16 py-8">
        <div className="container mx-auto px-4 text-center text-gray-600">
          <p>
            © 2025 Taste Your Food - Kantin Mahasiswa Terbaik
          </p>
          <p className="text-sm mt-2">
            Buka Setiap Hari: 07:00 - 16:00 WIB
          </p>
        </div>
      </footer>

      {/* Cart Sidebar */}
      <Cart
        items={cartItems}
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onRemoveItem={handleRemoveItemFromCart}
        onCheckout={handleCheckout}
      />

      {/* Payment Modal */}
      <PaymentModal
        isOpen={isPaymentModalOpen}
        onClose={() => setIsPaymentModalOpen(false)}
        total={cartItems.reduce(
          (sum, item) => sum + item.price * item.quantity,
          0,
        )}
        onPaymentSuccess={handlePaymentSuccess}
      />

      {/* Order Success Modal */}
      {orderSuccess && (
        <OrderSuccess
          isOpen={true}
          orderNumber={orderSuccess.orderNumber}
          paymentMethod={orderSuccess.paymentMethod}
          orderType={orderType || undefined}
          tableNumber={tableNumber || undefined}
          items={cartItems}
          total={cartItems.reduce(
            (sum, item) => sum + item.price * item.quantity,
            0,
          )}
          onClose={handleCloseOrderSuccess}
        />
      )}

      {/* Note Modal */}
      {noteModal.itemId !== null && (
        <NoteModal
          isOpen={noteModal.isOpen}
          itemName={
            foodItems.find((item) => item.id === noteModal.itemId)?.name || ""
          }
          onClose={handleCloseNoteModal}
          onSubmit={handleSaveNote}
          currentNote={cartNotes[noteModal.itemId] || ""}
        />
      )}

      {/* Dine In / Take Away Modal */}
      <DineInTakeAwayModal
        isOpen={isDineInTakeAwayModalOpen}
        onClose={() => setIsDineInTakeAwayModalOpen(false)}
        onChooseOrderType={handleSelectOrderType}
      />

      {/* Table Number Modal */}
      <TableNumberModal
        isOpen={isTableNumberModalOpen}
        onClose={() => setIsTableNumberModalOpen(false)}
        onSetTableNumber={handleSetTableNumber}
      />
    </div>
  );
}