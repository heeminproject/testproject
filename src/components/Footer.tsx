import React, { useState } from 'react';
import { ActiveScreen } from '../types';

interface FooterProps {
  setActiveScreen: (screen: ActiveScreen) => void;
}

export default function Footer({ setActiveScreen }: FooterProps) {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setIsSubscribed(true);
      setTimeout(() => {
        setIsSubscribed(false);
        setEmail('');
      }, 3000);
    }
  };

  const navigateTo = (screen: ActiveScreen) => {
    setActiveScreen(screen);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-surface-container-low border-t border-outline-variant/30 font-sans">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter px-6 md:px-margin-desktop py-16 md:py-24 max-w-container-max mx-auto">
        {/* Brand Column */}
        <div className="col-span-1 space-y-6 md:space-y-8">
          <div
            onClick={() => navigateTo(ActiveScreen.Home)}
            className="font-serif text-xl md:text-headline-sm text-primary cursor-pointer font-semibold"
          >
            DADAMEAL
          </div>
          <p className="font-sans text-xs md:text-body-md text-on-surface-variant leading-relaxed max-w-sm">
            40년 어부의 정성으로 빚어낸 함안의 명작. <br />
            가장 정직한 맛을 식탁에 전합니다.
          </p>
        </div>

        {/* Quick Links Column */}
        <div className="space-y-6 md:space-y-8">
          <h5 className="font-sans font-bold text-sm tracking-widest text-on-surface uppercase">Quick Links</h5>
          <nav className="flex flex-col gap-3">
            <button
              onClick={() => navigateTo(ActiveScreen.BrandStory)}
              className="text-left text-xs md:text-body-md text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
            >
              Brand Story
            </button>
            <button
              onClick={() => navigateTo(ActiveScreen.Products)}
              className="text-left text-xs md:text-body-md text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
            >
              Haman Eobutang
            </button>
            <button
              onClick={() => navigateTo(ActiveScreen.Products)}
              className="text-left text-xs md:text-body-md text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
            >
              Products
            </button>
            <button
              onClick={() => navigateTo(ActiveScreen.MediaEvents)}
              className="text-left text-xs md:text-body-md text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
            >
              Media/Events
            </button>
          </nav>
        </div>

        {/* Support Column */}
        <div className="space-y-6 md:space-y-8">
          <h5 className="font-sans font-bold text-sm tracking-widest text-on-surface uppercase">Support</h5>
          <nav className="flex flex-col gap-3">
            <button
              onClick={() => navigateTo(ActiveScreen.Reviews)}
              className="text-left text-xs md:text-body-md text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
            >
              Reviews
            </button>
            <button
              onClick={() => navigateTo(ActiveScreen.Reviews)}
              className="text-left text-xs md:text-body-md text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
            >
              Q&A
            </button>
            <button className="text-left text-xs md:text-body-md text-on-surface-variant hover:text-primary transition-colors cursor-pointer">
              Privacy Policy
            </button>
            <button className="text-left text-xs md:text-body-md text-on-surface-variant hover:text-primary transition-colors cursor-pointer">
              Terms of Service
            </button>
          </nav>
        </div>

        {/* Newsletter Column */}
        <div className="space-y-6 md:space-y-8">
          <h5 className="font-sans font-bold text-sm tracking-widest text-on-surface uppercase">Newsletter</h5>
          <p className="font-sans text-xs md:text-body-md text-on-surface-variant leading-relaxed">
            다다밀의 새로운 소식과 이벤트를 가장 먼저 만나보세요.
          </p>
          {isSubscribed ? (
            <div className="text-primary font-semibold text-xs md:text-body-md py-2 animate-pulse">
              ✓ 구독 신청이 완료되었습니다!
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="flex border-b border-outline group">
              <input
                className="bg-transparent border-none focus:outline-none focus:ring-0 w-full py-2.5 text-xs md:text-body-md text-on-background placeholder-on-surface-variant/50"
                placeholder="Your Email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button
                type="submit"
                className="material-symbols-outlined text-primary group-hover:translate-x-2 transition-transform cursor-pointer p-1"
              >
                arrow_forward
              </button>
            </form>
          )}
        </div>
      </div>

      <div className="max-w-container-max mx-auto px-6 md:px-margin-desktop py-8 border-t border-outline-variant/10 text-center">
        <p className="font-sans text-xs text-on-surface-variant/60">
          © 2026 DADAMEAL. All rights reserved. Artisanal Korean Cuisine.
        </p>
      </div>
    </footer>
  );
}
