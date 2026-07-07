import React, { useState } from 'react';
import { Review, QAPost } from '../types';
import { INITIAL_REVIEWS, INITIAL_QA } from '../data';

export default function ReviewsView() {
  const [activeTab, setActiveTab] = useState<'reviews' | 'qa'>('reviews');
  const [searchQuery, setSearchQuery] = useState('');

  // Local state to support live additions
  const [reviews, setReviews] = useState<Review[]>(INITIAL_REVIEWS);
  const [qaPosts, setQaPosts] = useState<QAPost[]>(INITIAL_QA);

  // Review Modal Form State
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [newReviewAuthor, setNewReviewAuthor] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [newReviewContent, setNewReviewContent] = useState('');
  const [newReviewProduct, setNewReviewProduct] = useState('하안 어부탕 대용량 (750g)');

  // Q&A Modal Form State
  const [showQaModal, setShowQaModal] = useState(false);
  const [newQaAuthor, setNewQaAuthor] = useState('');
  const [newQaTitle, setNewQaTitle] = useState('');
  const [newQaContent, setNewQaContent] = useState('');

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewAuthor.trim() || !newReviewContent.trim()) return;

    const newReview: Review = {
      id: `r-${Date.now()}`,
      author: newReviewAuthor + ' (구매자)',
      rating: newReviewRating,
      date: new Date().toISOString().split('T')[0],
      content: newReviewContent,
      productName: newReviewProduct,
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

  const handleLikeReview = (id: string) => {
    setReviews(
      reviews.map((r) => {
        if (r.id === id) {
          return { ...r, likes: r.likes + 1 };
        }
        return r;
      })
    );
  };

  // Filtering reviews & questions based on search
  const filteredReviews = reviews.filter(
    (r) =>
      r.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.productName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredQa = qaPosts.filter(
    (q) =>
      q.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.author.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="animate-fadeIn min-h-screen bg-background py-12 md:py-20 font-sans">
      <div className="max-w-container-max mx-auto px-6 md:px-margin-desktop">
        {/* Editorial Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-primary font-bold text-xs tracking-widest uppercase block">
            Verified Customer Stories
          </span>
          <h1 className="font-serif text-3xl md:text-[44px] font-bold text-on-surface">소통과 구매후기</h1>
          <p className="text-on-surface-variant text-sm md:text-body-md leading-relaxed">
            다다밀 하안 어부탕을 직접 맛보신 고객님들의 진솔한 평점 리뷰와 궁금한 문의사항 소통 게시판입니다.
          </p>
        </div>

        {/* Search bar & Tabs row */}
        <div className="flex flex-col md:flex-row gap-6 justify-between items-center border-b border-outline-variant/20 pb-6 mb-12">
          {/* Tabs switch */}
          <div className="flex bg-surface-container p-1 rounded-sm border border-outline-variant/10 w-full md:w-auto">
            <button
              onClick={() => {
                setActiveTab('reviews');
                setSearchQuery('');
              }}
              className={`flex-1 md:flex-initial px-8 py-3 text-xs md:text-sm font-semibold tracking-wider transition-all cursor-pointer ${
                activeTab === 'reviews'
                  ? 'bg-primary text-on-primary shadow-sm'
                  : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              리얼 구매후기 ({reviews.length})
            </button>
            <button
              onClick={() => {
                setActiveTab('qa');
                setSearchQuery('');
              }}
              className={`flex-1 md:flex-initial px-8 py-3 text-xs md:text-sm font-semibold tracking-wider transition-all cursor-pointer ${
                activeTab === 'qa'
                  ? 'bg-primary text-on-primary shadow-sm'
                  : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              Q&A 상품 질문 ({qaPosts.length})
            </button>
          </div>

          {/* Search bar input */}
          <div className="flex gap-3 w-full md:w-80">
            <input
              type="text"
              placeholder={activeTab === 'reviews' ? '후기 검색...' : '질문 검색...'}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-surface-container-low border border-outline-variant/30 px-4 py-2.5 text-xs focus:outline-none focus:border-primary rounded-none placeholder-on-surface-variant/40"
            />
            <button
              onClick={() => {
                if (activeTab === 'reviews') {
                  setShowReviewModal(true);
                } else {
                  setShowQaModal(true);
                }
              }}
              className="bg-primary text-on-primary text-xs font-bold px-6 py-2.5 flex-shrink-0 cursor-pointer rounded-sm hover:opacity-90 transition-opacity"
            >
              {activeTab === 'reviews' ? '후기 등록' : '질문 등록'}
            </button>
          </div>
        </div>

        {/* Content Area */}
        {activeTab === 'reviews' ? (
          <div className="space-y-6 max-w-4xl mx-auto">
            {filteredReviews.length === 0 ? (
              <div className="text-center py-16 text-on-surface-variant/60">검색 조건과 일치하는 후기가 없습니다.</div>
            ) : (
              filteredReviews.map((rev) => (
                <div key={rev.id} className="bg-white border border-outline-variant/20 p-6 md:p-8 space-y-4 shadow-sm rounded-sm">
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
                      <span className="font-bold text-xs text-on-surface-variant">{rev.author}</span>
                    </div>
                    <span className="text-xs text-on-surface-variant/50">{rev.date}</span>
                  </div>
                  <p className="font-sans text-sm md:text-body-md text-on-surface leading-relaxed">{rev.content}</p>
                  <div className="pt-3 border-t border-outline-variant/10 flex justify-between items-center text-xs text-on-surface-variant/75">
                    <span className="bg-surface-container px-2 py-1 text-[10px] md:text-xs font-medium rounded-sm">구매상품: {rev.productName}</span>
                    <button
                      onClick={() => handleLikeReview(rev.id)}
                      className="flex items-center gap-1.5 font-semibold text-primary hover:opacity-80 cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-sm">thumb_up</span>
                      도움돼요 {rev.likes}
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        ) : (
          <div className="space-y-4 max-w-4xl mx-auto">
            {filteredQa.length === 0 ? (
              <div className="text-center py-16 text-on-surface-variant/60">검색 조건과 일치하는 질문이 없습니다.</div>
            ) : (
              filteredQa.map((qa) => (
                <div key={qa.id} className="bg-white border border-outline-variant/30 p-6 space-y-4 shadow-sm rounded-sm">
                  <div className="flex justify-between items-start flex-wrap gap-2">
                    <div className="flex items-center gap-3">
                      <span
                        className={`text-xs px-2.5 py-1 font-bold rounded-sm ${
                          qa.status === '답변완료'
                            ? 'bg-secondary-container text-on-secondary-container'
                            : 'bg-surface-container-high text-on-surface-variant'
                        }`}
                      >
                        {qa.status}
                      </span>
                      <h4 className="font-sans font-bold text-sm md:text-base text-on-surface">{qa.title}</h4>
                    </div>
                    <div className="text-xs text-on-surface-variant/50">
                      {qa.author} <span className="mx-1">|</span> {qa.date}
                    </div>
                  </div>
                  <p className="font-sans text-xs md:text-sm text-on-surface-variant pl-4 border-l-2 border-outline-variant/25 leading-relaxed">
                    {qa.content}
                  </p>
                  {qa.answer && (
                    <div className="bg-surface-container p-4 rounded-sm ml-4 mt-2 space-y-2 text-xs md:text-sm">
                      <div className="flex items-center gap-2">
                        <span className="bg-primary text-on-primary text-[10px] font-bold px-1.5 py-0.5 rounded-sm">답변</span>
                        <span className="font-bold text-on-surface text-xs">다다밀 공식 판매자</span>
                      </div>
                      <p className="text-on-surface-variant font-sans leading-relaxed text-xs">{qa.answer}</p>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        )}

        {/* Review modal write form */}
        {showReviewModal && (
          <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
            <div className="bg-background max-w-lg w-full p-8 space-y-6 rounded-sm border border-outline shadow-2xl">
              <div className="flex justify-between items-center border-b border-outline-variant/20 pb-4">
                <h4 className="font-serif text-lg font-bold text-on-surface">어부탕 구매후기 남기기</h4>
                <button onClick={() => setShowReviewModal(false)} className="material-symbols-outlined hover:text-primary cursor-pointer">
                  close
                </button>
              </div>
              <form onSubmit={handleAddReview} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider mb-2">구매 상품 선택</label>
                  <select
                    value={newReviewProduct}
                    onChange={(e) => setNewReviewProduct(e.target.value)}
                    className="w-full bg-surface-container-low border border-outline-variant/30 px-3 py-2 text-sm rounded-none focus:outline-none focus:border-primary"
                  >
                    <option value="하안 어부탕 대용량 (750g)">하안 어부탕 대용량 (750g)</option>
                    <option value="하안 어부탕 실속형 (450g)">하안 어부탕 실속형 (450g)</option>
                    <option value="어부의 선물 세트">어부의 선물 세트</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider mb-2">작성자 성함</label>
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
                  <label className="block text-xs font-bold uppercase tracking-wider mb-2">리얼 평점</label>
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
                  <label className="block text-xs font-bold uppercase tracking-wider mb-2">어탕 후기 내용</label>
                  <textarea
                    required
                    rows={4}
                    value={newReviewContent}
                    onChange={(e) => setNewReviewContent(e.target.value)}
                    placeholder="드셔보신 어부탕의 솔직한 총평을 공유해주세요."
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
                    후기 등록
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* QA modal write form */}
        {showQaModal && (
          <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
            <div className="bg-background max-w-lg w-full p-8 space-y-6 rounded-sm border border-outline shadow-2xl">
              <div className="flex justify-between items-center border-b border-outline-variant/20 pb-4">
                <h4 className="font-serif text-lg font-bold text-on-surface">1:1 질문하기</h4>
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
                    placeholder="이몽룡"
                    className="w-full bg-surface-container-low border border-outline-variant/30 px-3 py-2 text-sm rounded-none focus:outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider mb-2">질문 제목</label>
                  <input
                    type="text"
                    required
                    value={newQaTitle}
                    onChange={(e) => setNewQaTitle(e.target.value)}
                    placeholder="배송 혹은 성분 문의드립니다."
                    className="w-full bg-surface-container-low border border-outline-variant/30 px-3 py-2 text-sm rounded-none focus:outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider mb-2">질문 내용</label>
                  <textarea
                    required
                    rows={4}
                    value={newQaContent}
                    onChange={(e) => setNewQaContent(e.target.value)}
                    placeholder="문의하실 내용을 성실히 남겨 주시면 판매자가 답변해드립니다."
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
                    질문 올리기
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
