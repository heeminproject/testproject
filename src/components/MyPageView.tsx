import React from 'react';
import { ActiveScreen } from '../types';

interface OrderHistoryItem {
  orderId: string;
  date: string;
  items: { name: string; quantity: number; option: string }[];
  totalPaid: number;
  status: string;
}

interface MyPageViewProps {
  userEmail: string | null;
  orders: OrderHistoryItem[];
  setActiveScreen: (screen: ActiveScreen) => void;
  setSelectedProductId: (id: string | null) => void;
}

export default function MyPageView({
  userEmail,
  orders,
  setActiveScreen,
  setSelectedProductId,
}: MyPageViewProps) {
  const displayEmail = userEmail || 'guest@gmail.com';
  const userName = displayEmail.split('@')[0];

  return (
    <div className="animate-fadeIn min-h-screen bg-background py-12 md:py-20 font-sans">
      <div className="max-w-container-max mx-auto px-6 md:px-margin-desktop">
        <h1 className="font-serif text-3xl md:text-[44px] font-bold text-on-surface mb-12">마이페이지</h1>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 items-start">
          {/* Profile Card Summary */}
          <div className="lg:col-span-1 bg-surface-container p-6 md:p-8 space-y-6 border border-outline-variant/30 rounded-sm shadow-sm">
            <div className="space-y-2">
              <span className="text-[10px] uppercase font-bold tracking-widest text-primary">Membership profile</span>
              <h3 className="font-serif text-xl font-bold text-on-surface">{userName} 님</h3>
              <p className="text-xs text-on-surface-variant/75">{displayEmail}</p>
            </div>

            <div className="border-t border-outline-variant/20 pt-4 space-y-4">
              <div className="flex justify-between items-center text-xs">
                <span className="text-on-surface-variant font-medium">회원 등급</span>
                <span className="font-bold text-primary">골드 파트너</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-on-surface-variant font-medium">사용 가능한 쿠폰</span>
                <span className="font-bold text-on-surface">1 장</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-on-surface-variant font-medium">보유한 적립금</span>
                <span className="font-bold text-on-surface">3,500 원</span>
              </div>
            </div>
          </div>

          {/* Main Dashboard Space */}
          <div className="lg:col-span-3 space-y-12">
            {/* Quick status progress board */}
            <div className="bg-white border border-outline-variant/20 p-6 md:p-8 rounded-sm grid grid-cols-4 text-center shadow-sm gap-2">
              <div className="space-y-2 border-r border-outline-variant/10">
                <span className="material-symbols-outlined text-primary text-3xl">credit_card</span>
                <p className="text-[11px] md:text-xs text-on-surface-variant font-semibold">결제완료</p>
                <p className="font-bold text-sm md:text-lg text-on-surface">
                  {orders.filter((o) => o.status === '결제완료').length}
                </p>
              </div>
              <div className="space-y-2 border-r border-outline-variant/10">
                <span className="material-symbols-outlined text-primary text-3xl">inventory_2</span>
                <p className="text-[11px] md:text-xs text-on-surface-variant font-semibold">배송준비</p>
                <p className="font-bold text-sm md:text-lg text-on-surface">
                  {orders.filter((o) => o.status === '배송준비').length}
                </p>
              </div>
              <div className="space-y-2 border-r border-outline-variant/10">
                <span className="material-symbols-outlined text-primary text-3xl">local_shipping</span>
                <p className="text-[11px] md:text-xs text-on-surface-variant font-semibold">배송중</p>
                <p className="font-bold text-sm md:text-lg text-on-surface">
                  {orders.filter((o) => o.status === '배송중').length}
                </p>
              </div>
              <div className="space-y-2">
                <span className="material-symbols-outlined text-primary text-3xl">check_box</span>
                <p className="text-[11px] md:text-xs text-on-surface-variant font-semibold">배송완료</p>
                <p className="font-bold text-sm md:text-lg text-on-surface">
                  {orders.filter((o) => o.status === '배송완료').length}
                </p>
              </div>
            </div>

            {/* Recent Orders Table */}
            <div className="bg-white border border-outline-variant/20 rounded-sm p-6 md:p-8 space-y-6 shadow-sm">
              <h3 className="font-serif text-lg md:text-xl font-bold text-on-surface border-b border-outline-variant/15 pb-4 flex justify-between items-center">
                <span>최근 주문 내역</span>
                <span className="text-xs text-on-surface-variant font-normal">총 {orders.length}건의 주문</span>
              </h3>

              {orders.length === 0 ? (
                <div className="text-center py-12 text-on-surface-variant/60 text-xs md:text-sm space-y-4">
                  <p>최근 주문 내역이 없습니다.</p>
                  <button
                    onClick={() => {
                      setActiveScreen(ActiveScreen.Products);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="bg-primary text-on-primary px-6 py-2.5 font-semibold text-xs cursor-pointer hover:bg-[#842500]"
                  >
                    어부탕 구경하러 가기
                  </button>
                </div>
              ) : (
                <div className="divide-y divide-outline-variant/10">
                  {orders.map((ord, idx) => (
                    <div key={idx} className="py-6 first:pt-0 last:pb-0 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-3">
                          <span className="font-mono text-xs font-semibold text-primary">{ord.orderId}</span>
                          <span className="text-xs text-on-surface-variant/50">|</span>
                          <span className="text-xs text-on-surface-variant">{ord.date}</span>
                        </div>
                        {ord.items.map((item, itemIdx) => (
                          <p key={itemIdx} className="font-sans font-bold text-sm text-on-surface">
                            {item.name} ({item.option}) x{item.quantity}
                          </p>
                        ))}
                        <p className="text-xs text-on-surface-variant/75">
                          결제 금액: <strong className="text-on-surface font-bold">{ord.totalPaid.toLocaleString()}원</strong>
                        </p>
                      </div>

                      <div className="flex md:flex-col items-end gap-3 w-full md:w-auto justify-between md:justify-center">
                        <span className="bg-secondary-container text-on-secondary-container px-3 py-1 text-xs font-bold rounded-sm">
                          {ord.status}
                        </span>
                        <button
                          onClick={() => {
                            alert('운송장 번호가 미등록된 가상 배송 단계입니다.');
                          }}
                          className="text-xs text-primary underline font-semibold hover:opacity-80 cursor-pointer"
                        >
                          배송 추적
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
