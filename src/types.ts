/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum ActiveScreen {
  Home = 'home',
  BrandStory = 'brand-story',
  Products = 'products',
  ProductDetail = 'product-detail',
  Cart = 'cart',
  OrderConfirmation = 'order-confirmation',
  Login = 'login',
  MyPage = 'mypage',
  Reviews = 'reviews',
  MediaEvents = 'media-events',
}

export interface Product {
  id: string;
  name: string;
  englishName?: string;
  price: number;
  originalPrice?: number;
  weight: string;
  description: string;
  longDescription: string;
  image: string;
  category: 'signature' | 'economy' | 'gift';
  isBest?: boolean;
  tags?: string[];
  specs?: { label: string; value: string }[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedOption: string; // e.g., '보통맛', '매운맛'
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  content: string;
  productName: string;
  likes: number;
}

export interface QAPost {
  id: string;
  author: string;
  title: string;
  content: string;
  date: string;
  status: '답변대기' | '답변완료';
  answer?: string;
  isPrivate?: boolean;
}

export interface MediaArticle {
  id: string;
  title: string;
  source: string;
  date: string;
  summary: string;
  image: string;
  type: 'media' | 'event';
}
