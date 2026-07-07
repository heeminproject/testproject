import React from 'react';
import { ActiveScreen } from '../types';

interface OrderConfirmationViewProps {
  orderDetails: {
    orderId: string;
    name: string;
    phone: string;
    address: string;
    memo: string;
    items: any[];
    totalPaid: number;
    date: string;
  } | null;
  setActiveScreen: (screen: ActiveScreen) => void;
}

export default function OrderConfirmationView({
  orderDetails,
  setActiveScreen,
}: OrderConfirmationViewProps) {
  const defaultDetails = {
    orderId: 'DDM-20260706-9812',
    name: '김홍도',
    phone: '010-1234-5678',
    address: '경남 함안군 가야읍 말산리 다다밀 본가',
    memo: '조심히 안전하게 배송해 주세요.',
    items: [{ name: '하안 어부탕 대용량 (750g)', quantity: 2, option: '보통맛' }],
    totalPaid: 31800,
    date: new Date().toLocaleDateString(),
  };

  const details = orderDetails || defaultDetails;

  return (
    <div className="animate-fadeIn min-h-screen bg-background py-16 md:py-24 font-sans text-center">
      <div className="max-w-2xl mx-auto px-6 space-y-10">
        {/* Success Icon */}
        <div className="w-24 h-24 bg-primary/10 text-primary mx-auto rounded-full flex items-center justify-center">
          <span className="material-symbols-outlined text-5xl">task_alt</span>
        </div>

        {/* Header Message */}
        <div className="space-y-3">
          <span className="text-primary font-bold text-xs md:text-label-md uppercase tracking-widest block">
            Thank you for your order
          </span>
          <h1 className="font-serif text-3xl md:text-[40px] font-bold text-on-surface leading-tight">
            주문이 완료되었습니다!
          </h1>
          <p className="text-on-surface-variant text-sm md:text-body-md max-w-lg mx-auto">
            40년 어부의 깊은 정성을 담은 하안 어부탕을 가장 신선하고 안전하게 포장하여 댁까지 신속히 배송해 드리겠습니다.
          </p>
        </div>

        {/* Order Receipt Card */}
        <div className="bg-white border border-outline-variant/30 text-left p-6 md:p-10 space-y-6 shadow-sm rounded-sm">
          <div className="flex justify-between items-center border-b border-outline-variant/10 pb-4">
            <span className="font-sans font-bold text-sm text-on-surface uppercase tracking-wider">주문 내역 정보</span>
            <span className="text-xs font-mono text-on-surface-variant/70">{details.orderId}</span>
          </div>

          <div className="space-y-4 text-xs md:text-sm">
            <div className="flex justify-between">
              <span className="text-on-surface-variant font-bold">주문 일시</span>
              <span className="text-on-surface font-medium">{details.date}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-on-surface-variant font-bold">수령인</span>
              <span className="text-on-surface font-medium">{details.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-on-surface-variant font-bold">연락처</span>
              <span className="text-on-surface font-medium">{details.phone}</span>
            </div>
            <div className="flex justify-between items-start">
              <span className="text-on-surface-variant font-bold">배송지 주소</span>
              <span className="text-on-surface font-medium text-right max-w-xs">{details.address}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-on-surface-variant font-bold">배송 메모</span>
              <span className="text-on-surface font-medium">{details.memo}</span>
            </div>

            <div className="border-t border-outline-variant/10 pt-4 space-y-2">
              <span className="text-on-surface-variant font-bold block mb-2">구매 상품</span>
              {details.items.map((item, idx) => (
                <div key={idx} className="flex justify-between text-xs text-on-surface-variant">
                  <span>
                    {item.name} ({item.option || '보통맛'}) x{item.quantity}
                  </span>
                  <span>{(item.price ? item.price * item.quantity : details.totalPaid).toLocaleString()}원</span>
                </div>
              ))}
            </div>

            <div className="border-t border-outline-variant/15 pt-4 flex justify-between items-center text-sm md:text-base font-bold">
              <span className="text-on-surface">총 결제 완료 금액</span>
              <span className="text-primary font-serif text-lg md:text-xl">{details.totalPaid.toLocaleString()}원</span>
            </div>
          </div>
        </div>

        {/* Expected delivery warning */}
        <div className="bg-surface-container p-5 rounded-sm border border-outline-variant/15 flex gap-4 items-start text-left">
          <span className="material-symbols-outlined text-primary">airport_shuttle</span>
          <div className="space-y-1">
            <h5 className="font-sans font-bold text-xs text-on-surface">냉동 탑차 안심 새벽 배송 예정</h5>
            <p className="text-[11px] text-on-surface-variant leading-relaxed">
              오후 2시 이전 주문으로 당일 어부탕 전용 포장되어 발송됩니다. 내일 중 냉동 상태를 그대로 유지한 채 신선 배송됩니다. 수령 후 즉시 냉동고에 보관해 주십시오.
            </p>
          </div>
        </div>

        {/* Back buttons */}
        <div className="flex flex-col sm:flex-row gap-4 pt-4">
          <button
            onClick={() => {
              setActiveScreen(ActiveScreen.MyPage);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex-1 py-4 border border-outline font-sans font-semibold text-xs cursor-pointer hover:bg-surface-container"
          >
            주문 배송 조회
          </button>
          <button
            onClick={() => {
              setActiveScreen(ActiveScreen.Home);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex-1 py-4 bg-primary text-on-primary font-sans font-semibold text-xs hover:bg-[#842500] cursor-pointer shadow-sm"
          >
            홈페이지로 돌아가기
          </button>
        </div>
      </div>
    </div>
  );
}
