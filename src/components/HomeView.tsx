import React, { useState } from 'react';
import { Product, ActiveScreen } from '../types';
import { INITIAL_PRODUCTS, INITIAL_FAQS } from '../data';

interface HomeViewProps {
  setActiveScreen: (screen: ActiveScreen) => void;
  setSelectedProductId: (id: string | null) => void;
  addToCart: (product: Product, option?: string) => void;
}

export default function HomeView({
  setActiveScreen,
  setSelectedProductId,
  addToCart,
}: HomeViewProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [addingProductId, setAddingProductId] = useState<string | null>(null);

  const handleProductClick = (id: string) => {
    setSelectedProductId(id);
    setActiveScreen(ActiveScreen.ProductDetail);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToCart = (e: React.MouseEvent, product: Product) => {
    e.stopPropagation();
    setAddingProductId(product.id);
    addToCart(product, '보통맛'); // default option
    setTimeout(() => {
      setAddingProductId(null);
    }, 1200);
  };

  const navigateTo = (screen: ActiveScreen) => {
    setActiveScreen(screen);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="animate-fadeIn">
      {/* Hero Section (Full Width, Impactful) */}
      <section className="relative h-[85vh] md:h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div
            className="w-full h-full bg-cover bg-center transition-transform duration-10000 hover:scale-105"
            style={{
              backgroundImage: `url('https://lh3.googleusercontent.com/aida/AP1WRLtKI-5OLaw7pXqYu-T59jEMNmBfcMRQYwVeaayclqnGQUWgI5A3lmkqbI93lY4IcTADS5PJlb73mtx87LAS9RMxEAb5KuOvFNnOqr70PC3KuAuICGKSFipCAZwZVqrhXaYAOji0yy2d0HYOJytmjKEmBr8Lx7rcL3MsOXbsTFVi3niLjatph0hfDwXIyyaBN4WR7QTGEqISXNjJWFKbnMhnZPTONW3bmDXW_TUK5JItMiaOzteKWiMMTFg')`,
            }}
          ></div>
          <div className="absolute inset-0 bg-black/45"></div>
        </div>
        <div className="relative z-10 px-6 md:px-margin-desktop max-w-container-max mx-auto w-full text-white">
          <div className="max-w-2xl">
            <span className="inline-block px-4 py-1 mb-6 border border-white/40 font-sans font-semibold text-xs md:text-label-md uppercase tracking-[0.2em] bg-white/10 backdrop-blur-sm">
              Since 1984
            </span>
            <h1 className="font-serif text-3xl md:text-[52px] font-bold mb-6 md:mb-8 leading-tight">
              40년 어부의 손맛,<br />집에서 간편하게.
            </h1>
            <p className="font-sans text-sm md:text-body-lg mb-8 md:mb-10 text-white/90 leading-relaxed">
              경남 함안의 자연이 빚어낸 건강한 맛. <br />
              정성껏 고아낸 진한 육수와 신선한 재료가 당신의 식탁을 채웁니다.
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => navigateTo(ActiveScreen.Products)}
                className="bg-primary px-8 md:px-10 py-4 md:py-5 rounded-none font-sans font-semibold text-sm md:text-label-md flex items-center gap-2 group transition-all hover:bg-[#842500] cursor-pointer"
              >
                Shop Now
                <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">
                  arrow_forward
                </span>
              </button>
              <button
                onClick={() => navigateTo(ActiveScreen.BrandStory)}
                className="border border-white/40 px-8 md:px-10 py-4 md:py-5 backdrop-blur-sm font-sans font-semibold text-sm md:text-label-md hover:bg-white/10 transition-colors cursor-pointer"
              >
                Brand Story
              </button>
            </div>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-60">
          <span className="font-sans font-semibold text-[9px] tracking-widest text-white uppercase">Scroll</span>
          <div className="w-[1px] h-10 bg-gradient-to-b from-white to-transparent"></div>
        </div>
      </section>

      {/* Brand Story Section (Split Layout, Background Change) */}
      <section className="py-20 md:py-section-gap bg-surface-container-low">
        <div className="max-w-container-max mx-auto px-6 md:px-margin-desktop grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="space-y-8 md:space-y-12">
            <div className="space-y-4 md:space-y-6">
              <h2 className="font-sans font-semibold text-xs md:text-label-md text-primary tracking-[0.2em] uppercase">
                The Provenance
              </h2>
              <h3 className="font-serif text-3xl md:text-[44px] font-bold leading-tight text-on-surface">
                어부의 시간이 빚은<br />진심의 한 그릇
              </h3>
            </div>
            <div className="space-y-6 text-on-surface-variant font-sans text-sm md:text-body-md leading-relaxed max-w-xl">
              <p>
                함안의 맑은 물가에서 40년을 보낸 어부의 손은 거칠지만, 그 안에는 자연의 이치를 따르는 정직함이 담겨 있습니다.
                다다밀은 그 오랜 고집을 현대적인 식탁에 전하고자 합니다.
              </p>
              <p>
                매일 새벽, 가장 신선한 재료를 선별하고 12시간 동안 은근하게 고아내는 전통 방식을 고수합니다.
                화려한 기교보다 재료 본연의 맛을 살리는 것이 우리의 자부심입니다.
              </p>
            </div>
            <div className="pt-8 border-t border-outline-variant/30">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-full overflow-hidden grayscale border border-outline shadow-lg flex-shrink-0">
                  <img
                    alt="Master Fisherman"
                    className="object-cover w-full h-full"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuB7UZulfvYy_e9pWyfxTCfQjlurpexODqM330aYFqTADN6Yb3dMh14CfON5Fd63MWhuPKLY82FOTZVIKExU8RoUDqGmdKufS51-64DmRBsl1XLdoqHV2m48d9VTGC84XoBsPNAyEKIyu2fmZrOwyC6BSldK70_HwOwIH6ZSbJhhFo-V02Z2BHcYffq7-pjQIyCpu6Wg56MLEOfXx0go8zBzdYK4hEcN5sHS2whaKizS_uvommpA-lPRuw"
                  />
                </div>
                <div>
                  <p className="font-serif text-lg md:text-headline-sm italic text-secondary leading-tight mb-2">
                    "맛은 정직합니다. 요령 피우지 않는 것, 그것이 전부입니다."
                  </p>
                  <p className="font-sans font-semibold text-xs md:text-label-md text-outline">
                    — 마스터 어부 김성호
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="relative group mt-8 lg:mt-0">
            <div className="aspect-[4/5] overflow-hidden shadow-xl rounded-sm">
              <img
                alt="Artisanal Hands"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                src="https://lh3.googleusercontent.com/aida/AP1WRLsWob3EdEkiLWNplLUVnjEkz2CvABg2lXCz5b2upwDP7Bimx7OBCLmknG27gVmmLsX5xqpQfpZ7njGqBuZ5gmEKkDl4nEe4QGjk5zyShf-i9m2zg1pemNNkIcHUa4CbHu9c4tqORdej9i7ZNoNFBFwVi3WO2B8ImAKXIiD2SfYzXiHd5QoY7wd12aGi8Cxuopszp6C96NcJAkmVlzYXZgNkzAsHBrWEYIfvQLlpxtYvLh24VaL_k21-k_hL"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 md:-bottom-8 md:-left-8 w-36 h-36 md:w-48 md:h-48 bg-primary p-1 flex items-center justify-center text-center shadow-lg">
              <div className="w-full h-full border border-white/20 flex flex-col items-center justify-center p-3 md:p-4">
                <span className="font-serif text-3xl md:text-headline-md text-white font-bold">40+</span>
                <span className="font-sans font-semibold text-[10px] md:text-label-md text-white/80 uppercase tracking-wider">
                  Years of Heritage
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefit Section (Clean Card Grid, Defined Container) */}
      <section className="py-20 md:py-section-gap bg-background">
        <div className="max-w-container-max mx-auto px-6 md:px-margin-desktop">
          <div className="text-center mb-16 md:mb-24 max-w-3xl mx-auto">
            <h2 className="font-serif text-3xl md:text-[44px] font-bold mb-6">다다밀이 특별한 이유</h2>
            <div className="h-1.5 w-24 bg-primary mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 lg:gap-20">
            <div className="p-8 md:p-12 bg-surface-container-low border border-outline-variant/20 text-center group hover:bg-white transition-colors shadow-sm hover:shadow-md rounded-sm">
              <div className="w-20 h-20 md:w-24 md:h-24 bg-surface-container mx-auto mb-8 md:mb-10 flex items-center justify-center rounded-full transition-colors group-hover:bg-primary group-hover:text-white">
                <span className="material-symbols-outlined text-3xl md:text-4xl">soup_kitchen</span>
              </div>
              <h4 className="font-serif text-xl md:text-headline-sm font-semibold mb-4 md:mb-6">
                Rich Heritage Broth
              </h4>
              <p className="font-sans text-sm md:text-body-md text-on-surface-variant leading-relaxed">
                40년 전통의 비법으로 12시간 동안 우려내어 깊고 진한 맛의 정점을 선사합니다.
              </p>
            </div>
            <div className="p-8 md:p-12 bg-surface-container-low border border-outline-variant/20 text-center group hover:bg-white transition-colors shadow-sm hover:shadow-md rounded-sm">
              <div className="w-20 h-20 md:w-24 md:h-24 bg-surface-container mx-auto mb-8 md:mb-10 flex items-center justify-center rounded-full transition-colors group-hover:bg-primary group-hover:text-white">
                <span className="material-symbols-outlined text-3xl md:text-4xl">speed</span>
              </div>
              <h4 className="font-serif text-xl md:text-headline-sm font-semibold mb-4 md:mb-6">
                5-Min Easy Cooking
              </h4>
              <p className="font-sans text-sm md:text-body-md text-on-surface-variant leading-relaxed">
                복잡한 조리 과정 없이 5분이면 완성되는 명품 요리. 바쁜 일상 속 특별한 식사를 즐기세요.
              </p>
            </div>
            <div className="p-8 md:p-12 bg-surface-container-low border border-outline-variant/20 text-center group hover:bg-white transition-colors shadow-sm hover:shadow-md rounded-sm">
              <div className="w-20 h-20 md:w-24 md:h-24 bg-surface-container mx-auto mb-8 md:mb-10 flex items-center justify-center rounded-full transition-colors group-hover:bg-primary group-hover:text-white">
                <span className="material-symbols-outlined text-3xl md:text-4xl">eco</span>
              </div>
              <h4 className="font-serif text-xl md:text-headline-sm font-semibold mb-4 md:mb-6">
                Premium Ingredients
              </h4>
              <p className="font-sans text-sm md:text-body-md text-on-surface-variant leading-relaxed">
                함안에서 직접 공수한 최상급 재료만을 엄선하여 자연의 풍미를 그대로 담았습니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Product Section (Dedicated Collection Area, Subtle Background Shift) */}
      <section className="py-20 md:py-section-gap bg-surface-container">
        <div className="max-w-container-max mx-auto px-6 md:px-margin-desktop">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 md:mb-20 gap-6">
            <div className="max-w-xl">
              <h2 className="font-sans font-semibold text-xs md:text-label-md text-primary mb-3 md:mb-4 tracking-widest uppercase">
                The Collection
              </h2>
              <h3 className="font-serif text-3xl md:text-[44px] font-bold">하안 어부탕 시리즈</h3>
              <p className="mt-3 md:mt-4 font-sans text-sm md:text-body-md text-on-surface-variant">
                어부의 정성을 담은 세 가지 구성을 만나보세요.
              </p>
            </div>
            <div className="flex gap-4">
              <button
                onClick={() => navigateTo(ActiveScreen.Products)}
                className="w-12 h-12 md:w-14 md:h-14 rounded-full border border-outline flex items-center justify-center hover:bg-primary hover:border-primary hover:text-white transition-all cursor-pointer"
              >
                <span className="material-symbols-outlined">chevron_left</span>
              </button>
              <button
                onClick={() => navigateTo(ActiveScreen.Products)}
                className="w-12 h-12 md:w-14 md:h-14 rounded-full border border-outline flex items-center justify-center hover:bg-primary hover:border-primary hover:text-white transition-all cursor-pointer"
              >
                <span className="material-symbols-outlined">chevron_right</span>
              </button>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
            {INITIAL_PRODUCTS.map((prod) => (
              <div
                key={prod.id}
                onClick={() => handleProductClick(prod.id)}
                className="bg-white border border-outline-variant/30 flex flex-col group h-full shadow-sm hover:shadow-xl transition-all cursor-pointer rounded-sm overflow-hidden"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-surface-container-low">
                  <img
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    src={prod.image}
                    alt={prod.name}
                  />
                  <div className="absolute top-4 left-4 md:top-6 md:left-6">
                    <span className="bg-secondary text-white px-3 py-1.5 md:px-4 md:py-1.5 font-sans font-semibold text-[10px] md:text-[11px] uppercase tracking-widest rounded-sm">
                      {prod.category === 'gift' ? 'Premium Gift' : 'Best Seller'}
                    </span>
                  </div>
                </div>
                <div className="p-6 md:p-10 flex flex-col flex-grow">
                  <div className="flex justify-between items-start mb-4 md:mb-6">
                    <h4 className="font-serif text-lg md:text-headline-sm font-semibold leading-tight mr-2">
                      {prod.name}
                    </h4>
                    <span className="font-serif text-lg md:text-headline-sm font-semibold text-primary whitespace-nowrap">
                      {prod.price.toLocaleString()}원
                    </span>
                  </div>
                  <p className="font-sans text-xs md:text-body-md text-on-surface-variant mb-6 md:mb-10 flex-grow leading-relaxed">
                    {prod.description}
                  </p>
                  <button
                    onClick={(e) => handleAddToCart(e, prod)}
                    className="w-full py-4 md:py-5 border-2 border-on-surface font-sans font-semibold text-xs md:text-label-md hover:bg-on-surface hover:text-white transition-all flex items-center justify-center gap-3 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-lg md:text-xl">
                      {addingProductId === prod.id ? 'check_circle' : 'shopping_cart'}
                    </span>
                    {addingProductId === prod.id ? '추가 완료!' : 'Add to Cart'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Artisan Section (Deep Brown Background, High Contrast) */}
      <section className="py-20 md:py-section-gap bg-deep-brown text-white overflow-hidden relative">
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <div
            className="w-full h-full bg-cover bg-center mix-blend-overlay"
            style={{
              backgroundImage: `url('https://lh3.googleusercontent.com/aida/AP1WRLsWob3EdEkiLWNplLUVnjEkz2CvABg2lXCz5b2upwDP7Bimx7OBCLmknG27gVmmLsX5xqpQfpZ7njGqBuZ5gmEKkDl4nEe4QGjk5zyShf-i9m2zg1pemNNkIcHUa4CbHu9c4tqORdej9i7ZNoNFBFwVi3WO2B8ImAKXIiD2SfYzXiHd5QoY7wd12aGi8Cxuopszp6C96NcJAkmVlzYXZgNkzAsHBrWEYIfvQLlpxtYvLh24VaL_k21-k_hL')`,
            }}
          ></div>
        </div>
        <div className="max-w-container-max mx-auto px-6 md:px-margin-desktop relative z-10 text-center">
          <h2 className="font-sans font-semibold text-xs md:text-label-md text-primary-fixed mb-8 md:mb-12 tracking-[0.4em] uppercase">
            Artisan's Time
          </h2>
          <div className="flex flex-col items-center gap-8 md:gap-12 mb-16 md:mb-20">
            <p className="font-serif text-3xl md:text-[48px] font-bold max-w-4xl leading-tight">
              12시간의 기다림, <br />
              그 인내가 빚은 명작
            </p>
            <div className="w-[1px] h-20 md:h-32 bg-gradient-to-b from-primary to-transparent"></div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            <div className="space-y-2 md:space-y-4">
              <p className="font-serif text-4xl md:text-5xl font-bold text-primary-fixed">12h</p>
              <p className="font-sans font-semibold text-xs md:text-label-md text-white/60 tracking-wider">
                Simmering Time
              </p>
            </div>
            <div className="space-y-2 md:space-y-4">
              <p className="font-serif text-4xl md:text-5xl font-bold text-primary-fixed">100%</p>
              <p className="font-sans font-semibold text-xs md:text-label-md text-white/60 tracking-wider">
                Local Ingredients
              </p>
            </div>
            <div className="space-y-2 md:space-y-4">
              <p className="font-serif text-4xl md:text-5xl font-bold text-primary-fixed">0%</p>
              <p className="font-sans font-semibold text-xs md:text-label-md text-white/60 tracking-wider">
                Additives
              </p>
            </div>
            <div className="space-y-2 md:space-y-4">
              <p className="font-serif text-4xl md:text-5xl font-bold text-primary-fixed">1984</p>
              <p className="font-sans font-semibold text-xs md:text-label-md text-white/60 tracking-wider">
                Since Heritage
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Reliability Zone (Combined Social Proof & Reviews, Cream Background) */}
      <section className="py-20 md:py-section-gap bg-background">
        <div className="max-w-container-max mx-auto px-6 md:px-margin-desktop">
          <div className="grid lg:grid-cols-3 gap-12 lg:gap-20 items-start">
            <div className="lg:col-span-1">
              <h2 className="font-serif text-3xl md:text-[44px] font-bold mb-6 md:mb-10 leading-tight">
                검증된 맛,<br />신뢰의 이름
              </h2>
              <p className="font-sans text-sm md:text-body-md text-on-surface-variant mb-10 md:mb-14 leading-relaxed">
                수많은 미디어와 고객들이 인정한 다다밀의 품질입니다. 안심하고 즐기실 수 있도록 매 순간 최선을 다합니다.
              </p>
              <div className="grid grid-cols-2 gap-y-8 md:gap-y-10 gap-x-6">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary">verified</span>
                  <span className="font-sans font-bold text-base md:text-lg tracking-tight text-on-background">KBS 방송 출연</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary">verified</span>
                  <span className="font-sans font-bold text-base md:text-lg tracking-tight text-on-background">HACCP 인증</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary">verified</span>
                  <span className="font-sans font-bold text-base md:text-lg tracking-tight text-on-background">전통식품 인증</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary">verified</span>
                  <span className="font-sans font-bold text-base md:text-lg tracking-tight text-on-background">함안군 추천</span>
                </div>
              </div>
            </div>
            <div className="lg:col-span-2 space-y-6 md:space-y-8">
              <div className="bg-surface-container p-8 md:p-12 space-y-6 md:space-y-8 shadow-sm rounded-sm">
                <div className="flex text-primary">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
                      star
                    </span>
                  ))}
                </div>
                <p className="font-serif text-xl md:text-headline-sm leading-relaxed text-on-surface">
                  "명절 부모님 선물로 드렸는데 너무 좋아하셨어요. 깊고 진한 맛이 일품입니다."
                </p>
                <div className="pt-6 md:pt-8 border-t border-outline-variant/30 flex justify-between items-center text-on-surface-variant">
                  <span className="font-sans font-semibold text-xs md:text-label-md">이** 고객님</span>
                  <span className="font-sans text-xs md:text-sm">2026.03.15</span>
                </div>
              </div>
              <div className="bg-surface-container p-8 md:p-12 space-y-6 md:space-y-8 shadow-sm rounded-sm">
                <div className="flex text-primary">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
                      star
                    </span>
                  ))}
                </div>
                <p className="font-serif text-xl md:text-headline-sm leading-relaxed text-on-surface">
                  "냉동실에 쟁여두고 먹어요. 조리가 너무 간편해서 바쁜 아침에도 최고입니다."
                </p>
                <div className="pt-6 md:pt-8 border-t border-outline-variant/30 flex justify-between items-center text-on-surface-variant">
                  <span className="font-sans font-semibold text-xs md:text-label-md">박** 고객님</span>
                  <span className="font-sans text-xs md:text-sm">2026.03.10</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How to Enjoy Section (Visual Separation, Beige Background) */}
      <section className="py-20 md:py-section-gap bg-surface-container-low">
        <div className="max-w-container-max mx-auto px-6 md:px-margin-desktop">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-[44px] font-bold mb-4">어부탕을 즐기는 3가지 방법</h2>
            <p className="font-sans text-sm md:text-body-lg text-on-surface-variant">
              취향에 따라 더 맛있게 즐겨보세요.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            <div className="group cursor-pointer bg-white p-6 shadow-sm hover:shadow-xl transition-all rounded-sm">
              <div className="aspect-square overflow-hidden mb-6 md:mb-8 relative rounded-sm">
                <img
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDsSDa2IdXxDL2uYcLR4GkEgp73LRhs_OGvNwKo8oGSg6BHDq6duTJYc7ADiXmql25FsgeTonrM0ZNzR-Yc-FHr-7O2EArev2xMC3e9dXpkPRZthE4Lp2VN4puGv_P5_BWoa5KD_8WWu1UDYYZRv-XZnqUaKdQ49dZ9b5AXxztJ8u0fm3aM0fXVxR-HouNbDrGsAnUngTihpq4sogN2hHgdfRwhC1g5xrF2ieB2ZYZCLYJyKZW-Eoin1Q"
                  alt="Eotang-guksu"
                />
                <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="text-white font-sans font-semibold text-xs md:text-label-md border border-white px-6 py-2.5 bg-black/20 backdrop-blur-sm">
                    View Recipe
                  </span>
                </div>
              </div>
              <h4 className="font-serif text-xl md:text-headline-sm font-semibold mb-3">
                어탕 국수 (Eotang-guksu)
              </h4>
              <p className="font-sans text-xs md:text-body-md text-on-surface-variant leading-relaxed">
                소면을 넣어 끓여내면 든든하고 담백한 한 끼가 완성됩니다.
              </p>
            </div>
            <div className="group cursor-pointer bg-white p-6 shadow-sm hover:shadow-xl transition-all rounded-sm">
              <div className="aspect-square overflow-hidden mb-6 md:mb-8 relative rounded-sm">
                <img
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBW4BIDKPhkSPEcpJrObjR6dW_kkhJduHzA65ZIWkjUxEn5TbAoVnvgTRFE8bgqKYCvjUamQZLFPQDgno8QpKWNZvNHcpZTD77WsbVl3AWr5JbYIrt94z_AOA7xyyeR5p-vlT-Y6KpGd_ajIjX3q2USyWv36RapqoWXYftgUu0v5JeIvURBW8uoZiSCaGmrmue-f4_qnCvsGTGjiAk_JwlK0DbXcjvjG9q3EAXGNFrCUcERc5MHFp6wkA"
                  alt="Eojuk"
                />
                <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="text-white font-sans font-semibold text-xs md:text-label-md border border-white px-6 py-2.5 bg-black/20 backdrop-blur-sm">
                    View Recipe
                  </span>
                </div>
              </div>
              <h4 className="font-serif text-xl md:text-headline-sm font-semibold mb-3">어죽 (Eojuk)</h4>
              <p className="font-sans text-xs md:text-body-md text-on-surface-variant leading-relaxed">
                불린 쌀을 넣어 뭉근하게 끓이면 보양식으로 으뜸입니다.
              </p>
            </div>
            <div className="group cursor-pointer bg-white p-6 shadow-sm hover:shadow-xl transition-all rounded-sm">
              <div className="aspect-square overflow-hidden mb-6 md:mb-8 relative rounded-sm">
                <img
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBAAUqPZz6k3_9T9-49Vxo2y3CPK-vyAUb7JON4mE5TNmjsNdBsXL5-UBSt4rhyhLgUXjuND5K-5EaOrG_PoCXwQra0Yw-yuZM3okdCdEhkPovhmIEARgzSK0Qxnp6LeQStfQ_tDyNUn0my1mqOtEYbq30pUBZH-a78qZYEY1L5bknwFBtLJCUN86Xf1t5r2F6k9YO33UDJn3PWT8qgJ5Vo-bYEmYIJ07eHTIjPLq6s56PHDtE8VCnzDQ"
                  alt="Sujebi"
                />
                <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="text-white font-sans font-semibold text-xs md:text-label-md border border-white px-6 py-2.5 bg-black/20 backdrop-blur-sm">
                    View Recipe
                  </span>
                </div>
              </div>
              <h4 className="font-serif text-xl md:text-headline-sm font-semibold mb-3">
                어탕 수제비 (Sujebi)
              </h4>
              <p className="font-sans text-xs md:text-body-md text-on-surface-variant leading-relaxed">
                쫄깃한 수제비 반죽을 넣어 식감을 살린 별미 요리입니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* #DADAMEAL SNS Grid */}
      <section className="py-16 md:py-24 bg-background overflow-hidden border-y border-outline-variant/10">
        <div className="px-6 md:px-margin-desktop mb-12 text-center">
          <h2 className="font-sans font-semibold text-xs md:text-label-md text-primary mb-3 tracking-widest uppercase">
            #DADAMEAL
          </h2>
          <p className="font-serif text-2xl md:text-headline-md font-bold">다다밀과 함께하는 일상</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 h-auto min-h-[300px] md:h-[450px]">
          <div className="h-48 md:h-full overflow-hidden">
            <img
              className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBV10HqXSn8-CeXPbXMuqCAwhZTRj-w36vyE0aGsFYJRMTPS-CaMq5bwSDe_mqSuvgYb_JgZK2U2G2E3Sz28fl6fAV23DdG8vjCSFtCCWnnvI3M0TLomfMCVbScalnSjDox2il2XX6CpjUsveE8qlbolWuZf0T1t77YTdCP1fOLGqD4zPd-1LOt1OgiezBJS55DIBkigPII0ad2imqY-ti4juuALKoY8vEsoCEO7hiiZVsVjTgHZPf3Bg"
              alt="SNS image"
            />
          </div>
          <div className="h-48 md:h-full overflow-hidden">
            <img
              className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuA65Sg9Q0dmQjSklMpAZ9a_2nvydid8ENqaewfTG_kEhl4BVCYYjXnJsv6KV1XoltJPflq4ukUhdhm8LWQEKcWFngokbJ5LFhnomEvfbTTiRxE6sx42gxHZREyuPaAq6YgoLEUyZoowDeGocd1l-tP2c8ELs03K9k-cMNG0tk_6Nowq4mMFDh7UlG8jBuiLwf8j7X4TlkKqoVz_Enbc7BfFGc8rLWD3I963s5vFtuOh0g8pekBgp-unBg"
              alt="SNS image"
            />
          </div>
          <div className="h-48 md:h-full overflow-hidden">
            <img
              className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAbWx7I6bhT-AYN172imWzQejmHKngb2SJpS1qDyYe44TtuuDIPU9XoIvRJW2qT-hbbKmcbcpuQj7PRGLHORHfbgCY4YPSbdzy9JQPUpbW6Ca0b6IBz_Rp7JAivA0yPq6e8m6Xm07bTBxGTDP86tVaebD6jBJVjuJwPWuxBYGvhTHfCyfC1mesSJ13egxKNq9jvmnPOJjSL8AFiBp0G5s_c8U7iWd4XN_rIWZZMaL-eIGoMoo_Vq2hHxQ"
              alt="SNS image"
            />
          </div>
          <div className="h-48 md:h-full overflow-hidden">
            <img
              className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDGJN8t_dfAUXkIFMO9pRdm5Vh-XHgGM1IvWd6bL8w8YWEMhpNlx4TgrR5_jOp6vQvk1wuK1eR_YPS84WC7Jr92G00YoVJsvFZRnfdFeAtoEj3CCy6OwcgGJLmdFmjvZGMDRpXKtqfn-WCT_zAFNmdTQ7upXBG7J9Ov8t9no2Qc5NGkZFhEanYiyhia1BOtZdorqbBGaZITAG5Z3k3jgB50BAXZiucaFg00WpiDRlHIcHSwh094gfH3Pw"
              alt="SNS image"
            />
          </div>
          <div className="h-48 md:h-full overflow-hidden">
            <img
              className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBNBfhXJKiaocp8IdqLAnm9h6_NTLZRWEdFzoeYocDOhPKm1ScWE7bvaIQIHNXS2Iw3C6NHgkFAfNWd-4IyrZ4zk7aRmw744lADKbgpo7A1JYu1BnsbDs4WKSoIdoPYvvY7pNmzX6J6-ODKhb4oQxLtMmZvPvB98jwjbUWHObK_gjgtA1wvTStmE_PmhVsyqBInrbq_83XwjQ4jsJxsifz9DKcI_hg8jSD_ZUp1TdpEyUbsJiBeFGoX7A"
              alt="SNS image"
            />
          </div>
          <div className="h-48 md:h-full overflow-hidden">
            <img
              className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBsEbkWi2Hohob8-s_qr0-EBo4K9GGRsEKWS-gFUMMOsGM5BEHkdI8mT4RPlfGmdoZ6auj_9Zsx_67mwgjMuSnXPcKRLrrRSIyfrwjr8HxDO5_w7F5lOTjpHTcRW9iRKNMeLimfH_XIK_vBBL9kLfZl6LfxR3ctYQRGqazd0aFz01veWFe6t3W0LVWncaIEtJKUxYzlfMwkg2OhvTn3UAegDDFQFYXR2FlWP3SlMIgB5-v_AM2xG1gG_A"
              alt="SNS image"
            />
          </div>
        </div>
      </section>

      {/* FAQ Section (Clean Layout, Beige Background) */}
      <section className="py-20 md:py-section-gap bg-surface-container">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="font-serif text-3xl md:text-[44px] font-bold text-center mb-12 md:mb-20">
            자주 묻는 질문
          </h2>
          <div className="space-y-4 md:space-y-6">
            {INITIAL_FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={idx}
                  className="bg-white border border-outline-variant/30 rounded-none overflow-hidden shadow-sm"
                >
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full flex justify-between items-center p-6 md:p-8 cursor-pointer text-left focus:outline-none"
                  >
                    <span className="font-serif text-base md:text-xl font-semibold text-on-surface">
                      {faq.q}
                    </span>
                    <span
                      className={`material-symbols-outlined transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    >
                      expand_more
                    </span>
                  </button>
                  <div
                    className={`transition-all duration-300 overflow-hidden ${
                      isOpen ? 'max-h-96 border-t border-outline-variant/10 p-6 md:p-8' : 'max-h-0'
                    }`}
                  >
                    <p className="font-sans text-sm md:text-body-md text-on-surface-variant leading-relaxed">
                      {faq.a}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final CTA Section (Isolated Block, Dark Contrast) */}
      <section className="relative py-32 md:py-48 overflow-hidden bg-deep-brown">
        <div className="absolute inset-0 z-0">
          <div
            className="w-full h-full bg-cover bg-center opacity-25 grayscale"
            style={{
              backgroundImage: `url('https://lh3.googleusercontent.com/aida/AP1WRLtKI-5OLaw7pXqYu-T59jEMNmBfcMRQYwVeaayclqnGQUWgI5A3lmkqbI93lY4IcTADS5PJlb73mtx87LAS9RMxEAb5KuOvFNnOqr70PC3KuAuICGKSFipCAZwZVqrhXaYAOji0yy2d0HYOJytmjKEmBr8Lx7rcL3MsOXbsTFVi3niLjatph0hfDwXIyyaBN4WR7QTGEqISXNjJWFKbnMhnZPTONW3bmDXW_TUK5JItMiaOzteKWiMMTFg')`,
            }}
          ></div>
        </div>
        <div className="relative z-10 max-w-container-max mx-auto px-6 md:px-margin-desktop text-center text-white">
          <div className="max-w-4xl mx-auto space-y-8 md:space-y-12">
            <h2 className="font-serif text-3xl md:text-[48px] font-bold leading-tight">
              오늘 저녁, <br />식탁 위에 진심을 올리세요.
            </h2>
            <p className="font-sans text-sm md:text-body-lg text-white/80 max-w-2xl mx-auto leading-relaxed">
              40년 전통의 깊은 맛이 당신을 기다리고 있습니다. 자연의 정직함을 그대로 전합니다.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-6 pt-6">
              <button
                onClick={() => navigateTo(ActiveScreen.Products)}
                className="bg-primary px-10 md:px-16 py-5 md:py-7 rounded-none font-sans font-semibold text-sm md:text-label-md text-white hover:bg-[#842500] transition-colors w-full sm:w-auto shadow-xl cursor-pointer"
              >
                Buy Now
              </button>
              <button
                onClick={() => {
                  setSelectedProductId('p3'); // Open gift set product
                  setActiveScreen(ActiveScreen.ProductDetail);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="border border-white/40 px-10 md:px-16 py-5 md:py-7 rounded-none font-sans font-semibold text-sm md:text-label-md text-white hover:bg-white/10 transition-colors w-full sm:w-auto backdrop-blur-sm cursor-pointer"
              >
                Gift Set Collection
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
