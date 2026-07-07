import React, { useState } from 'react';
import { Product, ActiveScreen, Review, QAPost } from '../types';
import { INITIAL_PRODUCTS, INITIAL_REVIEWS, INITIAL_QA } from '../data';

interface ProductDetailViewProps {
  productId: string | null;
  setActiveScreen: (screen: ActiveScreen) => void;
  addToCart: (product: Product, option: string, quantity: number) => void;
}

export default function ProductDetailView({
  productId,
  setActiveScreen,
  addToCart,
}: ProductDetailViewProps) {
  // Fallback if no product selected
  const product = INITIAL_PRODUCTS.find((p) => p.id === productId) || INITIAL_PRODUCTS[0];

  const [quantity, setQuantity] = useState(1);
  const [selectedOption, setSelectedOption] = useState('보통맛 (가장 대중적)');
  const [activeTab, setActiveTab] = useState<'desc' | 'reviews' | 'qa' | 'shipping'>('desc');
  const [addedNotification, setAddedNotification] = useState(false);

  // Review & QA Local State to enable interactive posting
  const [reviews, setReviews] = useState<Review[]>(INITIAL_REVIEWS);
  const [qaPosts, setQaPosts] = useState<QAPost[]>(INITIAL_QA);

  // New Review Form State
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [newReviewAuthor, setNewReviewAuthor] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [newReviewContent, setNewReviewContent] = useState('');

  // New Q&A Form State
  const [showQaModal, setShowQaModal] = useState(false);
  const [newQaAuthor, setNewQaAuthor] = useState('');
  const [newQaTitle, setNewQaTitle] = useState('');
  const [newQaContent, setNewQaContent] = useState('');

  const handleQuantityChange = (val: number) => {
    if (val < 1) return;
    setQuantity(val);
  };

  const handleAddToCart = () => {
    addToCart(product, selectedOption, quantity);
    setAddedNotification(true);
    setTimeout(() => {
      setAddedNotification(false);
    }, 2000);
  };

  const handleBuyNow = () => {
    addToCart(product, selectedOption, quantity);
    setActiveScreen(ActiveScreen.Cart);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewAuthor.trim() || !newReviewContent.trim()) return;

    const newReview: Review = {
      id: `r-${Date.now()}`,
      author: newReviewAuthor + ' (구매자)',
      rating: newReviewRating,
      date: new Date().toISOString().split('T')[0],
      content: newReviewContent,
      productName: product.name,
      likes: 0,
    };

    setReviews([newReview, ...reviews]);
    setShowReviewModal(false);
    setNewReviewAuthor('');
    setNewReviewRating(5);
    setNewReviewContent('');
  };

  const handleAddQa = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newQaAuthor.trim() || !newQaTitle.trim() || !newQaContent.trim()) return;

    const newQa: QAPost = {
      id: `q-${Date.now()}`,
      author: newQaAuthor,
      title: newQaTitle,
      content: newQaContent,
      date: new Date().toISOString().split('T')[0],
      status: '답변대기',
    };

    setQaPosts([newQa, ...qaPosts]);
    setShowQaModal(false);
    setNewQaAuthor('');
    setNewQaTitle('');
    setNewQaContent('');
  };

  const options = [
    '보통맛 (가장 대중적)',
    '얼큰한 매운맛 (+500원)',
    '지옥맛 초매운맛 (+1,000원)',
  ];

  // Price adjustment based on option
  let optionSurcharge = 0;
  if (selectedOption.includes('매운맛')) optionSurcharge = 500;
  if (selectedOption.includes('초매운맛')) optionSurcharge = 1000;

  const unitPrice = product.price + optionSurcharge;
  const totalPrice = unitPrice * quantity;

  return (
    <div className="animate-fadeIn min-h-screen bg-background py-8 md:py-16 font-sans">
      <div className="max-w-container-max mx-auto px-6 md:px-margin-desktop">
        {/* Breadcrumbs / Back button */}
        <div className="mb-8 flex items-center justify-between">
          <button
            onClick={() => {
              setActiveScreen(ActiveScreen.Products);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2 text-on-surface-variant hover:text-primary font-semibold text-sm cursor-pointer"
          >
            <span className="material-symbols-outlined">arrow_back</span>
            목록으로 돌아가기
          </button>
          <span className="text-xs text-on-surface-variant/60 hidden sm:inline">
            홈 &gt; 하안 어부탕 시리즈 &gt; <strong>{product.name}</strong>
          </span>
        </div>

        {/* Product Info Block */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start mb-16">
          {/* Image Showcase */}
          <div className="space-y-4">
            <div className="aspect-[4/5] rounded-sm overflow-hidden bg-surface-container-low border border-outline-variant/10 shadow-sm relative">
              <img
                src={product.image}
                className="w-full h-full object-cover"
                alt={product.name}
              />
              <span className="absolute top-4 left-4 bg-[#c89b5c] text-on-surface px-4 py-1 text-xs font-semibold tracking-widest rounded-sm uppercase">
                Artisanal Quality
              </span>
            </div>
            {/* Tiny Gallery Mockup */}
            <div className="grid grid-cols-4 gap-3">
              <div className="aspect-square border-2 border-primary rounded-sm overflow-hidden cursor-pointer">
                <img src={product.image} className="w-full h-full object-cover" alt="thumbnail 1" />
              </div>
              <div className="aspect-square border border-outline-variant/20 hover:border-primary rounded-sm overflow-hidden cursor-pointer opacity-70 hover:opacity-100 transition-opacity">
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDsSDa2IdXxDL2uYcLR4GkEgp73LRhs_OGvNwKo8oGSg6BHDq6duTJYc7ADiXmql25FsgeTonrM0ZNzR-Yc-FHr-7O2EArev2xMC3e9dXpkPRZthE4Lp2VN4puGv_P5_BWoa5KD_8WWu1UDYYZRv-XZnqUaKdQ49dZ9b5AXxztJ8u0fm3aM0fXVxR-HouNbDrGsAnUngTihpq4sogN2hHgdfRwhC1g5xrF2ieB2ZYZCLYJyKZW-Eoin1Q" className="w-full h-full object-cover" alt="thumbnail 2" />
              </div>
              <div className="aspect-square border border-outline-variant/20 hover:border-primary rounded-sm overflow-hidden cursor-pointer opacity-70 hover:opacity-100 transition-opacity">
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBW4BIDKPhkSPEcpJrObjR6dW_kkhJduHzA65ZIWkjUxEn5TbAoVnvgTRFE8bgqKYCvjUamQZLFPQDgno8QpKWNZvNHcpZTD77WsbVl3AWr5JbYIrt94z_AOA7xyyeR5p-vlT-Y6KpGd_ajIjX3q2USyWv36RapqoWXYftgUu0v5JeIvURBW8uoZiSCaGmrmue-f4_qnCvsGTGjiAk_JwlK0DbXcjvjG9q3EAXGNFrCUcERc5MHFp6wkA" className="w-full h-full object-cover" alt="thumbnail 3" />
              </div>
              <div className="aspect-square border border-outline-variant/20 hover:border-primary rounded-sm overflow-hidden cursor-pointer opacity-70 hover:opacity-100 transition-opacity">
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBAAUqPZz6k3_9T9-49Vxo2y3CPK-vyAUb7JON4mE5TNmjsNdBsXL5-UBSt4rhyhLgUXjuND5K-5EaOrG_PoCXwQra0Yw-yuZM3okdCdEhkPovhmIEARgzSK0Qxnp6LeQStfQ_tDyNUn0my1mqOtEYbq30pUBZH-a78qZYEY1L5bknwFBtLJCUN86Xf1t5r2F6k9YO33UDJn3PWT8qgJ5Vo-bYEmYIJ07eHTIjPLq6s56PHDtE8VCnzDQ" className="w-full h-full object-cover" alt="thumbnail 4" />
              </div>
            </div>
          </div>

          {/* Product Buying Parameters */}
          <div className="space-y-6 md:space-y-8">
            <div className="space-y-3">
              <div className="flex gap-2 flex-wrap">
                {product.tags?.map((tag, idx) => (
                  <span
                    key={idx}
                    className="bg-surface-container-high text-on-surface-variant px-2.5 py-1 text-xs font-bold rounded-sm tracking-wide"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <h2 className="font-serif text-2xl md:text-[36px] font-bold text-on-surface leading-tight">
                {product.name}
              </h2>
              {product.englishName && (
                <p className="text-sm font-sans font-medium text-on-surface-variant/60 tracking-wider">
                  {product.englishName}
                </p>
              )}
              {/* Star Rating summary */}
              <div className="flex items-center gap-2 pt-2 text-sm text-on-surface-variant">
                <div className="flex text-primary">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>
                      star
                    </span>
                  ))}
                </div>
                <span className="font-semibold text-on-surface">5.0</span>
                <span className="text-on-surface-variant/50">|</span>
                <span className="underline cursor-pointer" onClick={() => setActiveTab('reviews')}>
                  {reviews.length}개의 리얼한 구매후기
                </span>
              </div>
            </div>

            {/* Price Detail */}
            <div className="border-y border-outline-variant/20 py-5 flex items-baseline gap-4">
              <span className="text-2xl md:text-3xl font-serif font-bold text-primary">
                {product.price.toLocaleString()}원
              </span>
              {product.originalPrice && (
                <>
                  <span className="text-sm text-on-surface-variant/50 line-through">
                    {product.originalPrice.toLocaleString()}원
                  </span>
                  <span className="text-sm font-bold bg-primary-fixed text-primary px-2 py-0.5 rounded-sm">
                    {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
                  </span>
                </>
              )}
            </div>

            {/* Option selection */}
            <div className="space-y-3">
              <label className="block text-xs md:text-sm font-bold text-on-surface uppercase tracking-wider">
                맛 옵션 선택 (Spice Option)
              </label>
              <select
                value={selectedOption}
                onChange={(e) => setSelectedOption(e.target.value)}
                className="w-full bg-surface-container-low border border-outline-variant/30 px-4 py-3 rounded-none focus:outline-none focus:border-primary text-sm font-medium"
              >
                {options.map((opt, idx) => (
                  <option key={idx} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            {/* Quantity Counter */}
            <div className="space-y-3">
              <label className="block text-xs md:text-sm font-bold text-on-surface uppercase tracking-wider">
                수량 (Quantity)
              </label>
              <div className="flex items-center w-36 border border-outline-variant/30 bg-surface-container-low">
                <button
                  onClick={() => handleQuantityChange(quantity - 1)}
                  className="px-4 py-3 text-on-surface-variant hover:text-primary font-bold text-lg select-none cursor-pointer flex-1 text-center"
                >
                  -
                </button>
                <span className="font-bold text-sm text-center flex-1">{quantity}</span>
                <button
                  onClick={() => handleQuantityChange(quantity + 1)}
                  className="px-4 py-3 text-on-surface-variant hover:text-primary font-bold text-lg select-none cursor-pointer flex-1 text-center"
                >
                  +
                </button>
              </div>
            </div>

            {/* Dynamic Pricing Summary */}
            <div className="bg-surface-container p-6 space-y-4 rounded-sm border border-outline-variant/20">
              <div className="flex justify-between items-center text-sm font-medium text-on-surface-variant">
                <span>{product.name} (x{quantity})</span>
                <span>{(product.price * quantity).toLocaleString()}원</span>
              </div>
              {optionSurcharge > 0 && (
                <div className="flex justify-between items-center text-sm font-medium text-on-surface-variant">
                  <span>옵션 추가 금액 (x{quantity})</span>
                  <span>{(optionSurcharge * quantity).toLocaleString()}원</span>
                </div>
              )}
              <div className="border-t border-outline-variant/30 pt-4 flex justify-between items-center">
                <span className="font-sans font-bold text-base text-on-surface">총 주문금액</span>
                <span className="font-serif font-bold text-xl md:text-2xl text-primary">
                  {totalPrice.toLocaleString()}원
                </span>
              </div>
            </div>

            {/* CTA action buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={handleAddToCart}
                className="flex-1 py-5 border-2 border-on-surface font-sans font-semibold text-sm md:text-label-md hover:bg-on-surface hover:text-white transition-all flex items-center justify-center gap-3 cursor-pointer"
              >
                <span className="material-symbols-outlined text-lg md:text-xl">shopping_cart</span>
                Add to Cart
              </button>
              <button
                onClick={handleBuyNow}
                className="flex-1 py-5 bg-primary text-on-primary font-sans font-semibold text-sm md:text-label-md hover:bg-[#842500] transition-colors shadow-sm flex items-center justify-center gap-2 cursor-pointer"
              >
                Buy Now
              </button>
            </div>

            {/* Added confirmation toast overlay inside view */}
            {addedNotification && (
              <div className="bg-secondary text-white text-center py-3.5 rounded-none font-sans font-semibold text-xs tracking-wide animate-pulse">
                ✓ 상품이 장바구니에 담겼습니다. 상단 장바구니 아이콘을 통해 확인하세요.
              </div>
            )}
          </div>
        </div>

        {/* Bottom Tab Layout */}
        <div className="border-t border-outline-variant/30 pt-12">
          {/* Tabs Menu */}
          <div className="flex border-b border-outline-variant/20 mb-8 custom-scroll overflow-x-auto whitespace-nowrap">
            <button
              onClick={() => setActiveTab('desc')}
              className={`pb-4 px-6 font-sans font-bold text-xs md:text-sm tracking-wider cursor-pointer ${
                activeTab === 'desc'
                  ? 'text-primary border-b-2 border-primary font-bold'
                  : 'text-on-surface-variant/60 hover:text-primary'
              }`}
            >
              상품 설명 (Story & Info)
            </button>
            <button
              onClick={() => setActiveTab('reviews')}
              className={`pb-4 px-6 font-sans font-bold text-xs md:text-sm tracking-wider cursor-pointer ${
                activeTab === 'reviews'
                  ? 'text-primary border-b-2 border-primary font-bold'
                  : 'text-on-surface-variant/60 hover:text-primary'
              }`}
            >
              리얼 구매후기 ({reviews.length})
            </button>
            <button
              onClick={() => setActiveTab('qa')}
              className={`pb-4 px-6 font-sans font-bold text-xs md:text-sm tracking-wider cursor-pointer ${
                activeTab === 'qa'
                  ? 'text-primary border-b-2 border-primary font-bold'
                  : 'text-on-surface-variant/60 hover:text-primary'
              }`}
            >
              Q&A 질문 게시판 ({qaPosts.length})
            </button>
            <button
              onClick={() => setActiveTab('shipping')}
              className={`pb-4 px-6 font-sans font-bold text-xs md:text-sm tracking-wider cursor-pointer ${
                activeTab === 'shipping'
                  ? 'text-primary border-b-2 border-primary font-bold'
                  : 'text-on-surface-variant/60 hover:text-primary'
              }`}
            >
              배송 / 반품 / 교환 안내
            </button>
          </div>

          {/* Tab 1: Product Description */}
          {activeTab === 'desc' && (
            <div className="space-y-12 max-w-4xl mx-auto py-4">
              <div className="space-y-6">
                <h3 className="font-serif text-2xl font-bold text-on-surface">40년 어부의 비법, 하안 어부탕</h3>
                <p className="text-on-surface-variant text-sm md:text-body-md leading-relaxed text-justify">
                  {product.longDescription}
                </p>
              </div>

              {/* Specs Table */}
              <div className="bg-surface-container p-6 md:p-8 rounded-sm space-y-4">
                <h4 className="font-serif text-lg font-bold text-on-surface">의무 표기 상세 정보</h4>
                <div className="grid grid-cols-1 gap-3 md:gap-4 border-t border-outline-variant/20 pt-4">
                  {product.specs?.map((spec, idx) => (
                    <div key={idx} className="grid grid-cols-3 text-sm pb-3 border-b border-outline-variant/10">
                      <span className="font-bold text-on-surface col-span-1">{spec.label}</span>
                      <span className="text-on-surface-variant col-span-2">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Story visual card */}
              <div className="bg-deep-brown p-8 md:p-12 text-white text-center rounded-sm space-y-6">
                <span className="text-primary-fixed font-sans text-xs font-bold tracking-widest uppercase">The Process</span>
                <h4 className="font-serif text-xl md:text-2xl font-bold">12시간 뭉근하게 고아낸 슬로우 푸드</h4>
                <p className="font-sans text-xs md:text-sm text-white/80 max-w-2xl mx-auto leading-relaxed">
                  다다밀 하안 어부탕은 인위적인 향료나 점증제를 전혀 사용하지 않습니다. 순수 자연산 민물고기를 오랜 시간 끓여내어 얻은 천연 육수만이 깊고 시원한 맛의 정답입니다.
                </p>
              </div>
            </div>
          )}

          {/* Tab 2: Reviews Tab */}
          {activeTab === 'reviews' && (
            <div className="max-w-4xl mx-auto space-y-8 py-4">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="font-serif text-xl md:text-2xl font-bold text-on-surface">고객 구매 후기</h3>
                  <p className="text-xs text-on-surface-variant mt-1">다다밀 하안 어부탕을 직접 경험해보신 고객님들의 솔직한 목소리입니다.</p>
                </div>
                <button
                  onClick={() => setShowReviewModal(true)}
                  className="bg-primary text-on-primary px-5 py-2.5 text-xs font-semibold hover:opacity-90 transition-opacity cursor-pointer rounded-sm"
                >
                  후기 쓰기
                </button>
              </div>

              {/* Review List */}
              <div className="space-y-6">
                {reviews.map((rev) => (
                  <div key={rev.id} className="bg-surface-container p-6 md:p-8 space-y-4 rounded-sm border border-outline-variant/10">
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="flex text-primary mb-1">
                          {[...Array(rev.rating)].map((_, i) => (
                            <span key={i} className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>
                              star
                            </span>
                          ))}
                          {[...Array(5 - rev.rating)].map((_, i) => (
                            <span key={i} className="material-symbols-outlined text-sm">
                              star
                            </span>
                          ))}
                        </div>
                        <span className="font-semibold text-xs text-on-surface-variant">{rev.author}</span>
                      </div>
                      <span className="text-xs text-on-surface-variant/60">{rev.date}</span>
                    </div>
                    <p className="font-sans text-sm md:text-body-md text-on-surface leading-relaxed">
                      {rev.content}
                    </p>
                    <div className="pt-2 flex justify-between items-center text-xs text-on-surface-variant/70">
                      <span className="bg-surface-container-high px-2 py-1 rounded-sm">상품명: {rev.productName}</span>
                      <button className="flex items-center gap-1 hover:text-primary">
                        <span className="material-symbols-outlined text-sm">thumb_up</span> 도움돼요 {rev.likes}
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Review Modal Form */}
              {showReviewModal && (
                <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
                  <div className="bg-background max-w-lg w-full p-8 space-y-6 rounded-sm border border-outline shadow-2xl">
                    <div className="flex justify-between items-center border-b border-outline-variant/20 pb-4">
                      <h4 className="font-serif text-lg font-bold text-on-surface">소중한 구매후기 작성</h4>
                      <button onClick={() => setShowReviewModal(false)} className="material-symbols-outlined hover:text-primary cursor-pointer">
                        close
                      </button>
                    </div>
                    <form onSubmit={handleAddReview} className="space-y-4">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider mb-2">작성자 이름</label>
                        <input
                          type="text"
                          required
                          value={newReviewAuthor}
                          onChange={(e) => setNewReviewAuthor(e.target.value)}
                          placeholder="홍길동"
                          className="w-full bg-surface-container-low border border-outline-variant/30 px-3 py-2 text-sm rounded-none focus:outline-none focus:border-primary"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider mb-2">별점 선택</label>
                        <select
                          value={newReviewRating}
                          onChange={(e) => setNewReviewRating(Number(e.target.value))}
                          className="w-full bg-surface-container-low border border-outline-variant/30 px-3 py-2 text-sm rounded-none focus:outline-none focus:border-primary"
                        >
                          <option value="5">★★★★★ (5점 만점)</option>
                          <option value="4">★★★★☆ (4점)</option>
                          <option value="3">★★★☆☆ (3점)</option>
                          <option value="2">★★☆☆☆ (2점)</option>
                          <option value="1">★☆☆☆☆ (1점)</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider mb-2">후기 내용</label>
                        <textarea
                          required
                          rows={4}
                          value={newReviewContent}
                          onChange={(e) => setNewReviewContent(e.target.value)}
                          placeholder="어부탕의 맛, 양, 조리 편리성에 대해 솔직한 이야기를 작성해주세요."
                          className="w-full bg-surface-container-low border border-outline-variant/30 p-3 text-sm rounded-none focus:outline-none focus:border-primary"
                        />
                      </div>
                      <div className="pt-4 flex gap-3">
                        <button
                          type="button"
                          onClick={() => setShowReviewModal(false)}
                          className="flex-1 py-3 border border-outline font-semibold text-xs cursor-pointer hover:bg-surface-container"
                        >
                          취소
                        </button>
                        <button
                          type="submit"
                          className="flex-1 py-3 bg-primary text-on-primary font-semibold text-xs cursor-pointer hover:opacity-90"
                        >
                          후기 등록하기
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Tab 3: Q&A Tab */}
          {activeTab === 'qa' && (
            <div className="max-w-4xl mx-auto space-y-8 py-4">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="font-serif text-xl md:text-2xl font-bold text-on-surface">1:1 상품 Q&A</h3>
                  <p className="text-xs text-on-surface-variant mt-1">제품의 성분, 배송 시간, 포장 등 궁금하신 점을 물어보시면 판매자가 상세히 답해드립니다.</p>
                </div>
                <button
                  onClick={() => setShowQaModal(true)}
                  className="bg-primary text-on-primary px-5 py-2.5 text-xs font-semibold hover:opacity-90 transition-opacity cursor-pointer rounded-sm"
                >
                  질문 등록하기
                </button>
              </div>

              {/* Q&A List */}
              <div className="space-y-4">
                {qaPosts.map((qa) => (
                  <div key={qa.id} className="bg-white border border-outline-variant/30 p-6 space-y-4 shadow-sm rounded-sm">
                    <div className="flex justify-between items-start">
                      <div className="flex items-center gap-3">
                        <span
                          className={`text-xs px-2 py-1 font-bold ${
                            qa.status === '답변완료'
                              ? 'bg-secondary-container text-on-secondary-container'
                              : 'bg-surface-container-high text-on-surface-variant'
                          }`}
                        >
                          {qa.status}
                        </span>
                        <h4 className="font-sans font-bold text-sm text-on-surface">{qa.title}</h4>
                      </div>
                      <div className="text-xs text-on-surface-variant/50">
                        {qa.author} <span className="mx-1">|</span> {qa.date}
                      </div>
                    </div>
                    <p className="font-sans text-xs md:text-sm text-on-surface-variant pl-4 border-l-2 border-outline-variant/35 leading-relaxed">
                      {qa.content}
                    </p>
                    {qa.answer && (
                      <div className="bg-surface-container p-4 rounded-sm ml-4 mt-2 space-y-2 text-xs md:text-sm">
                        <div className="flex items-center gap-2">
                          <span className="bg-primary text-on-primary text-[10px] font-bold px-1.5 py-0.5 rounded-sm">답변</span>
                          <span className="font-bold text-on-surface text-xs">다다밀 공식 판매자</span>
                        </div>
                        <p className="text-on-surface-variant font-sans leading-relaxed text-xs">
                          {qa.answer}
                        </p>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Q&A Modal Form */}
              {showQaModal && (
                <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
                  <div className="bg-background max-w-lg w-full p-8 space-y-6 rounded-sm border border-outline shadow-2xl">
                    <div className="flex justify-between items-center border-b border-outline-variant/20 pb-4">
                      <h4 className="font-serif text-lg font-bold text-on-surface">궁금한 점 문의하기</h4>
                      <button onClick={() => setShowQaModal(false)} className="material-symbols-outlined hover:text-primary cursor-pointer">
                        close
                      </button>
                    </div>
                    <form onSubmit={handleAddQa} className="space-y-4">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider mb-2">작성자 이름</label>
                        <input
                          type="text"
                          required
                          value={newQaAuthor}
                          onChange={(e) => setNewQaAuthor(e.target.value)}
                          placeholder="홍길동"
                          className="w-full bg-surface-container-low border border-outline-variant/30 px-3 py-2 text-sm rounded-none focus:outline-none focus:border-primary"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider mb-2">문의 제목</label>
                        <input
                          type="text"
                          required
                          value={newQaTitle}
                          onChange={(e) => setNewQaTitle(e.target.value)}
                          placeholder="배송 혹은 성분 관련 문의합니다."
                          className="w-full bg-surface-container-low border border-outline-variant/30 px-3 py-2 text-sm rounded-none focus:outline-none focus:border-primary"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider mb-2">문의 상세 내용</label>
                        <textarea
                          required
                          rows={4}
                          value={newQaContent}
                          onChange={(e) => setNewQaContent(e.target.value)}
                          placeholder="판매자에게 물어볼 상세 내용을 입력해주세요."
                          className="w-full bg-surface-container-low border border-outline-variant/30 p-3 text-sm rounded-none focus:outline-none focus:border-primary"
                        />
                      </div>
                      <div className="pt-4 flex gap-3">
                        <button
                          type="button"
                          onClick={() => setShowQaModal(false)}
                          className="flex-1 py-3 border border-outline font-semibold text-xs cursor-pointer hover:bg-surface-container"
                        >
                          취소
                        </button>
                        <button
                          type="submit"
                          className="flex-1 py-3 bg-primary text-on-primary font-semibold text-xs cursor-pointer hover:opacity-90"
                        >
                          질문 게시하기
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Tab 4: Shipping/Returns policy info */}
          {activeTab === 'shipping' && (
            <div className="max-w-4xl mx-auto space-y-8 py-4 text-sm text-on-surface-variant leading-relaxed">
              <div className="space-y-4">
                <h4 className="font-serif text-lg font-bold text-on-surface">배송 안내</h4>
                <p>
                  - 다다밀 하안 어부탕은 어탕 전용 영하 35도 이하 초저온 안심 냉동 탑차를 통해 신선함을 원형 그대로 유지하여 가정까지 배송해 드립니다.
                </p>
                <p>
                  - 오후 2시 이전 주문 및 결제 완료 건에 한하여 당일 즉시 발송되며, 일반적으로 발송 익일 받아보실 수 있습니다. (도서 산간 지역 및 명절 시즌의 경우 1~2 영업일 가량 소요될 수 있습니다)
                </p>
                <p>
                  - 기본 배송비는 3,000원이며, 40,000원 이상 결제 시 무료 배송 서비스가 제공됩니다.
                </p>
              </div>

              <div className="space-y-4 pt-4 border-t border-outline-variant/25">
                <h4 className="font-serif text-lg font-bold text-on-surface">교환 및 반품 안내</h4>
                <p>
                  - 식품의 안전성과 품질 보호를 위해, 배송 완료 이후 고객님의 변심에 의한 단순 반품 및 환불은 제품 수령 특성상 불가능하오니 양해 바랍니다.
                </p>
                <p>
                  - 상품의 심각한 파손, 배송 중 완제품 해동 변질, 수량 오배송 등의 귀책이 확인될 경우, 수령 직후 촬영한 사진과 함께 고객센터 또는 1:1 게시판을 통해 접수해주시면 확인 즉시 재발송이나 100% 환불 처리해 드립니다.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
