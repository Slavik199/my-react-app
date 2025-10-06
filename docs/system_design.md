Ukrainian Livestreaming Platform - System Design Document
Table of Contents
Implementation Approach
User & UI Interaction Patterns
System Architecture
Microservices Architecture
Streaming Implementation Options
Data Structures and Interfaces
Database Design
API Design and Service Contracts
Technology Stack
Security Architecture
Scalability and Performance
Deployment Architecture
Infrastructure Requirements
Monitoring and Observability
Unclear Aspects and Assumptions
Implementation Approach
We will implement a Ukrainian-focused livestreaming platform using a microservices architecture with the following key tasks:

Phase 1: Core MVP (Months 1-3)
Authentication & User Management - Implement secure user registration, login, email verification, and OAuth integration
Basic Streaming Infrastructure - Set up NGINX RTMP ingestion with FFmpeg transcoding to HLS
Stream Management - Create stream key generation, metadata management, and basic stream discovery
Video Player - Implement HLS video player with basic controls and mobile responsiveness
Real-time Chat - Build Socket.IO-based chat system with basic moderation
Ukrainian Localization - Full UI translation and UAH currency support
Phase 2: Monetization & Advanced Features (Months 4-6)
Payment Integration - Implement LiqPay and Fondy payment gateways for tips and subscriptions
Virtual Currency System - Create coin/bits system for platform-specific transactions
Advanced Moderation - Add content filtering, automated moderation, and admin tools
Performance Optimization - Implement caching, CDN integration, and database optimization
Mobile PWA - Enhance mobile experience with PWA capabilities
Phase 3: Production Scaling (Months 7-12)
WebRTC Low-Latency - Implement mediasoup for sub-second latency streaming
Advanced Analytics - Add comprehensive analytics and reporting
Content Management - VOD system, highlights, and content discovery
Advanced Monetization - Sponsorships, brand partnerships, and revenue sharing
User & UI Interaction Patterns
1. Streamer Journey
Registration: Email/password or OAuth → Email verification → Profile setup → Streamer application
Stream Setup: Generate stream key → Configure OBS → Set stream metadata (title, category, tags)
Go Live: Start RTMP stream → Monitor viewer count and chat → Interact with audience
Monetization: Set up payment methods → Configure subscription tiers → Receive tips and donations
2. Viewer Journey
Discovery: Browse live streams → Filter by category/language → View thumbnails and viewer counts
Watching: Click stream → Load video player → Join chat → Follow/subscribe to streamer
Engagement: Send chat messages → Give tips → Subscribe to channels → Share streams
3. Admin/Moderator Journey
Content Moderation: Review reported content → Take action (warn/ban/delete) → Monitor chat filters
User Management: Manage user accounts → Handle appeals → Configure platform settings
Analytics: Monitor platform metrics → Generate reports → Track revenue and growth
System Architecture
External Services

Storage Layer

Data Layer

Real-time Layer

Streaming Infrastructure

Microservices

API Gateway

CDN & Load Balancing

Client Layer

Web App React+Vite

Mobile PWA

OBS Studio

Mobile Streaming

Cloudflare CDN

NGINX Load Balancer

API Gateway NGINX

Rate Limiter

Auth Middleware

Auth Service

User Service

Stream Service

Chat Service

Payment Service

Notification Service

Admin Service

Moderation Service

NGINX RTMP

FFmpeg Transcoding

MediaSoup WebRTC

HLS Origin Server

Socket.IO Cluster

Redis Pub/Sub

PostgreSQL Primary

PostgreSQL Replica

Redis Cache

Redis Sessions

MinIO S3 Compatible

HLS Segments

VOD Storage

User Uploads

LiqPay API

Fondy API

SMTP Service

Push Notifications


Microservices Architecture
1. Auth Service (Node.js + NestJS)
Responsibilities:

User registration and login
JWT token management
Email verification
Password reset
OAuth integration (Google, Facebook, Discord)
Key Endpoints:

POST /api/v1/auth/register
POST /api/v1/auth/login
POST /api/v1/auth/refresh
POST /api/v1/auth/verify-email
POST /api/v1/auth/reset-password
2. User Service (Node.js + NestJS)
Responsibilities:

User profile management
Follow/unfollow functionality
User preferences and settings
Avatar and media uploads
Key Endpoints:

GET /api/v1/users/:id
PUT /api/v1/users/:id/profile
POST /api/v1/users/:id/follow
GET /api/v1/users/:id/followers
GET /api/v1/users/:id/following
3. Stream Service (Node.js + NestJS)
Responsibilities:

Stream metadata management
Stream key generation and validation
Live stream discovery
Stream analytics and metrics
VOD management
Key Endpoints:

POST /api/v1/streams
GET /api/v1/streams
PUT /api/v1/streams/:id
POST /api/v1/streams/:id/start
POST /api/v1/streams/:id/stop
POST /api/v1/streamers/:id/keys
4. Chat Service (Node.js + NestJS)
Responsibilities:

Real-time chat messaging
Chat moderation and filtering
Emote management
Chat history and persistence
WebSocket Events:

chat_message - Send/receive messages
user_joined - User joins chat
user_left - User leaves chat
message_deleted - Message moderation
user_muted - User muting
5. Payment Service (Node.js + NestJS)
Responsibilities:

Payment processing (LiqPay, Fondy)
Subscription management
Virtual currency (coins/bits)
Revenue tracking and payouts
Key Endpoints:

POST /api/v1/payments/tip
POST /api/v1/payments/subscribe
POST /api/v1/payments/coins/purchase
POST /api/v1/payments/webhook
GET /api/v1/wallets/:userId
6. Notification Service (Node.js + NestJS)
Responsibilities:

Email notifications
Push notifications
In-app notifications
Notification preferences
7. Admin Service (Node.js + NestJS)
Responsibilities:

Content moderation
User management (bans, warnings)
Platform analytics
System configuration
8. Moderation Service (Node.js + NestJS)
Responsibilities:

Automated content filtering
Spam detection
Profanity filtering
Report processing
Streaming Implementation Options
Option A: MVP Implementation (Simple HLS)
Architecture Flow:

OBS Studio → NGINX RTMP → FFmpeg Transcoding → HLS Segments → MinIO Storage → CDN → HLS Player
Components:

NGINX RTMP Module - Receives RTMP streams from OBS
FFmpeg - Transcodes to multiple bitrates (1080p, 720p, 480p)
MinIO - Stores HLS segments and manifests
CDN - Distributes HLS content globally
hls.js Player - Client-side HLS playback
Configuration Example:

# nginx.conf RTMP configuration
rtmp {
    server {
        listen 1935;
        chunk_size 4096;
        
        application live {
            live on;
            record off;
            
            # Authentication
            on_publish http://stream-service:3000/api/v1/streams/validate;
            
            # Transcoding
            exec ffmpeg -i rtmp://localhost/live/$name
                -c:v libx264 -preset veryfast -tune zerolatency
                -c:a aac -b:a 128k -ar 44100
                -f hls -hls_time 2 -hls_list_size 3 -hls_flags delete_segments
                -hls_segment_filename /tmp/hls/$name_%03d.ts
                /tmp/hls/$name.m3u8;
        }
    }
}
FFmpeg Command:

ffmpeg -i rtmp://localhost/live/stream_key \
  -c:v libx264 -preset veryfast -tune zerolatency \
  -b:v 6000k -maxrate 6000k -bufsize 12000k -s 1920x1080 -r 60 \
  -c:a aac -b:a 128k -ar 44100 \
  -f hls -hls_time 2 -hls_list_size 3 -hls_flags delete_segments \
  -hls_segment_filename /storage/hls/1080p_%03d.ts /storage/hls/1080p.m3u8 \
  -c:v libx264 -preset veryfast -tune zerolatency \
  -b:v 3000k -maxrate 3000k -bufsize 6000k -s 1280x720 -r 30 \
  -c:a aac -b:a 128k -ar 44100 \
  -f hls -hls_time 2 -hls_list_size 3 -hls_flags delete_segments \
  -hls_segment_filename /storage/hls/720p_%03d.ts /storage/hls/720p.m3u8
Latency: 10-30 seconds Complexity: Low Scalability: Good for MVP

Option B: Low-Latency Implementation (WebRTC + MediaSoup)
Architecture Flow:

OBS Studio → RTMP → SRS → WebRTC (MediaSoup) → Browser
                  ↓
               FFmpeg → HLS → CDN (Fallback)
Components:

SRS (Simple Realtime Server) - RTMP ingestion and WebRTC conversion
MediaSoup - WebRTC SFU for low-latency streaming
FFmpeg - Parallel HLS generation for fallback
WebRTC Player - Sub-second latency playback
MediaSoup Configuration:

// mediasoup worker configuration
const worker = await mediasoup.createWorker({
  logLevel: 'warn',
  rtcMinPort: 10000,
  rtcMaxPort: 10100,
});

// Router configuration
const router = await worker.createRouter({
  mediaCodecs: [
    {
      kind: 'audio',
      mimeType: 'audio/opus',
      clockRate: 48000,
      channels: 2,
    },
    {
      kind: 'video',
      mimeType: 'video/VP8',
      clockRate: 90000,
      parameters: {
        'x-google-start-bitrate': 1000,
      },
    },
  ],
});
Latency: <3 seconds Complexity: High Scalability: Excellent for production

Data Structures and Interfaces
Core Entities
User Entity
interface User {
  id: string;
  email: string;
  username: string;
  displayName: string;
  avatar: string;
  bio: string;
  isVerified: boolean;
  isStreamer: boolean;
  isBanned: boolean;
  banReason?: string;
  banExpiresAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}
Stream Entity
interface Stream {
  id: string;
  streamerId: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
  language: string;
  isLive: boolean;
  viewerCount: number;
  maxViewerCount: number;
  startedAt?: Date;
  endedAt?: Date;
  thumbnailUrl: string;
  hlsUrl: string;
  webrtcUrl: string;
  createdAt: Date;
  updatedAt: Date;
}
Payment Entity
interface Payment {
  id: string;
  fromUserId: string;
  toUserId: string;
  amount: number;
  currency: string;
  type: 'tip' | 'subscription' | 'coin_purchase';
  status: 'pending' | 'completed' | 'failed' | 'refunded';
  provider: 'liqpay' | 'fondy' | 'stripe';
  externalId: string;
  platformFee: number;
  netAmount: number;
  createdAt: Date;
  processedAt?: Date;
}
Service Interfaces
Stream Service Interface
interface IStreamService {
  createStream(streamerId: string, data: CreateStreamDto): Promise<Stream>;
  updateStream(streamId: string, data: UpdateStreamDto): Promise<Stream>;
  startStream(streamId: string): Promise<Stream>;
  stopStream(streamId: string): Promise<Stream>;
  getActiveStreams(filters?: StreamFilters): Promise<Stream[]>;
  getStreamById(id: string): Promise<Stream>;
  generateStreamKey(streamerId: string): Promise<string>;
  validateStreamKey(streamKey: string): Promise<Stream>;
}
Payment Service Interface
interface IPaymentService {
  createTip(fromUserId: string, toUserId: string, amount: number, currency: string): Promise<Payment>;
  createSubscription(userId: string, streamerId: string, planId: string): Promise<Subscription>;
  processWebhook(provider: string, payload: any): Promise<boolean>;
  getUserWallet(userId: string): Promise<Wallet>;
  purchaseCoins(userId: string, amount: number): Promise<Payment>;
}
Database Design
PostgreSQL Schema
Users Table
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    username VARCHAR(50) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    display_name VARCHAR(100) NOT NULL,
    avatar_url VARCHAR(500),
    bio TEXT,
    is_verified BOOLEAN DEFAULT FALSE,
    is_streamer BOOLEAN DEFAULT FALSE,
    is_banned BOOLEAN DEFAULT FALSE,
    ban_reason VARCHAR(500),
    ban_expires_at TIMESTAMP,
    email_verified_at TIMESTAMP,
    last_login_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_username ON users(username);
CREATE INDEX idx_users_is_streamer ON users(is_streamer);
Streams Table
CREATE TABLE streams (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    streamer_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title VARCHAR(200) NOT NULL,
    description TEXT,
    category VARCHAR(100) NOT NULL,
    tags JSONB DEFAULT '[]',
    language VARCHAR(5) DEFAULT 'uk',
    is_live BOOLEAN DEFAULT FALSE,
    viewer_count INTEGER DEFAULT 0,
    max_viewer_count INTEGER DEFAULT 0,
    started_at TIMESTAMP,
    ended_at TIMESTAMP,
    duration_seconds INTEGER,
    thumbnail_url VARCHAR(500),
    hls_url VARCHAR(500),
    webrtc_url VARCHAR(500),
    is_mature BOOLEAN DEFAULT FALSE,
    is_archived BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_streams_streamer_id ON streams(streamer_id);
CREATE INDEX idx_streams_is_live ON streams(is_live);
CREATE INDEX idx_streams_category ON streams(category);
CREATE INDEX idx_streams_language ON streams(language);
CREATE INDEX idx_streams_created_at ON streams(created_at DESC);
Payments Table
CREATE TYPE payment_type_enum AS ENUM ('tip', 'subscription', 'coin_purchase');
CREATE TYPE payment_status_enum AS ENUM ('pending', 'completed', 'failed', 'refunded');

CREATE TABLE payments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    from_user_id UUID NOT NULL REFERENCES users(id),
    to_user_id UUID NOT NULL REFERENCES users(id),
    amount DECIMAL(10,2) NOT NULL,
    currency VARCHAR(3) NOT NULL DEFAULT 'UAH',
    type payment_type_enum NOT NULL,
    status payment_status_enum NOT NULL DEFAULT 'pending',
    provider VARCHAR(50) NOT NULL,
    external_transaction_id VARCHAR(255),
    provider_fee DECIMAL(10,2) DEFAULT 0,
    platform_fee DECIMAL(10,2) DEFAULT 0,
    net_amount DECIMAL(10,2) NOT NULL,
    metadata JSONB DEFAULT '{}',
    created_at TIMESTAMP DEFAULT NOW(),
    processed_at TIMESTAMP
);

CREATE INDEX idx_payments_from_user ON payments(from_user_id);
CREATE INDEX idx_payments_to_user ON payments(to_user_id);
CREATE INDEX idx_payments_status ON payments(status);
CREATE INDEX idx_payments_created_at ON payments(created_at DESC);
Redis Schema
Session Storage
Key: session:{sessionId}
Value: {
  userId: string,
  username: string,
  isStreamer: boolean,
  permissions: string[],
  expiresAt: timestamp
}
TTL: 7 days
Stream Cache
Key: stream:{streamId}
Value: {
  id: string,
  streamerId: string,
  title: string,
  viewerCount: number,
  isLive: boolean,
  hlsUrl: string,
  webrtcUrl: string
}
TTL: 5 minutes
Chat Messages Cache
Key: chat:{streamId}
Value: List of {
  id: string,
  userId: string,
  username: string,
  message: string,
  timestamp: number,
  badges: string[]
}
TTL: 24 hours
API Design and Service Contracts
Authentication API
POST /api/v1/auth/register
Request:
{
  "email": "user@example.com",
  "password": "securePassword123",
  "username": "ukrainian_gamer",
  "displayName": "Ukrainian Gamer",
  "acceptTerms": true
}

Response (201):
{
  "user": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "email": "user@example.com",
    "username": "ukrainian_gamer",
    "displayName": "Ukrainian Gamer",
    "isVerified": false,
    "isStreamer": false
  },
  "message": "Verification email sent"
}
POST /api/v1/auth/login
Request:
{
  "email": "user@example.com",
  "password": "securePassword123"
}

Response (200):
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "550e8400-e29b-41d4-a716-446655440000",
  "expiresIn": 3600,
  "user": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "username": "ukrainian_gamer",
    "displayName": "Ukrainian Gamer",
    "avatar": "https://cdn.platform.ua/avatars/user.jpg",
    "isStreamer": true
  }
}
Stream Management API
POST /api/v1/streams
Request:
{
  "title": "Гра в CS2 - Змагальний матч",
  "description": "Грайтесь зі мною в Counter-Strike 2",
  "category": "Gaming",
  "tags": ["CS2", "FPS", "Ukrainian"],
  "language": "uk",
  "isMature": false
}

Response (201):
{
  "id": "stream_550e8400-e29b-41d4-a716-446655440000",
  "streamerId": "550e8400-e29b-41d4-a716-446655440000",
  "title": "Гра в CS2 - Змагальний матч",
  "description": "Грайтесь зі мною в Counter-Strike 2",
  "category": "Gaming",
  "tags": ["CS2", "FPS", "Ukrainian"],
  "language": "uk",
  "isLive": false,
  "viewerCount": 0,
  "thumbnailUrl": "https://cdn.platform.ua/thumbnails/default.jpg",
  "createdAt": "2024-01-15T10:00:00Z"
}
GET /api/v1/streams?status=live&category=Gaming&limit=20&offset=0
Response (200):
{
  "streams": [
    {
      "id": "stream_550e8400-e29b-41d4-a716-446655440000",
      "streamer": {
        "id": "550e8400-e29b-41d4-a716-446655440000",
        "username": "ukrainian_gamer",
        "displayName": "Ukrainian Gamer",
        "avatar": "https://cdn.platform.ua/avatars/user.jpg",
        "isVerified": true
      },
      "title": "Гра в CS2 - Змагальний матч",
      "category": "Gaming",
      "tags": ["CS2", "FPS", "Ukrainian"],
      "language": "uk",
      "isLive": true,
      "viewerCount": 245,
      "thumbnailUrl": "https://cdn.platform.ua/thumbnails/stream.jpg",
      "hlsUrl": "https://cdn.platform.ua/hls/stream_123/playlist.m3u8",
      "webrtcUrl": "wss://webrtc.platform.ua/stream_123",
      "startedAt": "2024-01-15T10:00:00Z"
    }
  ],
  "pagination": {
    "total": 150,
    "limit": 20,
    "offset": 0,
    "hasNext": true
  }
}
POST /api/v1/streamers/{streamerId}/keys
Response (201):
{
  "streamKey": "sk_550e8400e29b41d4a716446655440000",
  "rtmpUrl": "rtmp://ingest.platform.ua/live",
  "rtmpFullUrl": "rtmp://ingest.platform.ua/live/sk_550e8400e29b41d4a716446655440000",
  "createdAt": "2024-01-15T10:00:00Z",
  "expiresAt": "2024-01-15T22:00:00Z"
}
Payment API
POST /api/v1/payments/tip
Request:
{
  "toUserId": "streamer_550e8400-e29b-41d4-a716-446655440000",
  "amount": 50.00,
  "currency": "UAH",
  "message": "Дякую за стрім!"
}

Response (201):
{
  "id": "payment_550e8400-e29b-41d4-a716-446655440000",
  "amount": 50.00,
  "currency": "UAH",
  "status": "pending",
  "checkoutUrl": "https://www.liqpay.ua/api/3/checkout?data=...",
  "expiresAt": "2024-01-15T10:15:00Z"
}
POST /api/v1/payments/webhook (LiqPay)
Request:
{
  "data": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "signature": "base64_encoded_signature"
}

Response (200):
{
  "status": "ok"
}
Chat WebSocket Events
Connection
// Client connects to chat
const socket = io('wss://chat.platform.ua', {
  auth: {
    token: 'bearer_jwt_token'
  },
  query: {
    streamId: 'stream_550e8400-e29b-41d4-a716-446655440000'
  }
});
Send Message
// Client sends message
socket.emit('chat_message', {
  streamId: 'stream_550e8400-e29b-41d4-a716-446655440000',
  message: 'Привіт всім! Класний стрім!'
});

// Server broadcasts message
socket.broadcast.emit('chat_message', {
  id: 'msg_550e8400-e29b-41d4-a716-446655440000',
  streamId: 'stream_550e8400-e29b-41d4-a716-446655440000',
  user: {
    id: 'user_550e8400-e29b-41d4-a716-446655440000',
    username: 'viewer123',
    displayName: 'Viewer 123',
    badges: ['subscriber', 'follower']
  },
  message: 'Привіт всім! Класний стрім!',
  timestamp: '2024-01-15T10:30:00Z'
});
Technology Stack
Frontend Stack
Framework: React 18 with Vite
Language: TypeScript
Styling: Tailwind CSS
UI Components: Shadcn/ui
Video Player: hls.js + custom WebRTC player
State Management: Zustand
HTTP Client: Axios
WebSocket: Socket.IO Client
Internationalization: react-i18next
PWA: Vite PWA Plugin
Backend Stack
Runtime: Node.js 20 LTS
Framework: NestJS
Language: TypeScript
API Documentation: Swagger/OpenAPI
Validation: class-validator
Authentication: Passport.js + JWT
WebSocket: Socket.IO
File Upload: Multer
Email: Nodemailer
Database Stack
Primary Database: PostgreSQL 15
Cache/Sessions: Redis 7
Object Storage: MinIO (S3-compatible)
Search: PostgreSQL Full-Text Search
Migrations: TypeORM migrations
Streaming Stack
RTMP Ingestion: NGINX RTMP Module
Transcoding: FFmpeg
Low-Latency: MediaSoup (WebRTC SFU)
CDN: Cloudflare
Video Storage: MinIO + HLS segments
DevOps Stack
Containerization: Docker + Docker Compose
Orchestration: Kubernetes
CI/CD: GitHub Actions
Infrastructure: Terraform
Monitoring: Prometheus + Grafana
Logging: ELK Stack (Elasticsearch, Logstash, Kibana)
Service Mesh: Istio (optional for production)
External Services
Payment Gateways: LiqPay, Fondy, Stripe
Email Service: SendGrid or SMTP
Push Notifications: Web Push API
Analytics: Custom analytics + Google Analytics
Error Tracking: Sentry
Security Architecture
Authentication & Authorization
JWT Tokens: Short-lived access tokens (15 minutes) + long-lived refresh tokens (7 days)
Password Security: bcrypt with salt rounds 12
Rate Limiting: Redis-based rate limiting (100 requests/minute per IP)
Session Management: Redis-based session storage with automatic cleanup
API Security
HTTPS Everywhere: TLS 1.3 minimum
CORS: Strict CORS policy with allowlisted domains
Input Validation: Comprehensive validation using class-validator
SQL Injection Prevention: TypeORM with parameterized queries
XSS Protection: Content Security Policy headers
Streaming Security
Stream Key Validation: HMAC-signed stream keys with expiration
RTMP Authentication: Webhook-based authentication for stream start
Content Protection: DMCA takedown system
Bandwidth Protection: Rate limiting on stream ingestion
Data Protection
Encryption at Rest: Database encryption for sensitive data
PII Protection: Separate encrypted storage for personal information
GDPR Compliance: Data retention policies and user data export/deletion
Audit Logging: Comprehensive audit trail for all user actions
Infrastructure Security
Network Segmentation: VPC with private subnets for databases
Firewall Rules: Restrictive security groups
Secret Management: Kubernetes secrets or HashiCorp Vault
Container Security: Non-root containers with minimal base images
Scalability and Performance
Database Scaling
Read Replicas: PostgreSQL read replicas for query distribution
Connection Pooling: PgBouncer for connection management
Indexing Strategy: Comprehensive indexing for query optimization
Partitioning: Table partitioning for large tables (chat_messages, audit_logs)
Caching Strategy
Application Cache: Redis for frequently accessed data
CDN Caching: Cloudflare for static assets and HLS segments
Database Query Cache: Redis for expensive query results
Session Cache: Redis for user sessions
Microservices Scaling
Horizontal Scaling: Kubernetes HPA based on CPU/memory metrics
Load Balancing: NGINX load balancer with health checks
Circuit Breakers: Hystrix pattern for service resilience
Async Processing: Bull queues for background tasks
Streaming Scaling
Transcoding Workers: Auto-scaling FFmpeg workers based on stream count
CDN Distribution: Multi-region CDN for global content delivery
WebRTC Scaling: MediaSoup cluster with load balancing
Storage Scaling: MinIO cluster with replication
Performance Targets
API Response Time: <200ms for 95th percentile
Video Startup Time: <3 seconds for HLS, <1 second for WebRTC
Chat Latency: <100ms message delivery
Concurrent Streams: Support 1000+ concurrent streams
Concurrent Viewers: Support 100k+ concurrent viewers
Deployment Architecture
Container Strategy
# Example Dockerfile for Auth Service
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production

FROM node:20-alpine AS runtime
RUN addgroup -g 1001 -S nodejs
RUN adduser -S nestjs -u 1001
WORKDIR /app
COPY --from=builder --chown=nestjs:nodejs /app/node_modules ./node_modules
COPY --chown=nestjs:nodejs . .
USER nestjs
EXPOSE 3000
CMD ["node", "dist/main.js"]
Kubernetes Deployment
# auth-service-deployment.yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: auth-service
  namespace: livestream
spec:
  replicas: 3
  selector:
    matchLabels:
      app: auth-service
  template:
    metadata:
      labels:
        app: auth-service
    spec:
      containers:
      - name: auth-service
        image: livestream/auth-service:latest
        ports:
        - containerPort: 3000
        env:
        - name: DATABASE_URL
          valueFrom:
            secretKeyRef:
              name: database-secret
              key: url
        - name: JWT_SECRET
          valueFrom:
            secretKeyRef:
              name: jwt-secret
              key: secret
        resources:
          requests:
            memory: "256Mi"
            cpu: "250m"
          limits:
            memory: "512Mi"
            cpu: "500m"
        livenessProbe:
          httpGet:
            path: /health
            port: 3000
          initialDelaySeconds: 30
          periodSeconds: 10
        readinessProbe:
          httpGet:
            path: /ready
            port: 3000
          initialDelaySeconds: 5
          periodSeconds: 5
Docker Compose (Development)
# docker-compose.yml
version: '3.8'
services:
  postgres:
    image: postgres:15-alpine
    environment:
      POSTGRES_DB: livestream
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: password
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data

  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"
    command: redis-server --appendonly yes
    volumes:
      - redis_data:/data

  minio:
    image: minio/minio:latest
    ports:
      - "9000:9000"
      - "9001:9001"
    environment:
      MINIO_ROOT_USER: minioadmin
      MINIO_ROOT_PASSWORD: minioadmin
    command: server /data --console-address ":9001"
    volumes:
      - minio_data:/data

  nginx-rtmp:
    image: tiangolo/nginx-rtmp:latest
    ports:
      - "1935:1935"
      - "8080:80"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf
      - ./hls:/tmp/hls

  auth-service:
    build: ./services/auth
    ports:
      - "3001:3000"
    environment:
      DATABASE_URL: postgresql://postgres:password@postgres:5432/livestream
      REDIS_URL: redis://redis:6379
      JWT_SECRET: your-jwt-secret
    depends_on:
      - postgres
      - redis

  stream-service:
    build: ./services/stream
    ports:
      - "3002:3000"
    environment:
      DATABASE_URL: postgresql://postgres:password@postgres:5432/livestream
      REDIS_URL: redis://redis:6379
      MINIO_ENDPOINT: minio:9000
    depends_on:
      - postgres
      - redis
      - minio

  chat-service:
    build: ./services/chat
    ports:
      - "3003:3000"
    environment:
      DATABASE_URL: postgresql://postgres:password@postgres:5432/livestream
      REDIS_URL: redis://redis:6379
    depends_on:
      - postgres
      - redis

  frontend:
    build: ./frontend
    ports:
      - "5173:5173"
    environment:
      VITE_API_URL: http://localhost:8000/api/v1
      VITE_SOCKET_URL: http://localhost:3003
    depends_on:
      - auth-service
      - stream-service
      - chat-service

volumes:
  postgres_data:
  redis_data:
  minio_data:
CI/CD Pipeline (GitHub Actions)
# .github/workflows/deploy.yml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v3
    - uses: actions/setup-node@v3
      with:
        node-version: '20'
        cache: 'npm'
    - run: npm ci
    - run: npm run test
    - run: npm run test:e2e

  build-and-push:
    needs: test
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v3
    - uses: docker/setup-buildx-action@v2
    - uses: docker/login-action@v2
      with:
        registry: ghcr.io
        username: ${{ github.actor }}
        password: ${{ secrets.GITHUB_TOKEN }}
    
    - name: Build and push images
      run: |
        docker buildx build --push --tag ghcr.io/org/auth-service:${{ github.sha }} ./services/auth
        docker buildx build --push --tag ghcr.io/org/stream-service:${{ github.sha }} ./services/stream
        docker buildx build --push --tag ghcr.io/org/chat-service:${{ github.sha }} ./services/chat
        docker buildx build --push --tag ghcr.io/org/frontend:${{ github.sha }} ./frontend

  deploy:
    needs: build-and-push
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v3
    - uses: azure/k8s-set-context@v1
      with:
        method: kubeconfig
        kubeconfig: ${{ secrets.KUBE_CONFIG }}
    
    - name: Deploy to Kubernetes
      run: |
        sed -i 's|IMAGE_TAG|${{ github.sha }}|g' k8s/*.yaml
        kubectl apply -f k8s/
        kubectl rollout status deployment/auth-service -n livestream
        kubectl rollout status deployment/stream-service -n livestream
        kubectl rollout status deployment/chat-service -n livestream
Infrastructure Requirements
Minimum Requirements (MVP - 1000 concurrent users)
Compute: 4 vCPUs, 16GB RAM for application services
Database: 2 vCPUs, 8GB RAM, 100GB SSD for PostgreSQL
Cache: 1 vCPU, 4GB RAM for Redis
Storage: 500GB for MinIO object storage
Bandwidth: 1Gbps for streaming and CDN
Streaming: 2 vCPUs, 8GB RAM for NGINX RTMP + FFmpeg
Production Requirements (100k concurrent users)
Compute: 32 vCPUs, 128GB RAM across multiple nodes
Database: 8 vCPUs, 32GB RAM, 1TB SSD with read replicas
Cache: 4 vCPUs, 16GB RAM Redis cluster
Storage: 10TB MinIO cluster with replication
Bandwidth: 10Gbps+ with CDN
Streaming: Auto-scaling transcoding cluster (10-50 workers)
Cloud Provider Recommendations
AWS
Compute: EKS cluster with EC2 instances (c5.xlarge, m5.xlarge)
Database: RDS PostgreSQL with Multi-AZ
Cache: ElastiCache Redis cluster
Storage: S3 for object storage
CDN: CloudFront
Load Balancer: Application Load Balancer
Google Cloud
Compute: GKE cluster with Compute Engine instances
Database: Cloud SQL PostgreSQL with HA
Cache: Memorystore Redis
Storage: Cloud Storage
CDN: Cloud CDN
Load Balancer: Cloud Load Balancing
Azure
Compute: AKS cluster with Virtual Machines
Database: Azure Database for PostgreSQL
Cache: Azure Cache for Redis
Storage: Blob Storage
CDN: Azure CDN
Load Balancer: Azure Load Balancer
Cost Estimates (Monthly)
MVP Stage (1000 concurrent users)
Compute: $200-400
Database: $100-200
Storage: $50-100
CDN/Bandwidth: $100-300
Total: $450-1000/month
Production Stage (100k concurrent users)
Compute: $2000-4000
Database: $500-1000
Storage: $500-1000
CDN/Bandwidth: $2000-5000
Total: $5000-11000/month
Monitoring and Observability
Metrics Collection
Application Metrics: Custom metrics via Prometheus client libraries
Infrastructure Metrics: Node Exporter, cAdvisor for container metrics
Database Metrics: PostgreSQL Exporter, Redis Exporter
Streaming Metrics: Custom FFmpeg and NGINX RTMP metrics
Key Performance Indicators
User Metrics: Active users, registration rate, retention rate
Stream Metrics: Concurrent streams, viewer count, stream duration
Performance Metrics: API response times, error rates, uptime
Business Metrics: Revenue, subscription rate, tip amounts
Alerting Rules
# prometheus-alerts.yml
groups:
- name: livestream-alerts
  rules:
  - alert: HighErrorRate
    expr: rate(http_requests_total{status=~"5.."}[5m]) > 0.1
    for: 5m
    labels:
      severity: critical
    annotations:
      summary: "High error rate detected"
      
  - alert: DatabaseConnectionHigh
    expr: pg_stat_activity_count > 80
    for: 2m
    labels:
      severity: warning
    annotations:
      summary: "High database connection count"
      
  - alert: StreamTranscodingFailed
    expr: increase(ffmpeg_transcode_failures_total[5m]) > 5
    for: 1m
    labels:
      severity: critical
    annotations:
      summary: "Multiple stream transcoding failures"
Logging Strategy
Structured Logging: JSON format with correlation IDs
Log Levels: DEBUG, INFO, WARN, ERROR with appropriate filtering
Log Aggregation: ELK stack or similar centralized logging
Log Retention: 30 days for application logs, 90 days for audit logs
Dashboards
System Overview: Infrastructure health, resource utilization
Application Performance: API metrics, response times, error rates
Streaming Dashboard: Active streams, transcoding status, viewer metrics
Business Dashboard: Revenue, user growth, engagement metrics
Unclear Aspects and Assumptions
Technical Assumptions
Stream Quality: Assumed support for 1080p60fps maximum quality based on Ukrainian internet infrastructure
Latency Requirements: Assumed HLS latency (10-30s) acceptable for MVP, WebRTC (<3s) for production
Mobile Support: Assumed PWA sufficient for mobile experience initially
Content Storage: Assumed 30-day VOD retention for cost optimization
Business Assumptions
Payment Processing: Assumed LiqPay and Fondy provide sufficient coverage for Ukrainian market
Revenue Split: Assumed 70/30 split (streamer/platform) competitive for Ukrainian market
Content Moderation: Assumed automated filtering sufficient initially with human moderation for appeals
Legal Compliance: Assumed standard GDPR compliance sufficient for Ukrainian market
Clarifications Needed
Content Rights: Clarification needed on music licensing and copyright enforcement requirements
Age Verification: Requirements for age verification for mature content unclear
Tax Compliance: Ukrainian tax reporting requirements for streamer income unclear
Data Residency: Requirements for data storage within Ukrainian borders unclear
Government Regulations: Specific broadcasting regulations that may apply unclear
Risk Mitigation
Scalability: Architecture designed to handle 10x growth without major redesign
Vendor Lock-in: Using open-source solutions and standard APIs to avoid vendor lock-in
Security: Implementing security best practices and regular security audits
Compliance: Building flexible compliance framework to adapt to changing regulations
This system design provides a comprehensive foundation for building a Ukrainian livestreaming platform that can scale from MVP to production while maintaining security, performance, and compliance requirements.