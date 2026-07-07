import { Product, Review, QAPost, MediaArticle } from './types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: '하안 어부탕 대용량 (750g)',
    englishName: 'Haman Eobutang - Large Size',
    price: 15900,
    originalPrice: 18900,
    weight: '750g',
    description: '온 가족이 넉넉하게 즐길 수 있는 시그니처 대용량 사이즈. 진한 육수의 풍미를 가득 담았습니다.',
    longDescription: '40년 동안 함안의 자연과 함께 살아온 어부가 직접 우려낸 비법 어부탕입니다. 잡내를 완벽히 잡은 깊고 진한 민물고기 육수에 국산 고춧가루, 시래기, 부추 등의 신선한 야채가 어우러져 칼칼하고 든든합니다. 보양식이나 주말 가족 식사로 제격입니다.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCvm_MIWKy-47XlvAJYvXd015cq1f3oyiLbsH4ty8Nly4Dpt5dKRTOx5gZhX5mNhPaorBeRlmKrV3x4EB3NRrthHLYYAAS0jtO55ideGNpEAoPID3YknSkmZy2mzF6X3f-YZr6VLVk9re6ch2uqQ3DKpWHuC4m4igK7uDza_vizwoshiqSeK7rZJKpyAc5vWnIWjomv1yyvDmajmqzVuQ0SGSmynNEdJPcGff1DIGTxRNTT2pshZ8DsQA',
    category: 'signature',
    isBest: true,
    tags: ['Best Seller', 'Signature', '대용량'],
    specs: [
      { label: '용량', value: '750g (2~3인분)' },
      { label: '보관 방법', value: '냉동 보관 (-18℃ 이하)' },
      { label: '원재료 및 함량', value: '자연산 민물고기 육수 65%(국산), 시래기 15%(국산), 대파, 마늘' },
      { label: '유통 기한', value: '제조일로부터 6개월 (전면 별도 표기)' }
    ]
  },
  {
    id: 'p2',
    name: '하안 어부탕 실속형 (450g)',
    englishName: 'Haman Eobutang - Single Size',
    price: 9900,
    originalPrice: 11900,
    weight: '450g',
    description: '1인 가구나 가벼운 한 끼 식사로 적합한 실속 구성. 언제 어디서나 간편하게 즐기세요.',
    longDescription: '바쁜 일상 속에서 빠르고 간편하게 활력을 충전할 수 있는 1인용 어부탕입니다. 뚝배기 한 그릇 분량으로 포장되어 낭비 없이 완벽합니다. 해동 후 5분만 끓여내면 마치 오랜 맛집에서 먹는 것과 같은 맛을 선사합니다.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuqgzavHCpWFYpurfA_RMWf-sMEiS7box-roaM84M0JEZWln_UrCoXqCdZVnB75iVw4BUZOmsOPAQ0kf4VdD57W0KXIzo2j89Jq8vYUDeFGKu-Wxaj2H7-4_ubylDZn8Vah7yNJIRyeaU7zlXmpIWctKscwq2evEjObUpU685ko6QubJqJiWHJrAD2HIIOf295VByD9xWyEATDp-0p4qAhpijCbevfHuyROvvUKayQYARQ0gYSAN36ATw',
    category: 'economy',
    tags: ['실속형', '1인 가구', '초간편'],
    specs: [
      { label: '용량', value: '450g (1인분)' },
      { label: '보관 방법', value: '냉동 보관 (-18℃ 이하)' },
      { label: '원재료 및 함량', value: '자연산 민물고기 육수 62%(국산), 시래기 15%(국산), 대파, 고춧가루' },
      { label: '유통 기한', value: '제조일로부터 6개월' }
    ]
  },
  {
    id: 'p3',
    name: '어부의 선물 세트',
    englishName: 'The Fisherman’s Premium Gift Set',
    price: 45000,
    originalPrice: 52000,
    weight: '750g x 3팩',
    description: '품격 있는 포장으로 마음을 전하는 선물용 프리미엄 패키지. 감사의 인사를 고품격 맛으로 대신하세요.',
    longDescription: '다다밀의 명작, 하안 어부탕 대용량 3팩과 함께 특별히 제작된 수제 전통 보자기 및 아이스박스 패키지로 구성된 선물 세트입니다. 명절, 부모님 생신, 감사를 표현하고 싶은 특별한 날에 건강과 정성을 선물하기에 아주 완벽한 선택입니다.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuACfBhpRwc_Ucohl-Y6_edxcoDbjp38Ty-S66AKWWv0tWmUklJ0E-slQISnLg3qsQxQ6sYEV_aJFzSELLhlDo1Ro2vm0JBHCSDx7kdhbfJYVjhqfzjpBO8NBn272Sop2JH6OwBmwJ92Xn581AijjjhEjjzkCZ55TGi7OeRDUPXIBKpk8YBjXN0I0oQj4Hl2syn9_qQ6W-jMdGKoKVCnJovVtoAzroXhyKKdZfV2zrJKV9b1VbBNSvyDeQ',
    category: 'gift',
    tags: ['Premium Gift', '선물세트', '전통보자기'],
    specs: [
      { label: '구성', value: '하안 어부탕 대용량 (750g) x 3팩 + 프리미엄 보자기 포장' },
      { label: '보관 방법', value: '냉동 보관 (-18℃ 이하)' },
      { label: '포장 규격', value: '친환경 아이스박스 + 전통 고급 자수 보자기 포장' },
      { label: '배송 타입', value: '냉동 탑차 신선 안심 배송' }
    ]
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'r1',
    author: '이** 고객님',
    rating: 5,
    date: '2026-06-15',
    content: '명절 부모님 선물로 드렸는데 너무 좋아하셨어요. 깊고 진한 맛이 일품입니다. 어부탕 특유의 비린맛이 하나도 없고 국물이 걸쭉해서 정말 밥도둑이에요.',
    productName: '어부의 선물 세트',
    likes: 24
  },
  {
    id: 'r2',
    author: '박** 고객님',
    rating: 5,
    date: '2026-06-10',
    content: '냉동실에 쟁여두고 먹어요. 조리가 너무 간편해서 바쁜 아침에도 최고입니다. 소면이나 수제비를 넣어 끓여 먹으면 맛집 부럽지 않은 든든한 식사가 됩니다.',
    productName: '하안 어부탕 실속형 (450g)',
    likes: 18
  },
  {
    id: 'r3',
    author: '김** 고객님',
    rating: 5,
    date: '2026-06-05',
    content: '함안 맛집으로 유명하다 해서 직접 먹으러 가던 맛 그대로네요! 집에서 택배로 이렇게 정갈하게 받아볼 수 있다니 너무 신기하고 기쁩니다. 자주 재구매할 것 같아요.',
    productName: '하안 어부탕 대용량 (750g)',
    likes: 31
  },
  {
    id: 'r4',
    author: '최** 고객님',
    rating: 4,
    date: '2026-05-28',
    content: '간도 딱 맞고 시래기가 듬뿍 들어가 있어서 씹는 맛이 최고입니다. 포장도 꼼꼼하게 얼어있는 상태로 와서 신선함이 느껴지네요.',
    productName: '하안 어부탕 대용량 (750g)',
    likes: 12
  }
];

export const INITIAL_QA: QAPost[] = [
  {
    id: 'q1',
    author: '정**',
    title: '배송받은 직후 냉동 보관해야 하나요?',
    content: '주문한 어부탕이 아이스박스에 담겨 왔는데, 바로 먹을 것이 아니면 반드시 냉동 보관해야 하는지 궁금합니다. 해동 후 재냉동도 가능한가요?',
    date: '2026-07-01',
    status: '답변완료',
    answer: '안녕하세요 고객님! 다다밀입니다. 저희 어부탕은 방부제가 들어있지 않으므로 수령하신 직후 즉시 냉동(-18℃ 이하) 보관해 주시는 것이 신선도 유지에 가장 좋습니다. 해동을 하셨다면 제품 특성상 맛과 신선도를 위해 가급적 빠른 시일 내에 섭취하시는 것이 좋으며 재냉동은 권장해 드리지 않습니다.'
  },
  {
    id: 'q2',
    author: '황**',
    title: '단체 주문이나 답례품 주문도 가능한가요?',
    content: '회사 단체 행사나 소중한 분들께 전할 감사의 답례품으로 다다밀 어부의 선물 세트를 대량 구매하고 싶은데, 대량 주문 혜택이나 배송 지정이 가능한지 문의드립니다.',
    date: '2026-06-25',
    status: '답변완료',
    answer: '안녕하세요 고객님! 대량 주문이나 단체 선물 세트의 경우 맞춤형 고급 보자기 포장 서비스 및 수량별 특별 할인 혜택을 제공해 드리고 있습니다. 고객 센터나 Q&A 게시판을 통해 필요 수량과 원하시는 날짜를 알려주시면 상세히 조율하여 정성스럽게 도와드리겠습니다.'
  },
  {
    id: 'q3',
    author: '윤**',
    title: '맵기 정도가 어느 정도인가요? 아이들도 먹을 수 있을까요?',
    content: '초등학생 아이와 함께 가족 식사로 먹으려고 대용량 구매를 생각하고 있습니다. 신라면 정도인지 혹은 더 매운지 알려주시면 감사하겠습니다.',
    date: '2026-07-05',
    status: '답변대기'
  }
];

export const INITIAL_MEDIA: MediaArticle[] = [
  {
    id: 'm1',
    title: 'KBS 6시 내고향 방영! 40년 외길 어부 김성호의 "하안 어부탕"',
    source: 'KBS 방송 다큐멘터리',
    date: '2026-05-18',
    summary: '경남 함안의 풍성한 자연에서 낚아 올린 신선한 원료와 40년간 우려낸 한결같은 전통 육수의 정직한 비밀이 소개되었습니다.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBV10HqXSn8-CeXPbXMuqCAwhZTRj-w36vyE0aGsFYJRMTPS-CaMq5bwSDe_mqSuvgYb_JgZK2U2G2E3Sz28fl6fAV23DdG8vjCSFtCCWnnvI3M0TLomfMCVbScalnSjDox2il2XX6CpjUsveE8qlbolWuZf0T1t77YTdCP1fOLGqD4zPd-1LOt1OgiezBJS55DIBkigPII0ad2imqY-ti4juuALKoY8vEsoCEO7hiiZVsVjTgHZPf3Bg',
    type: 'media'
  },
  {
    id: 'm2',
    title: '함안군 우수 향토 기업 및 대한민국 우수 전통 음식점 지정',
    source: '전통한식진흥원 뉴스',
    date: '2026-04-10',
    summary: '지역 청정 농산물과 자연산 어자원을 활용해 전통 요리의 명맥을 이어나가는 우수 향토 브랜드로 선정되어 공로상을 받았습니다.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA65Sg9Q0dmQjSklMpAZ9a_2nvydid8ENqaewfTG_kEhl4BVCYYjXnJsv6KV1XoltJPflq4ukUhdhm8LWQEKcWFngokbJ5LFhnomEvfbTTiRxE6sx42gxHZREyuPaAq6YgoLEUyZoowDeGocd1l-tP2c8ELs03K9k-cMNG0tk_6Nowq4mMFDh7UlG8jBuiLwf8j7X4TlkKqoVz_Enbc7BfFGc8rLWD3I963s5vFtuOh0g8pekBgp-unBg',
    type: 'media'
  },
  {
    id: 'e1',
    title: '[이벤트] 여름맞이 활력 선물 대전 - 선물세트 최대 15% 한정 할인',
    source: '다다밀 공식 기획전',
    date: '2026-07-01',
    summary: '삼복더위 소중한 부모님과 친척 분들께 감사의 마음을 전할 수 있도록 고급 전통 보자기를 무료로 증정하며 특별 할인을 실시합니다.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAbWx7I6bhT-AYN172imWzQejmHKngb2SJpS1qDyYe44TtuuDIPU9XoIvRJW2qT-hbbKmcbcpuQj7PRGLHORHfbgCY4YPSbdzy9JQPUpbW6Ca0b6IBz_Rp7JAivA0yPq6e8m6Xm07bTBxGTDP86tVaebD6jBJVjuJwPWuxBYGvhTHfCyfC1mesSJ13egxKNq9jvmnPOJjSL8AFiBp0G5s_c8U7iWd4XN_rIWZZMaL-eIGoMoo_Vq2hHxQ',
    type: 'event'
  },
  {
    id: 'e2',
    title: '[이벤트] 포토 리뷰 작성 시 활력 지원 네이버포인트 즉시 지급!',
    source: '고객 감사 리뷰제도',
    date: '2026-06-20',
    summary: '하안 어부탕을 맛있게 즐기시는 요리 방법이나 솔직한 후기를 포토 리뷰로 정성스럽게 작성해 주시는 모든 분들께 쇼핑 지원금을 드립니다.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDGJN8t_dfAUXkIFMO9pRdm5Vh-XHgGM1IvWd6bL8w8YWEMhpNlx4TgrR5_jOp6vQvk1wuK1eR_YPS84WC7Jr92G00YoVJsvFZRnfdFeAtoEj3CCy6OwcgGJLmdFmjvZGMDRpXKtqfn-WCT_zAFNmdTQ7upXBG7J9Ov8t9no2Qc5NGkZFhEanYiyhia1BOtZdorqbBGaZITAG5Z3k3jgB50BAXZiucaFg00WpiDRlHIcHSwh094gfH3Pw',
    type: 'event'
  }
];

export const INITIAL_FAQS = [
  {
    q: '보관은 어떻게 하나요?',
    a: '다다밀 하안 어부탕은 영하 18도 이하 냉동 보관을 원칙으로 합니다. 수령 후 즉시 냉동실에 보관해 주시면 제조일로부터 6개월까지 가장 신선한 맛을 유지하실 수 있습니다.'
  },
  {
    q: '재료의 원산지가 궁금해요.',
    a: '우리는 함안의 청정 지역에서 자란 자연산 민물고기와 100% 국산 농산물만을 사용합니다. 투명한 원산지 관리로 온 가족이 안심하고 드실 수 있습니다.'
  },
  {
    q: '해동 및 조리법은요?',
    a: '냉장고에서 자연 해동 후 냄비에 붓고 중불에서 약 5분간 끓여주세요. 취향에 따라 소면, 수제비, 부추 등을 곁들이면 더욱 풍부한 맛을 즐기실 수 있습니다.'
  }
];
