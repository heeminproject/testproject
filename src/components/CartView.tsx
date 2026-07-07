import React, { useState } from 'react';
import { CartItem, ActiveScreen } from '../types';

interface CartViewProps {
  cart: CartItem[];
  updateCartQuantity: (index: number, delta: number) => void;
  removeFromCart: (index: number) => void;
  clearCart: () => void;
  onPlaceOrder: (details: { name: string; phone: string; address: string; memo: string }) => void;
  setActiveScreen: (screen: ActiveScreen) => void;
}

export default function CartView({
  cart,
  updateCartQuantity,
  removeFromCart,
  clearCart,
  onPlaceOrder,
  setActiveScreen,
}: CartViewProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [memo, setMemo] = useState('조심히 안전하게 배송해 주세요.');
  const [couponCode, setCouponCode] = useState('');
  const [discountApplied, setDiscountApplied] = useState(false);
  const [couponError, setCouponError] = useState('');
  const [validationError, setValidationError] = useState('');

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (couponCode.trim().toUpperCase() === 'DADAMEAL10') {
      setDiscountApplied(true);
      setCouponError('');
    } else {
      setCouponError('유효하지 않은 쿠폰 코드입니다. (힌트: DADAMEAL10)');
      setDiscountApplied(false);
    }
  };

  // Pricing calculations
  const totalItemCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const totalProductPrice = cart.reduce((acc, item) => {
    let optionPrice = 0;
    if (item.selectedOption.includes('매운맛')) optionPrice = 500;
    if (item.selectedOption.includes('초매운맛')) optionPrice = 1000;
    return acc + (item.product.price + optionPrice) * item.quantity;
  }, 0);

  const shippingFee = totalProductPrice >= 40000 || totalProductPrice === 0 ? 0 : 3000;
  const discountAmount = discountApplied ? Math.round(totalProductPrice * 0.1) : 0;
  const finalPrice = totalProductPrice + shippingFee - discountAmount;

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;
    if (!name.trim() || !phone.trim() || !address.trim()) {
      setValidationError('배송 정보를 모든 항목에 맞게 기입해 주세요.');
      return;
    }

    setValidationError('');
    onPlaceOrder({
      name,
      phone,
      address,
      memo,
    });
  };

  return (
    <div className="animate-fadeIn min-h-screen bg-background py-12 md:py-20 font-sans">
      <div className="max-w-container-max mx-auto px-6 md:px-margin-desktop">
        <h1 className="font-serif text-3xl md:text-[44px] font-bold text-on-surface mb-12">장바구니 & 주문 결제</h1>

        {cart.length === 0 ? (
          <div className="text-center py-20 bg-white border border-outline-variant/30 space-y-6">
            <span className="material-symbols-outlined text-6xl text-on-surface-variant/40">shopping_cart_off</span>
            <p className="font-sans text-base text-on-surface-variant font-medium">장바구니가 비어 있습니다.</p>
            <button
              onClick={() => setActiveScreen(ActiveScreen.Products)}
              className="bg-primary text-on-primary px-8 py-3.5 font-semibold text-xs cursor-pointer hover:bg-[#842500]"
            >
              어부탕 주문하러 가기
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
            {/* Left Col: Cart Items and Shipping Form */}
            <div className="lg:col-span-2 space-y-12">
              {/* Item List */}
              <div className="bg-white border border-outline-variant/20 rounded-sm overflow-hidden p-6 md:p-8 space-y-6 shadow-sm">
                <h3 className="font-serif text-lg md:text-xl font-bold text-on-surface border-b border-outline-variant/10 pb-4">
                  선택한 어부탕 세트 ({cart.length}개)
                </h3>

                <div className="divide-y divide-outline-variant/10">
                  {cart.map((item, idx) => {
                    let optPrice = 0;
                    if (item.selectedOption.includes('매운맛')) optPrice = 500;
                    if (item.selectedOption.includes('초매운맛')) optPrice = 1000;
                    const itemUnitPrice = item.product.price + optPrice;

                    return (
                      <div key={idx} className="py-6 flex flex-col sm:flex-row gap-6 items-start sm:items-center justify-between first:pt-0 last:pb-0">
                        <div className="flex gap-4 items-center">
                          <div className="w-20 h-20 bg-surface-container-low border border-outline-variant/10 rounded-sm overflow-hidden flex-shrink-0">
                            <img src={item.product.image} className="w-full h-full object-cover" alt={item.product.name} />
                          </div>
                          <div>
                            <h4 className="font-serif font-bold text-sm text-on-surface">{item.product.name}</h4>
                            <p className="text-xs text-primary font-semibold mt-1">옵션: {item.selectedOption}</p>
                            <p className="text-xs text-on-surface-variant/70 mt-1">단가: {itemUnitPrice.toLocaleString()}원</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-6 w-full sm:w-auto justify-between sm:justify-end">
                          {/* Quantity Counter */}
                          <div className="flex items-center border border-outline-variant/30 bg-surface-container-low rounded-sm">
                            <button
                              onClick={() => updateCartQuantity(idx, -1)}
                              className="px-2.5 py-1 text-on-surface-variant hover:text-primary font-bold cursor-pointer"
                            >
                              -
                            </button>
                            <span className="px-3 font-semibold text-xs">{item.quantity}</span>
                            <button
                              onClick={() => updateCartQuantity(idx, 1)}
                              className="px-2.5 py-1 text-on-surface-variant hover:text-primary font-bold cursor-pointer"
                            >
                              +
                            </button>
                          </div>

                          <div className="text-right flex-shrink-0">
                            <p className="font-serif font-bold text-sm text-on-surface">
                              {(itemUnitPrice * item.quantity).toLocaleString()}원
                            </p>
                            <button
                              onClick={() => removeFromCart(idx)}
                              className="text-xs text-red-600 font-bold hover:underline mt-1 cursor-pointer"
                            >
                              삭제
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Delivery Info Form */}
              <div className="bg-white border border-outline-variant/20 rounded-sm p-6 md:p-8 space-y-6 shadow-sm">
                <h3 className="font-serif text-lg md:text-xl font-bold text-on-surface border-b border-outline-variant/10 pb-4">
                  배송 정보 입력
                </h3>

                <form onSubmit={handleSubmitOrder} id="shipping-form" className="space-y-6">
                  {validationError && (
                    <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 text-xs font-semibold rounded-none">
                      {validationError}
                    </div>
                  )}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-on-surface mb-2">받으실 분 성함</label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="성함을 입력하세요"
                        className="w-full bg-surface-container-low border border-outline-variant/30 px-4 py-3 text-sm focus:outline-none focus:border-primary rounded-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-on-surface mb-2">연락처 전화번호</label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="010-0000-0000"
                        className="w-full bg-surface-container-low border border-outline-variant/30 px-4 py-3 text-sm focus:outline-none focus:border-primary rounded-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-on-surface mb-2">배송지 주소</label>
                    <input
                      type="text"
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="도로명 주소 및 상세 주소를 정확히 기재해 주세요."
                      className="w-full bg-surface-container-low border border-outline-variant/30 px-4 py-3 text-sm focus:outline-none focus:border-primary rounded-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-on-surface mb-2">배송 요청 사항</label>
                    <select
                      value={memo}
                      onChange={(e) => setMemo(e.target.value)}
                      className="w-full bg-surface-container-low border border-outline-variant/30 px-4 py-3 text-sm focus:outline-none focus:border-primary rounded-none mb-3"
                    >
                      <option value="조심히 안전하게 배송해 주세요.">조심히 안전하게 배송해 주세요.</option>
                      <option value="부재 시 경비실에 맡겨 주세요.">부재 시 경비실에 맡겨 주세요.</option>
                      <option value="문 앞에 두고 가신 후 문자 한 통 부탁드립니다.">문 앞에 두고 가신 후 문자 한 통 부탁드립니다.</option>
                      <option value="직접 수령하겠습니다.">직접 수령하겠습니다.</option>
                    </select>
                  </div>
                </form>
              </div>
            </div>

            {/* Right Col: Price summary & Promo code */}
            <div className="space-y-8">
              {/* Promo code area */}
              <div className="bg-white border border-outline-variant/20 rounded-sm p-6 shadow-sm space-y-4">
                <h4 className="font-serif font-bold text-on-surface">할인 쿠폰 등록</h4>
                <p className="text-xs text-on-surface-variant">다다밀 첫 구매 할인 10% 쿠폰 코드: <strong className="text-primary select-all">DADAMEAL10</strong></p>
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <input
                    type="text"
                    placeholder="쿠폰 코드 입력"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    className="flex-grow bg-surface-container-low border border-outline-variant/30 px-3 py-2 text-xs rounded-none focus:outline-none focus:border-primary"
                  />
                  <button
                    type="submit"
                    className="bg-on-surface text-white px-4 py-2 text-xs font-bold hover:opacity-90 cursor-pointer"
                  >
                    적용
                  </button>
                </form>
                {discountApplied && (
                  <p className="text-xs text-primary font-semibold">✓ 10% 브랜드 첫구매 할인 쿠폰이 정상 적용되었습니다!</p>
                )}
                {couponError && (
                  <p className="text-xs text-red-600 font-semibold">{couponError}</p>
                )}
              </div>

              {/* Price calculations summary card */}
              <div className="bg-surface-container p-6 md:p-8 rounded-sm border border-outline-variant/20 space-y-5">
                <h4 className="font-serif text-lg font-bold text-on-surface border-b border-outline-variant/25 pb-3">
                  최종 결제 내역
                </h4>

                <div className="space-y-3.5 text-sm">
                  <div className="flex justify-between items-center text-on-surface-variant">
                    <span>총 상품 주문수</span>
                    <span className="font-bold">{totalItemCount}개</span>
                  </div>
                  <div className="flex justify-between items-center text-on-surface-variant">
                    <span>어부탕 주문금액</span>
                    <span className="font-semibold">{totalProductPrice.toLocaleString()}원</span>
                  </div>
                  <div className="flex justify-between items-center text-on-surface-variant">
                    <span>냉동 안심 배송비</span>
                    <span className="font-semibold">
                      {shippingFee > 0 ? `${shippingFee.toLocaleString()}원` : '무료 배송 (4만원 이상)'}
                    </span>
                  </div>
                  {discountApplied && (
                    <div className="flex justify-between items-center text-primary font-semibold">
                      <span>쿠폰 10% 할인</span>
                      <span>-{discountAmount.toLocaleString()}원</span>
                    </div>
                  )}
                </div>

                <div className="border-t border-outline-variant/30 pt-4 flex justify-between items-end">
                  <span className="font-sans font-bold text-sm text-on-surface">최종 결제 금액</span>
                  <span className="font-serif font-bold text-2xl text-primary">{finalPrice.toLocaleString()}원</span>
                </div>

                <div className="pt-4">
                  <button
                    onClick={handleSubmitOrder}
                    className="w-full bg-primary text-on-primary py-5 font-sans font-semibold text-sm md:text-label-md hover:bg-[#842500] transition-colors shadow-md flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-xl">credit_card</span>
                    위 금액으로 주문 결제하기
                  </button>
                </div>

                <p className="text-[11px] text-on-surface-variant/60 leading-relaxed text-center">
                  * 무통장 입금 및 간편 결제가 모의 지원됩니다. 실제 결제 및 대금이 청구되지 않는 가상 결제 데모 단계입니다.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
