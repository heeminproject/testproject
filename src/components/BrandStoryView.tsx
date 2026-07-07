import React from 'react';
import { ActiveScreen } from '../types';

interface BrandStoryViewProps {
  setActiveScreen: (screen: ActiveScreen) => void;
}

export default function BrandStoryView({ setActiveScreen }: BrandStoryViewProps) {
  return (
    <div className="animate-fadeIn min-h-screen bg-background">
      {/* Header Banner */}
      <section className="relative h-[40vh] md:h-[50vh] flex items-center justify-center text-center text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://lh3.googleusercontent.com/aida/AP1WRLtKI-5OLaw7pXqYu-T59jEMNmBfcMRQYwVeaayclqnGQUWgI5A3lmkqbI93lY4IcTADS5PJlb73mtx87LAS9RMxEAb5KuOvFNnOqr70PC3KuAuICGKSFipCAZwZVqrhXaYAOji0yy2d0HYOJytmjKEmBr8Lx7rcL3MsOXbsTFVi3niLjatph0hfDwXIyyaBN4WR7QTGEqISXNjJWFKbnMhnZPTONW3bmDXW_TUK5JItMiaOzteKWiMMTFg"
            className="w-full h-full object-cover brightness-[0.4]"
            alt="Brand Story Banner"
          />
        </div>
        <div className="relative z-10 space-y-4 px-6">
          <span className="font-sans font-semibold text-xs md:text-label-md tracking-[0.3em] uppercase text-primary-fixed">
            Our Heritage
          </span>
          <h1 className="font-serif text-3xl md:text-[52px] font-bold tracking-tight">다다밀 이야기</h1>
          <p className="font-sans text-sm md:text-body-lg text-white/80 max-w-xl mx-auto">
            자연을 닮은 고집, 40년 어부의 정직한 한 그릇
          </p>
        </div>
      </section>

      {/* Intro Philosophy */}
      <section className="py-16 md:py-24 max-w-4xl mx-auto px-6 text-center space-y-8">
        <span className="text-primary font-sans font-bold text-xs md:text-label-md tracking-widest uppercase block">
          Since 1984
        </span>
        <h2 className="font-serif text-2xl md:text-[38px] font-bold text-on-surface leading-tight">
          "맛은 정직합니다.<br className="sm:hidden" /> 요령 피우지 않는 것, 그것이 전부입니다."
        </h2>
        <div className="h-1 w-20 bg-primary mx-auto"></div>
        <p className="font-sans text-sm md:text-body-md text-on-surface-variant leading-relaxed text-justify sm:text-center max-w-2xl mx-auto">
          다다밀 하안 어부탕의 시작은 거창한 레시피가 아니었습니다. 매일 새벽 함안의 맑은 남강 줄기에서 그물을 올리던 김성호 어부의 일상에서 출발했습니다.
          가장 좋은 고기는 자연이 키운다는 믿음, 그리고 그 자연의 은혜를 온전히 전하기 위해서는 오직 시간과 정성만이 필요하다는 철학이 다다밀의 뿌리입니다.
        </p>
      </section>

      {/* The Master Story (Split View) */}
      <section className="py-16 bg-surface-container-low border-y border-outline-variant/10">
        <div className="max-w-container-max mx-auto px-6 md:px-margin-desktop grid md:grid-cols-2 gap-12 items-center">
          <div className="aspect-[4/5] md:aspect-square lg:aspect-[4/3] rounded-sm overflow-hidden shadow-md">
            <img
              src="https://lh3.googleusercontent.com/aida/AP1WRLsWob3EdEkiLWNplLUVnjEkz2CvABg2lXCz5b2upwDP7Bimx7OBCLmknG27gVmmLsX5xqpQfpZ7njGqBuZ5gmEKkDl4nEe4QGjk5zyShf-i9m2zg1pemNNkIcHUa4CbHu9c4tqORdej9i7ZNoNFBFwVi3WO2B8ImAKXIiD2SfYzXiHd5QoY7wd12aGi8Cxuopszp6C96NcJAkmVlzYXZgNkzAsHBrWEYIfvQLlpxtYvLh24VaL_k21-k_hL"
              className="w-full h-full object-cover"
              alt="Artisanal fisherman handcrafting"
            />
          </div>
          <div className="space-y-6 md:space-y-8">
            <h3 className="font-serif text-2xl md:text-headline-md font-bold text-on-surface leading-tight">
              40년을 강가에서 지켜온 고집
            </h3>
            <p className="font-sans text-sm md:text-body-md text-on-surface-variant leading-relaxed">
              경남 함안 하안천과 남강이 만나는 길목은 수질이 맑고 유량이 풍부해 건강한 자연산 민물고기가 많이 서식하기로 유명합니다. 김성호 마스터 어부는 40년 전 처음 그물을 던진 날부터 지금까지 오직 함안의 물줄기만을 지켜왔습니다.
            </p>
            <p className="font-sans text-sm md:text-body-md text-on-surface-variant leading-relaxed">
              "민물고기 요리는 다루기 까다롭습니다. 흙내와 비린내를 완벽히 잡으면서도 고기 자체의 진한 영양과 풍미를 살려내는 것은 기계로는 절대 불가능한 영역입니다. 고기의 눈빛과 강줄기의 온도, 그리고 불의 세기를 보며 감각적으로 끓여내야 하죠."
            </p>
            <div className="pt-4 flex items-center gap-4">
              <span className="font-serif italic text-3xl text-primary">40+</span>
              <p className="font-sans text-xs text-on-surface-variant">
                <strong>김성호 마스터 어부</strong>의 삶이 담긴 오랜 비법의 결정체, 하안 어부탕입니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The 3 Pillars of DADAMEAL */}
      <section className="py-20 md:py-28 max-w-container-max mx-auto px-6 md:px-margin-desktop">
        <div className="text-center mb-16 md:mb-20">
          <span className="text-primary font-sans font-bold text-xs tracking-widest uppercase block mb-3">
            Our Core Values
          </span>
          <h3 className="font-serif text-3xl md:text-[40px] font-bold text-on-surface">다다밀의 3대 가치</h3>
        </div>

        <div className="grid md:grid-cols-3 gap-8 md:gap-12">
          {/* Pillar 1 */}
          <div className="bg-surface-container p-8 md:p-10 space-y-4 rounded-sm border border-outline-variant/10 shadow-sm">
            <span className="text-primary font-serif font-semibold text-4xl block">01</span>
            <h4 className="font-serif text-xl font-bold text-on-surface">자연산 원료의 원칙</h4>
            <p className="font-sans text-xs md:text-body-md text-on-surface-variant leading-relaxed">
              양식 민물고기와는 차원이 다른 깊이감을 위해 오직 함안 청정 구역에서 선별한 100% 자연산 민물고기만을 수급합니다. 잡내 없이 개운한 감칠맛의 비결입니다.
            </p>
          </div>
          {/* Pillar 2 */}
          <div className="bg-surface-container p-8 md:p-10 space-y-4 rounded-sm border border-outline-variant/10 shadow-sm">
            <span className="text-primary font-serif font-semibold text-4xl block">02</span>
            <h4 className="font-serif text-xl font-bold text-on-surface">12시간 가마솥 중탕</h4>
            <p className="font-sans text-xs md:text-body-md text-on-surface-variant leading-relaxed">
              재료들을 한 번에 넣고 센불로 강하게 끓이는 대신, 전통 방식 그대로 은근한 약불에서 12시간 동안 고아내어 뼈 속 깊은 영양분과 진액까지 완벽하게 육수에 우려냅니다.
            </p>
          </div>
          {/* Pillar 3 */}
          <div className="bg-surface-container p-8 md:p-10 space-y-4 rounded-sm border border-outline-variant/10 shadow-sm">
            <span className="text-primary font-serif font-semibold text-4xl block">03</span>
            <h4 className="font-serif text-xl font-bold text-on-surface">무첨가 건강함</h4>
            <p className="font-sans text-xs md:text-body-md text-on-surface-variant leading-relaxed">
              인공 보존제나 조미료, 색소를 단 1%도 가미하지 않습니다. 국산 시래기와 제철 부추, 마늘 등 순수한 자연 재료로만 조화로운 맛을 내어 먹고 난 뒤 속이 편안합니다.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Process Flow (12 Hours) */}
      <section className="py-20 bg-deep-brown text-white">
        <div className="max-w-container-max mx-auto px-6 md:px-margin-desktop text-center">
          <span className="text-primary-fixed font-sans font-semibold text-xs tracking-widest uppercase block mb-4">
            How It is Made
          </span>
          <h3 className="font-serif text-3xl md:text-[40px] font-bold mb-16 leading-tight">
            하루 한정 생산,<br />하안 어부탕 조리 공정
          </h3>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="space-y-4 text-center">
              <div className="w-16 h-16 rounded-full border border-primary-fixed/40 flex items-center justify-center text-primary-fixed font-serif font-bold text-xl mx-auto bg-white/5">
                01
              </div>
              <h4 className="font-serif text-lg font-bold text-primary-fixed">새벽 원료 선별</h4>
              <p className="font-sans text-xs text-white/75 max-w-xs mx-auto leading-relaxed">
                매일 이른 아침, 자연산 민물고기를 정밀하게 검수하여 가장 활력 있고 신선한 개체만을 직접 손질합니다.
              </p>
            </div>
            <div className="space-y-4 text-center">
              <div className="w-16 h-16 rounded-full border border-primary-fixed/40 flex items-center justify-center text-primary-fixed font-serif font-bold text-xl mx-auto bg-white/5">
                02
              </div>
              <h4 className="font-serif text-lg font-bold text-primary-fixed">전통 가마솥 육수</h4>
              <p className="font-sans text-xs text-white/75 max-w-xs mx-auto leading-relaxed">
                특수 설계된 가마솥에 손질한 물고기와 엄선한 한약재를 넣어 흙내를 없애고 12시간 동안 맑게 고아냅니다.
              </p>
            </div>
            <div className="space-y-4 text-center">
              <div className="w-16 h-16 rounded-full border border-primary-fixed/40 flex items-center justify-center text-primary-fixed font-serif font-bold text-xl mx-auto bg-white/5">
                03
              </div>
              <h4 className="font-serif text-lg font-bold text-primary-fixed">국산 부재료 배합</h4>
              <p className="font-sans text-xs text-white/75 max-w-xs mx-auto leading-relaxed">
                잘 말린 해풍 시래기, 영양이 풍부한 국산 시금치와 부추를 진한 원액 육수와 부드럽게 버무려 풍미를 극대화합니다.
              </p>
            </div>
            <div className="space-y-4 text-center">
              <div className="w-16 h-16 rounded-full border border-primary-fixed/40 flex items-center justify-center text-primary-fixed font-serif font-bold text-xl mx-auto bg-white/5">
                04
              </div>
              <h4 className="font-serif text-lg font-bold text-primary-fixed">급속 냉동 및 밀봉</h4>
              <p className="font-sans text-xs text-white/75 max-w-xs mx-auto leading-relaxed">
                완성된 어부탕은 영양소 파괴를 막기 위해 영하 35℃ 이하에서 초고속 동결 포장되어 댁까지 안전하게 전달됩니다.
              </p>
            </div>
          </div>

          <div className="mt-16">
            <button
              onClick={() => {
                setActiveScreen(ActiveScreen.Products);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="bg-primary text-white font-sans font-semibold text-sm md:text-label-md px-10 py-4 hover:bg-[#842500] transition-colors cursor-pointer"
            >
              어부탕 상품 보러가기
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
