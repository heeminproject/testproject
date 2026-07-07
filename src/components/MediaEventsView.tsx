import React, { useState } from 'react';
import { MediaArticle } from '../types';
import { INITIAL_MEDIA } from '../data';

export default function MediaEventsView() {
  const [filter, setFilter] = useState<'all' | 'media' | 'event'>('all');
  const [selectedArticle, setSelectedArticle] = useState<MediaArticle | null>(null);

  const filteredArticles =
    filter === 'all'
      ? INITIAL_MEDIA
      : INITIAL_MEDIA.filter((item) => item.type === filter);

  return (
    <div className="animate-fadeIn min-h-screen bg-background py-12 md:py-20 font-sans">
      <div className="max-w-container-max mx-auto px-6 md:px-margin-desktop">
        {/* Header Summary */}
        <div className="max-w-xl mb-12 md:mb-16">
          <span className="text-primary font-sans font-bold text-xs tracking-widest uppercase block mb-3">
            Media Features & Special Offers
          </span>
          <h1 className="font-serif text-3xl md:text-[44px] font-bold text-on-surface">소식 & 이벤트</h1>
          <p className="mt-4 text-on-surface-variant text-sm md:text-body-md leading-relaxed">
            KBS 6시 내고향 출연 방송 정보 및 다다밀 고객님들을 위한 풍성한 활력 한정 혜택을 전해드립니다.
          </p>
        </div>

        {/* Tab Filters */}
        <div className="flex gap-4 border-b border-outline-variant/20 pb-6 mb-12">
          <button
            onClick={() => setFilter('all')}
            className={`px-6 py-3 text-xs md:text-sm font-semibold tracking-wider transition-all cursor-pointer ${
              filter === 'all'
                ? 'bg-primary text-on-primary font-bold'
                : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high'
            }`}
          >
            전체 소식
          </button>
          <button
            onClick={() => setFilter('media')}
            className={`px-6 py-3 text-xs md:text-sm font-semibold tracking-wider transition-all cursor-pointer ${
              filter === 'media'
                ? 'bg-primary text-on-primary font-bold'
                : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high'
            }`}
          >
            방송 및 보도자료
          </button>
          <button
            onClick={() => setFilter('event')}
            className={`px-6 py-3 text-xs md:text-sm font-semibold tracking-wider transition-all cursor-pointer ${
              filter === 'event'
                ? 'bg-primary text-on-primary font-bold'
                : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high'
            }`}
          >
            진행중인 이벤트
          </button>
        </div>

        {/* Grid Catalog */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {filteredArticles.map((item) => (
            <article
              key={item.id}
              className="bg-white border border-outline-variant/25 rounded-sm overflow-hidden flex flex-col md:flex-row h-full group hover:shadow-xl transition-shadow cursor-pointer"
              onClick={() => {
                setSelectedArticle(item);
              }}
            >
              {/* Image side */}
              <div className="md:w-2/5 aspect-[4/3] md:aspect-auto overflow-hidden bg-surface-container-low relative">
                <img
                  src={item.image}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  alt={item.title}
                />
                <span className="absolute top-3 left-3 bg-[#c89b5c] text-on-surface text-[9px] font-bold px-2 py-1 tracking-widest uppercase rounded-sm">
                  {item.type === 'media' ? 'NEWS' : 'EVENT'}
                </span>
              </div>

              {/* Text info side */}
              <div className="p-6 md:p-8 md:w-3/5 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex justify-between items-center text-[10px] md:text-xs text-on-surface-variant/50 font-bold">
                    <span>{item.source}</span>
                    <span>{item.date}</span>
                  </div>
                  <h3 className="font-serif text-base md:text-lg font-bold text-on-surface group-hover:text-primary transition-colors leading-snug">
                    {item.title}
                  </h3>
                  <p className="font-sans text-xs md:text-sm text-on-surface-variant leading-relaxed line-clamp-3">
                    {item.summary}
                  </p>
                </div>
                <div className="pt-4 flex items-center gap-1.5 text-xs text-primary font-bold group-hover:translate-x-1.5 transition-transform mt-4 md:mt-0">
                  더 알아보기 <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Article Detail Modal */}
      {selectedArticle && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-background max-w-2xl w-full rounded-sm border border-outline shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            {/* Header image banner */}
            <div className="relative h-64 md:h-80 w-full overflow-hidden flex-shrink-0">
              <img
                src={selectedArticle.image}
                className="w-full h-full object-cover"
                alt={selectedArticle.title}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
              <button
                onClick={() => setSelectedArticle(null)}
                className="absolute top-4 right-4 bg-black/50 hover:bg-black/80 text-white w-10 h-10 rounded-full flex items-center justify-center cursor-pointer transition-colors"
                title="닫기"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
              <div className="absolute bottom-6 left-6 right-6 text-white space-y-2">
                <span className="inline-block bg-[#c89b5c] text-on-surface text-[10px] font-bold px-2.5 py-1 tracking-widest uppercase rounded-sm">
                  {selectedArticle.type === 'media' ? 'NEWS' : 'EVENT'}
                </span>
                <h2 className="font-serif text-lg md:text-2xl font-bold leading-tight drop-shadow-md">
                  {selectedArticle.title}
                </h2>
              </div>
            </div>

            {/* Scrollable content body */}
            <div className="p-6 md:p-8 space-y-6 overflow-y-auto custom-scroll flex-grow text-on-surface-variant">
              <div className="flex justify-between items-center text-xs border-b border-outline-variant/20 pb-4">
                <span className="font-bold text-on-surface">출처: {selectedArticle.source}</span>
                <span className="text-on-surface-variant/60">{selectedArticle.date}</span>
              </div>

              <div className="font-sans text-sm md:text-base leading-relaxed space-y-4 text-justify">
                <p className="font-medium text-on-surface">
                  {selectedArticle.summary}
                </p>
                <p>
                  다다밀 하안 어부탕은 오랜 세월 동안 한결같은 온도의 불길을 지켜온 명인 김성호 어부의 자부심과 함안의 청정한 물줄기가 빚어낸 결실입니다.
                  매일 한정된 수량만을 정성껏 끓여내어 가장 완벽한 상태의 급속 초냉동 공법을 거쳐 식탁 위까지 안전하게 배송해 드립니다.
                </p>
                <p>
                  {selectedArticle.type === 'event' ? (
                    <strong className="text-primary block mt-4 bg-primary-fixed/30 p-4 border-l-4 border-primary">
                      💡 특별 혜택 안내: 본 혜택과 특가는 현재 온라인 공식 스토어에서 주문하시는 모든 고객분들께 실시간으로 자동 적용되고 있습니다. 장바구니에 상품을 담고 첫구매 쿠폰코드 'DADAMEAL10'을 기입하여 완벽한 할인을 누려보세요!
                    </strong>
                  ) : (
                    <span className="block mt-4 italic text-xs text-on-surface-variant/70">
                      * 본 보도 자료 및 상세 방송 풀버전은 KBS 공식 홈페이지 내 '6시 내고향' 다시보기 서비스를 통해서도 확인하실 수 있습니다.
                    </span>
                  )}
                </p>
              </div>

              <div className="pt-6 border-t border-outline-variant/15 flex justify-end">
                <button
                  onClick={() => setSelectedArticle(null)}
                  className="bg-on-surface text-white font-sans font-semibold text-xs px-6 py-3 cursor-pointer hover:opacity-90"
                >
                  닫기
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
