import React, { useState } from 'react';
import { ActiveScreen } from '../types';

interface LoginViewProps {
  onLoginSuccess: (email: string) => void;
  setActiveScreen: (screen: ActiveScreen) => void;
}

export default function LoginView({ onLoginSuccess, setActiveScreen }: LoginViewProps) {
  const [isRegisterMode, setIsRegisterMode] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setErrorMessage('이메일과 비밀번호를 모두 입력하세요.');
      return;
    }

    if (isRegisterMode) {
      if (!name.trim()) {
        setErrorMessage('성함을 입력하세요.');
        return;
      }
      setSuccessMessage('회원가입이 완료되었습니다! 로그인 정보로 즉시 로그인됩니다.');
      setErrorMessage('');
      setTimeout(() => {
        onLoginSuccess(email);
        setActiveScreen(ActiveScreen.Home);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 1500);
    } else {
      // Login simulation
      onLoginSuccess(email);
      setActiveScreen(ActiveScreen.Home);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="animate-fadeIn min-h-[80vh] bg-background py-16 flex items-center justify-center font-sans">
      <div className="max-w-md w-full bg-white border border-outline-variant/30 shadow-xl p-8 space-y-8 rounded-sm">
        {/* Header Title */}
        <div className="text-center space-y-2">
          <span className="text-primary font-bold text-[10px] tracking-widest uppercase block">
            Welcome to DADAMEAL
          </span>
          <h2 className="font-serif text-2xl font-bold text-on-surface">
            {isRegisterMode ? '다다밀 회원가입' : '다다밀 로그인'}
          </h2>
          <p className="text-xs text-on-surface-variant/70">
            {isRegisterMode ? '회원이 되어 다양한 혜택과 주문 상태 조회를 이용해 보세요.' : '40년 손맛의 깊은 어부탕을 주문하고 관리하세요.'}
          </p>
        </div>

        {/* Form Alerts */}
        {errorMessage && (
          <div className="bg-red-50 text-red-600 border border-red-200 p-3.5 text-xs font-semibold text-center rounded-sm">
            {errorMessage}
          </div>
        )}
        {successMessage && (
          <div className="bg-green-50 text-green-600 border border-green-200 p-3.5 text-xs font-semibold text-center rounded-sm">
            {successMessage}
          </div>
        )}

        {/* Main Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {isRegisterMode && (
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-on-surface mb-2">
                고객명 (성함)
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="홍길동"
                className="w-full bg-surface-container-low border border-outline-variant/30 px-4 py-2.5 text-sm focus:outline-none focus:border-primary rounded-none"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-on-surface mb-2">
              이메일 주소 (ID)
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="example@gmail.com"
              className="w-full bg-surface-container-low border border-outline-variant/30 px-4 py-2.5 text-sm focus:outline-none focus:border-primary rounded-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-on-surface mb-2">
              비밀번호
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full bg-surface-container-low border border-outline-variant/30 px-4 py-2.5 text-sm focus:outline-none focus:border-primary rounded-none"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-primary text-on-primary py-3.5 font-sans font-semibold text-xs uppercase tracking-wider hover:opacity-95 transition-opacity cursor-pointer shadow-sm mt-4"
          >
            {isRegisterMode ? '회원가입 완료하기' : '로그인하기'}
          </button>
        </form>

        {/* Toggle Mode Footer */}
        <div className="text-center pt-4 border-t border-outline-variant/10">
          <p className="text-xs text-on-surface-variant">
            {isRegisterMode ? '이미 다다밀 회원이신가요?' : '아직 다다밀 회원이 아니신가요?'}
            <button
              onClick={() => {
                setIsRegisterMode(!isRegisterMode);
                setErrorMessage('');
                setSuccessMessage('');
              }}
              className="text-primary font-bold ml-1.5 underline hover:opacity-85 cursor-pointer"
            >
              {isRegisterMode ? '로그인하기' : '회원가입하기'}
            </button>
          </p>
        </div>

        {/* Demo Guide Info */}
        <div className="bg-surface-container p-4 text-[10px] text-on-surface-variant/70 rounded-sm leading-relaxed text-center">
          * 실제 인증 서버가 생략된 시뮬레이션 데모입니다. <br />
          아무 메일 주소나 비밀번호를 입력하셔도 정상 작동합니다!
        </div>
      </div>
    </div>
  );
}
