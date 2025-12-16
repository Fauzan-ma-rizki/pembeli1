import { Plus, Minus, StickyNote } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export interface FoodItem {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
  description: string;
  allowNote?: boolean;
}

interface FoodCardProps {
  item: FoodItem;
  quantity: number;
  onAdd: () => void;
  onRemove: () => void;
  onOpenNote?: () => void;
  hasNote?: boolean;
}

export function FoodCard({ item, quantity, onAdd, onRemove, onOpenNote, hasNote }: FoodCardProps) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
      <div className="relative h-48 overflow-hidden">
        <ImageWithFallback
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-3 right-3 bg-purple-600 text-white px-3 py-1 rounded-full text-sm">
          {item.category}
        </div>
        {item.allowNote && (
          <div className="absolute top-3 left-3 bg-orange-500 text-white px-3 py-1 rounded-full text-xs flex items-center gap-1">
            <StickyNote className="w-3 h-3" />
            Bisa tambah catatan
          </div>
        )}
      </div>
      
      <div className="p-5">
        <h3 className="mb-2">{item.name}</h3>
        <p className="text-gray-600 text-sm mb-4">{item.description}</p>
        
        <div className="flex items-center justify-between">
          <span className="text-purple-600">
            Rp {item.price.toLocaleString('id-ID')}
          </span>
          
          {quantity === 0 ? (
            <button
              onClick={onAdd}
              className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg transition-colors flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Tambah
            </button>
          ) : (
            <div className="flex items-center gap-3">
              <button
                onClick={onRemove}
                className="bg-gray-200 hover:bg-gray-300 p-2 rounded-lg transition-colors"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="min-w-[24px] text-center">{quantity}</span>
              <button
                onClick={onAdd}
                className="bg-purple-600 hover:bg-purple-700 text-white p-2 rounded-lg transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
        
        {item.allowNote && quantity > 0 && (
          <button
            onClick={onOpenNote}
            className={`w-full mt-3 px-4 py-2 rounded-lg transition-colors flex items-center justify-center gap-2 text-sm ${
              hasNote 
                ? 'bg-orange-100 text-orange-700 border-2 border-orange-300' 
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <StickyNote className="w-4 h-4" />
            {hasNote ? 'Ubah Catatan' : 'Tambah Catatan'}
          </button>
        )}
      </div>
    </div>
  );
}