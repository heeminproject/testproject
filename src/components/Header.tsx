import React, { useState, useEffect } from 'react';
import { ActiveScreen } from '../types';

interface HeaderProps {
  activeScreen: ActiveScreen;
  setActiveScreen: (screen: ActiveScreen) => void;
  setSelectedProductId: (id: string | null) => void;
  cartCount: number;
  isLoggedIn: boolean;
  onLogout: () => void;
  userEmail: string | null;
}

export default function Header({
  activeScreen,
  setActiveScreen,
  setSelectedProductId,
  cartCount,
  isLoggedIn,
  onLogout,
  userEmail,
}: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigateTo = (screen: ActiveScreen) => {
    setActiveScreen(screen);
    setSelectedProductId(null);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navItems = [
    { label: 'Brand Story', screen: ActiveScreen.BrandStory },
    { label: 'Haman Eobutang', screen: ActiveScreen.Products },
    { label: 'Products', screen: ActiveScreen.Products },
    { label: 'Media/Events', screen: ActiveScreen.MediaEvents },
    { label: 'Reviews', screen: ActiveScreen.Reviews },
    { label: 'Q&A', screen: ActiveScreen.Reviews }, // Map to Reviews & Q&A tab
  ];

  return (
    <header
      className={`bg-surface/95 backdrop-blur-md sticky top-0 z-50 border-b border-outline-variant/10 transition-all duration-300 ${
        isScrolled ? 'py-2 shadow-md' : 'py-3'
      }`}
      id="main-header"
    >
      <div className="flex justify-between items-center px-4 md:px-margin-desktop max-w-container-max mx-auto h-20">
        {/* Logo */}
        <div
          onClick={() => navigateTo(ActiveScreen.Home)}
          className="font-serif text-2xl md:text-headline-sm font-semibold text-primary tracking-tight cursor-pointer hover:opacity-90 select-none"
        >
          DADAMEAL
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8 xl:gap-10">
          {navItems.map((item, idx) => {
            const isActive = activeScreen === item.screen;
            return (
              <button
                key={idx}
                onClick={() => navigateTo(item.screen)}
                className={`font-sans font-medium text-sm md:text-label-md tracking-wider transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'text-primary font-semibold border-b-2 border-primary pb-1'
                    : 'text-on-surface-variant hover:text-primary'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Action Items */}
        <div className="flex items-center gap-3 md:gap-5">
          {/* Cart Bag */}
          <button
            onClick={() => navigateTo(ActiveScreen.Cart)}
            className="material-symbols-outlined text-on-surface-variant hover:text-primary transition-colors cursor-pointer relative p-2"
            title="장바구니"
          >
            shopping_bag
            {cartCount > 0 && (
              <span className="absolute top-0 right-0 bg-primary text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-surface">
                {cartCount}
              </span>
            )}
          </button>

          {/* User Auth Info */}
          {isLoggedIn ? (
            <div className="hidden md:flex items-center gap-3">
              <button
                onClick={() => navigateTo(ActiveScreen.MyPage)}
                className="text-on-surface-variant hover:text-primary text-xs font-semibold uppercase bg-surface-container-high px-3 py-1.5 rounded-full flex items-center gap-1 cursor-pointer"
                title="마이페이지"
              >
                <span className="material-symbols-outlined text-sm">person</span>
                내 정보
              </button>
              <button
                onClick={onLogout}
                className="text-on-surface-variant/70 hover:text-primary text-xs cursor-pointer"
              >
                로그아웃
              </button>
            </div>
          ) : (
            <button
              onClick={() => navigateTo(ActiveScreen.Login)}
              className="hidden md:flex items-center gap-1 text-on-surface-variant hover:text-primary text-xs font-semibold cursor-pointer"
            >
              <span className="material-symbols-outlined text-sm">login</span>
              로그인
            </button>
          )}

          {/* CTA Button */}
          <button
            onClick={() => navigateTo(ActiveScreen.Products)}
            className="hidden sm:inline-block bg-primary text-on-primary px-6 md:px-8 py-2.5 rounded-full font-sans font-semibold text-xs md:text-label-md hover:bg-opacity-90 transition-opacity cursor-pointer shadow-sm hover:shadow-md"
          >
            Buy Now
          </button>

          {/* Mobile Menu Icon */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden material-symbols-outlined text-on-surface-variant hover:text-primary transition-colors p-2 cursor-pointer"
          >
            {isMobileMenuOpen ? 'close' : 'menu'}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-surface border-b border-outline-variant/20 shadow-xl z-40 py-6 px-6 flex flex-col gap-5 animate-fadeIn">
          <nav className="flex flex-col gap-4">
            {navItems.map((item, idx) => (
              <button
                key={idx}
                onClick={() => navigateTo(item.screen)}
                className="text-left font-sans font-medium text-base text-on-surface hover:text-primary py-2 border-b border-outline-variant/10 cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </nav>
          <div className="flex flex-col gap-3 pt-2">
            {isLoggedIn ? (
              <>
                <button
                  onClick={() => navigateTo(ActiveScreen.MyPage)}
                  className="flex items-center gap-2 text-on-surface font-medium text-sm py-2 cursor-pointer"
                >
                  <span className="material-symbols-outlined">person</span>
                  마이페이지 ({userEmail?.split('@')[0]})
                </button>
                <button
                  onClick={() => {
                    onLogout();
                    setIsMobileMenuOpen(false);
                  }}
                  className="flex items-center gap-2 text-on-surface-variant/70 text-sm py-2 text-left cursor-pointer"
                >
                  <span className="material-symbols-outlined">logout</span>
                  로그아웃
                </button>
              </>
            ) : (
              <button
                onClick={() => navigateTo(ActiveScreen.Login)}
                className="flex items-center gap-2 text-on-surface font-medium text-sm py-2 cursor-pointer"
              >
                <span className="material-symbols-outlined">login</span>
                로그인 / 회원가입
              </button>
            )}
            <button
              onClick={() => navigateTo(ActiveScreen.Products)}
              className="bg-primary text-on-primary text-center py-3 rounded-full font-semibold text-sm hover:opacity-95 transition-opacity cursor-pointer mt-2"
            >
              어부탕 바로 구매하기
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
