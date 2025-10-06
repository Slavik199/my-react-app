import axios from 'axios';

// API Configuration
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';
const WS_URL = import.meta.env.VITE_WS_URL || 'ws://localhost:3000';

// Create axios instance
export const api = axios.create({
  baseURL: `${API_BASE_URL}/api/v1`,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('accessToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle token refresh
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshToken = localStorage.getItem('refreshToken');
        if (refreshToken) {
          const response = await axios.post(`${API_BASE_URL}/api/v1/auth/refresh`, {
            refreshToken,
          });

          const { accessToken, refreshToken: newRefreshToken } = response.data;
          localStorage.setItem('accessToken', accessToken);
          localStorage.setItem('refreshToken', newRefreshToken);

          originalRequest.headers.Authorization = `Bearer ${accessToken}`;
          return api(originalRequest);
        }
      } catch (refreshError) {
        // Refresh failed, redirect to login
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
        window.location.href = '/login';
      }
    }

    return Promise.reject(error);
  }
);

// API Types
export interface User {
  id: string;
  username: string;
  email: string;
  displayName?: string;
  avatarUrl?: string;
  isStreamer: boolean;
  followerCount: number;
  followingCount: number;
  createdAt: string;
}

export interface Stream {
  id: string;
  userId: string;
  title: string;
  description?: string;
  category: string;
  language: string;
  tags: string[];
  status: 'offline' | 'live' | 'ended';
  viewerCount: number;
  startedAt?: string;
  hlsUrl?: string;
  webrtcRoomId?: string;
  user: User;
}

export interface ChatMessage {
  id: string;
  streamId: string;
  userId: string;
  username: string;
  message: string;
  messageType: 'message' | 'emote' | 'system' | 'donation';
  badges: string[];
  createdAt: string;
}

export interface Transaction {
  id: string;
  type: 'tip' | 'subscription' | 'coin_purchase';
  amountUah: number;
  coinsAmount?: number;
  recipientId?: string;
  status: 'pending' | 'completed' | 'failed' | 'cancelled';
  createdAt: string;
}

// Auth API
export const authApi = {
  register: (data: {
    username: string;
    email: string;
    password: string;
    displayName?: string;
  }) => api.post<{ user: User; message: string }>('/auth/register', data),

  login: (data: { email: string; password: string }) =>
    api.post<{ accessToken: string; refreshToken: string; user: User }>('/auth/login', data),

  refresh: (data: { refreshToken: string }) =>
    api.post<{ accessToken: string; refreshToken: string }>('/auth/refresh', data),

  me: () => api.get<User>('/auth/me'),
};

// Streams API
export const streamsApi = {
  getStreams: (params?: {
    category?: string;
    language?: string;
    limit?: number;
    offset?: number;
  }) => api.get<{ streams: Stream[]; total: number; hasMore: boolean }>('/streams', { params }),

  getStream: (streamId: string) => api.get<Stream>(`/streams/${streamId}`),

  createStream: (data: {
    title: string;
    description?: string;
    category: string;
    language?: string;
    tags?: string[];
    isMature?: boolean;
  }) => api.post<Stream>('/streams', data),

  updateStream: (streamId: string, data: Partial<Stream>) =>
    api.put<Stream>(`/streams/${streamId}`, data),

  deleteStream: (streamId: string) => api.delete(`/streams/${streamId}`),

  getStreamKeys: (userId: string) =>
    api.get<{
      keys: Array<{
        id: string;
        streamKey: string;
        isActive: boolean;
        createdAt: string;
        lastUsedAt?: string;
      }>;
      rtmpUrl: string;
    }>(`/streamers/${userId}/keys`),

  generateStreamKey: (userId: string) =>
    api.post<{ streamKey: string; rtmpUrl: string }>(`/streamers/${userId}/keys`),
};

// Chat API
export const chatApi = {
  getMessages: (streamId: string, params?: { limit?: number; before?: string }) =>
    api.get<{ messages: ChatMessage[]; hasMore: boolean }>(`/streams/${streamId}/messages`, {
      params,
    }),
};

// Payments API
export const paymentsApi = {
  sendTip: (data: {
    streamerId: string;
    amount: number;
    currency?: string;
    message?: string;
  }) => api.post<{ transaction: Transaction; paymentUrl: string }>('/payments/tip', data),

  subscribe: (data: {
    streamerId: string;
    tier: 'basic' | 'premium' | 'vip';
    billingCycle?: 'monthly' | 'quarterly' | 'yearly';
  }) => api.post<{ subscription: any; paymentUrl: string }>('/payments/subscribe', data),
};

// WebSocket connection for real-time features
export const createWebSocketConnection = (streamId: string, token?: string) => {
  const wsUrl = `${WS_URL}/ws/chat?streamId=${streamId}${token ? `&token=${token}` : ''}`;
  return new WebSocket(wsUrl);
};

// Currency formatting for Ukrainian Hryvnia
export const formatCurrency = (amount: number, currency = 'UAH'): string => {
  return new Intl.NumberFormat('uk-UA', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
};

// Date formatting for Ukrainian locale
export const formatDate = (date: string | Date): string => {
  return new Intl.DateTimeFormat('uk-UA', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(date));
};

// Relative time formatting
export const formatRelativeTime = (date: string | Date): string => {
  const now = new Date();
  const past = new Date(date);
  const diffInSeconds = Math.floor((now.getTime() - past.getTime()) / 1000);

  if (diffInSeconds < 60) return 'зараз';
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} хв тому`;
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} год тому`;
  return `${Math.floor(diffInSeconds / 86400)} дн тому`;
};

export { WS_URL, API_BASE_URL };