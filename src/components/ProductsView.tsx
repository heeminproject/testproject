import React, { useState } from 'react';
import { Product, ActiveScreen } from '../types';
import { INITIAL_PRODUCTS } from '../data';

interface ProductsViewProps {
  setActiveScreen: (screen: ActiveScreen) => void;
  setSelectedProductId: (id: string | null) => void;
  addToCart: (product: Product, option?: string) => void;
}

export default function ProductsView({
  setActiveScreen,
  setSelectedProductId,
  addToCart,
}: ProductsViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [addingProductId, setAddingProductId] = useState<string | null>(null);

  const categories = [
    { id: 'all', label: '전체 상품' },
    { id: 'signature', label: '시그니처 (대용량)' },
    { id: 'economy', label: '실속형 (1인용)' },
    { id: 'gift', label: '프리미엄 선물세트' },
  ];

  const filteredProducts =
    selectedCategory === 'all'
      ? INITIAL_PRODUCTS
      : INITIAL_PRODUCTS.filter((p) => p.category === selectedCategory);

  const handleProductClick = (id: string) => {
    setSelectedProductId(id);
    setActiveScreen(ActiveScreen.ProductDetail);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToCart = (e: React.MouseEvent, product: Product) => {
    e.stopPropagation();
    setAddingProductId(product.id);
    addToCart(product, '보통맛'); // Default option
    setTimeout(() => {
      setAddingProductId(null);
    }, 1200);
  };

  return (
    <div className="animate-fadeIn min-h-screen bg-background py-12 md:py-20 font-sans">
      <div className="max-w-container-max mx-auto px-6 md:px-margin-desktop">
        {/* Header Title */}
        <div className="max-w-xl mb-12 md:mb-16">
          <span className="text-primary font-sans font-bold text-xs tracking-widest uppercase block mb-3">
            Pure Taste, Pure Heritage
          </span>
          <h1 className="font-serif text-3xl md:text-[48px] font-bold text-on-surface">상품 컬렉션</h1>
          <p className="mt-4 text-on-surface-variant text-sm md:text-body-md leading-relaxed">
            전통 방식 그대로 12시간 동안 고아내어 속이 편안하고 든든한 다다밀의 하안 어부탕을 세 가지 구성으로 준비했습니다.
          </p>
        </div>

        {/* Categories Tab */}
        <div className="flex flex-wrap gap-2 md:gap-4 border-b border-outline-variant/20 pb-6 mb-12">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-5 py-3 text-xs md:text-sm font-semibold tracking-wide rounded-none transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-primary text-on-primary shadow-sm'
                    : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high border border-outline-variant/10'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {filteredProducts.map((prod) => (
            <div
              key={prod.id}
              onClick={() => handleProductClick(prod.id)}
              className="bg-white border border-outline-variant/20 flex flex-col group h-full shadow-sm hover:shadow-xl transition-all cursor-pointer rounded-sm overflow-hidden"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-surface-container-low">
                <img
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  src={prod.image}
                  alt={prod.name}
                />
                <div className="absolute top-4 left-4 md:top-6 md:left-6">
                  {prod.isBest && (
                    <span className="bg-secondary text-white px-3 py-1 md:px-4 md:py-1.5 font-sans font-semibold text-[10px] md:text-[11px] uppercase tracking-widest rounded-sm shadow-sm">
                      Best Seller
                    </span>
                  )}
                  {prod.category === 'gift' && (
                    <span className="bg-[#c89b5c] text-on-surface px-3 py-1 md:px-4 md:py-1.5 font-sans font-semibold text-[10px] md:text-[11px] uppercase tracking-widest rounded-sm shadow-sm">
                      Premium Gift
                    </span>
                  )}
                </div>
              </div>
              <div className="p-6 md:p-8 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-4">
                  <h4 className="font-serif text-lg md:text-xl font-bold leading-tight mr-2">
                    {prod.name}
                  </h4>
                  <span className="font-serif text-lg md:text-xl font-bold text-primary whitespace-nowrap">
                    {prod.price.toLocaleString()}원
                  </span>
                </div>
                {prod.originalPrice && (
                  <p className="text-xs text-on-surface-variant/60 line-through mb-2 -mt-3">
                    {prod.originalPrice.toLocaleString()}원
                  </p>
                )}
                <p className="font-sans text-xs md:text-sm text-on-surface-variant mb-6 md:mb-8 flex-grow leading-relaxed">
                  {prod.description}
                </p>
                <div className="flex items-center gap-3 text-xs text-on-surface-variant/80 font-semibold mb-6">
                  <span className="flex items-center gap-1 bg-surface-container-low px-2 py-1 rounded-sm">
                    <span className="material-symbols-outlined text-sm">scale</span> {prod.weight}
                  </span>
                  <span className="flex items-center gap-1 bg-surface-container-low px-2 py-1 rounded-sm">
                    <span className="material-symbols-outlined text-sm">ac_unit</span> 냉동 보관
                  </span>
                </div>
                <button
                  onClick={(e) => handleAddToCart(e, prod)}
                  className="w-full py-4 border-2 border-on-surface font-sans font-semibold text-xs md:text-label-md hover:bg-on-surface hover:text-white transition-all flex items-center justify-center gap-3 cursor-pointer mt-auto"
                >
                  <span className="material-symbols-outlined text-lg md:text-xl">
                    {addingProductId === prod.id ? 'check_circle' : 'shopping_cart'}
                  </span>
                  {addingProductId === prod.id ? '장바구니 추가 완료!' : 'Add to Cart'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
