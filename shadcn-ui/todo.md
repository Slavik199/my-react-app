Ukrainian Livestreaming Platform MVP - Implementation Plan
Architecture Overview
Building a complete Ukrainian livestreaming platform with:

Frontend: React + Vite + TypeScript + Shadcn-ui
Backend: NestJS microservices (Auth, Streams, Chat, Payments, Admin)
Streaming: NGINX RTMP + FFmpeg transcoding
Database: PostgreSQL + Redis + MinIO
Deployment: Docker + Kubernetes + CI/CD
Implementation Files (Max 8 core files)
1. Frontend Core Components
src/pages/Home.tsx - Stream discovery and homepage
src/pages/StreamPage.tsx - Video player + chat interface
src/pages/Dashboard.tsx - Streamer dashboard
src/components/VideoPlayer.tsx - HLS video player component
src/components/ChatBox.tsx - Real-time chat component
2. Backend Services (Simplified into single API)
backend/src/main.ts - NestJS application entry point
backend/src/app.module.ts - Main application module
backend/src/auth/auth.module.ts - Authentication service
3. Infrastructure & Deployment
docker-compose.yml - Local development environment
backend/Dockerfile - Backend container
nginx/nginx.conf - NGINX RTMP configuration
Key Features to Implement
✅ User authentication (register/login)
✅ Stream management (RTMP keys, metadata)
✅ Video player with HLS support
✅ Real-time chat with Socket.IO
✅ Ukrainian localization (uk language, UAH currency)
✅ Payment integration (LiqPay mock)
✅ Basic moderation tools
✅ Responsive mobile design
Simplified MVP Approach
Single backend service instead of microservices for MVP
In-memory storage for chat (Redis simulation)
Mock payment providers for development
Basic streaming pipeline with NGINX RTMP
Essential UI components only
This approach ensures a working MVP within the 8-file limit while maintaining scalability for future expansion.