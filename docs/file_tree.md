Ukrainian Livestreaming Platform - File Structure
Project Structure Overview
ukrainian-livestream-platform/
├── README.md
├── docker-compose.yml
├── docker-compose.prod.yml
├── .env.example
├── .gitignore
├── package.json
├── .github/
│   └── workflows/
│       ├── ci.yml
│       ├── deploy-staging.yml
│       └── deploy-production.yml
├── docs/
│   ├── prd.md
│   ├── system_design.md
│   ├── api-documentation.md
│   ├── deployment-guide.md
│   └── user-guide.md
├── infrastructure/
│   ├── terraform/
│   │   ├── main.tf
│   │   ├── variables.tf
│   │   ├── outputs.tf
│   │   ├── modules/
│   │   │   ├── vpc/
│   │   │   ├── database/
│   │   │   ├── redis/
│   │   │   ├── kubernetes/
│   │   │   └── storage/
│   │   └── environments/
│   │       ├── development/
│   │       ├── staging/
│   │       └── production/
│   ├── kubernetes/
│   │   ├── namespace.yaml
│   │   ├── configmaps/
│   │   ├── secrets/
│   │   ├── deployments/
│   │   ├── services/
│   │   ├── ingress/
│   │   └── monitoring/
│   └── nginx/
│       ├── nginx.conf
│       ├── rtmp.conf
│       └── ssl/
├── services/
│   ├── api-gateway/
│   │   ├── Dockerfile
│   │   ├── package.json
│   │   ├── tsconfig.json
│   │   ├── src/
│   │   │   ├── main.ts
│   │   │   ├── app.module.ts
│   │   │   ├── middleware/
│   │   │   │   ├── auth.middleware.ts
│   │   │   │   ├── rate-limit.middleware.ts
│   │   │   │   └── cors.middleware.ts
│   │   │   ├── guards/
│   │   │   └── filters/
│   │   ├── test/
│   │   └── dist/
│   ├── auth-service/
│   │   ├── Dockerfile
│   │   ├── package.json
│   │   ├── tsconfig.json
│   │   ├── src/
│   │   │   ├── main.ts
│   │   │   ├── app.module.ts
│   │   │   ├── auth/
│   │   │   │   ├── auth.controller.ts
│   │   │   │   ├── auth.service.ts
│   │   │   │   ├── auth.module.ts
│   │   │   │   ├── dto/
│   │   │   │   │   ├── register.dto.ts
│   │   │   │   │   ├── login.dto.ts
│   │   │   │   │   └── reset-password.dto.ts
│   │   │   │   ├── strategies/
│   │   │   │   │   ├── jwt.strategy.ts
│   │   │   │   │   ├── google.strategy.ts
│   │   │   │   │   └── facebook.strategy.ts
│   │   │   │   └── guards/
│   │   │   │       ├── jwt.guard.ts
│   │   │   │       └── roles.guard.ts
│   │   │   ├── users/
│   │   │   │   ├── users.controller.ts
│   │   │   │   ├── users.service.ts
│   │   │   │   ├── users.module.ts
│   │   │   │   ├── entities/
│   │   │   │   │   └── user.entity.ts
│   │   │   │   └── dto/
│   │   │   │       └── update-profile.dto.ts
│   │   │   ├── email/
│   │   │   │   ├── email.service.ts
│   │   │   │   ├── email.module.ts
│   │   │   │   └── templates/
│   │   │   │       ├── verification.hbs
│   │   │   │       └── reset-password.hbs
│   │   │   ├── database/
│   │   │   │   ├── database.module.ts
│   │   │   │   └── migrations/
│   │   │   ├── common/
│   │   │   │   ├── decorators/
│   │   │   │   ├── filters/
│   │   │   │   ├── guards/
│   │   │   │   ├── interceptors/
│   │   │   │   └── pipes/
│   │   │   └── config/
│   │   │       ├── configuration.ts
│   │   │       └── validation.ts
│   │   ├── test/
│   │   │   ├── unit/
│   │   │   ├── integration/
│   │   │   └── e2e/
│   │   └── dist/
│   ├── user-service/
│   │   ├── Dockerfile
│   │   ├── package.json
│   │   ├── tsconfig.json
│   │   ├── src/
│   │   │   ├── main.ts
│   │   │   ├── app.module.ts
│   │   │   ├── users/
│   │   │   │   ├── users.controller.ts
│   │   │   │   ├── users.service.ts
│   │   │   │   ├── users.module.ts
│   │   │   │   ├── entities/
│   │   │   │   │   ├── user.entity.ts
│   │   │   │   │   ├── user-profile.entity.ts
│   │   │   │   │   └── follow.entity.ts
│   │   │   │   └── dto/
│   │   │   ├── follows/
│   │   │   │   ├── follows.controller.ts
│   │   │   │   ├── follows.service.ts
│   │   │   │   └── follows.module.ts
│   │   │   ├── uploads/
│   │   │   │   ├── uploads.controller.ts
│   │   │   │   ├── uploads.service.ts
│   │   │   │   └── uploads.module.ts
│   │   │   └── common/
│   │   ├── test/
│   │   └── dist/
│   ├── stream-service/
│   │   ├── Dockerfile
│   │   ├── package.json
│   │   ├── tsconfig.json
│   │   ├── src/
│   │   │   ├── main.ts
│   │   │   ├── app.module.ts
│   │   │   ├── streams/
│   │   │   │   ├── streams.controller.ts
│   │   │   │   ├── streams.service.ts
│   │   │   │   ├── streams.module.ts
│   │   │   │   ├── entities/
│   │   │   │   │   ├── stream.entity.ts
│   │   │   │   │   ├── stream-key.entity.ts
│   │   │   │   │   └── stream-category.entity.ts
│   │   │   │   └── dto/
│   │   │   │       ├── create-stream.dto.ts
│   │   │   │       └── update-stream.dto.ts
│   │   │   ├── transcoding/
│   │   │   │   ├── transcoding.service.ts
│   │   │   │   ├── transcoding.module.ts
│   │   │   │   └── workers/
│   │   │   │       ├── ffmpeg.worker.ts
│   │   │   │       └── hls.worker.ts
│   │   │   ├── webhooks/
│   │   │   │   ├── webhooks.controller.ts
│   │   │   │   ├── webhooks.service.ts
│   │   │   │   └── webhooks.module.ts
│   │   │   ├── analytics/
│   │   │   │   ├── analytics.service.ts
│   │   │   │   └── analytics.module.ts
│   │   │   └── storage/
│   │   │       ├── storage.service.ts
│   │   │       └── storage.module.ts
│   │   ├── test/
│   │   └── dist/
│   ├── chat-service/
│   │   ├── Dockerfile
│   │   ├── package.json
│   │   ├── tsconfig.json
│   │   ├── src/
│   │   │   ├── main.ts
│   │   │   ├── app.module.ts
│   │   │   ├── chat/
│   │   │   │   ├── chat.gateway.ts
│   │   │   │   ├── chat.service.ts
│   │   │   │   ├── chat.module.ts
│   │   │   │   ├── entities/
│   │   │   │   │   ├── chat-message.entity.ts
│   │   │   │   │   ├── chat-moderator.entity.ts
│   │   │   │   │   └── chat-ban.entity.ts
│   │   │   │   └── dto/
│   │   │   │       ├── send-message.dto.ts
│   │   │   │       └── moderate-message.dto.ts
│   │   │   ├── moderation/
│   │   │   │   ├── moderation.service.ts
│   │   │   │   ├── moderation.module.ts
│   │   │   │   └── filters/
│   │   │   │       ├── profanity.filter.ts
│   │   │   │       ├── spam.filter.ts
│   │   │   │       └── link.filter.ts
│   │   │   ├── emotes/
│   │   │   │   ├── emotes.service.ts
│   │   │   │   └── emotes.module.ts
│   │   │   └── redis/
│   │   │       ├── redis.service.ts
│   │   │       └── redis.module.ts
│   │   ├── test/
│   │   └── dist/
│   ├── payment-service/
│   │   ├── Dockerfile
│   │   ├── package.json
│   │   ├── tsconfig.json
│   │   ├── src/
│   │   │   ├── main.ts
│   │   │   ├── app.module.ts
│   │   │   ├── payments/
│   │   │   │   ├── payments.controller.ts
│   │   │   │   ├── payments.service.ts
│   │   │   │   ├── payments.module.ts
│   │   │   │   ├── entities/
│   │   │   │   │   ├── payment.entity.ts
│   │   │   │   │   ├── subscription.entity.ts
│   │   │   │   │   └── wallet.entity.ts
│   │   │   │   └── dto/
│   │   │   │       ├── create-tip.dto.ts
│   │   │   │       └── create-subscription.dto.ts
│   │   │   ├── providers/
│   │   │   │   ├── liqpay/
│   │   │   │   │   ├── liqpay.service.ts
│   │   │   │   │   └── liqpay.module.ts
│   │   │   │   ├── fondy/
│   │   │   │   │   ├── fondy.service.ts
│   │   │   │   │   └── fondy.module.ts
│   │   │   │   └── stripe/
│   │   │   │       ├── stripe.service.ts
│   │   │   │       └── stripe.module.ts
│   │   │   ├── webhooks/
│   │   │   │   ├── webhooks.controller.ts
│   │   │   │   ├── webhooks.service.ts
│   │   │   │   └── webhooks.module.ts
│   │   │   ├── wallets/
│   │   │   │   ├── wallets.service.ts
│   │   │   │   └── wallets.module.ts
│   │   │   └── subscriptions/
│   │   │       ├── subscriptions.service.ts
│   │   │       └── subscriptions.module.ts
│   │   ├── test/
│   │   └── dist/
│   ├── notification-service/
│   │   ├── Dockerfile
│   │   ├── package.json
│   │   ├── tsconfig.json
│   │   ├── src/
│   │   │   ├── main.ts
│   │   │   ├── app.module.ts
│   │   │   ├── notifications/
│   │   │   │   ├── notifications.controller.ts
│   │   │   │   ├── notifications.service.ts
│   │   │   │   ├── notifications.module.ts
│   │   │   │   └── entities/
│   │   │   │       └── notification.entity.ts
│   │   │   ├── email/
│   │   │   │   ├── email.service.ts
│   │   │   │   ├── email.module.ts
│   │   │   │   └── templates/
│   │   │   ├── push/
│   │   │   │   ├── push.service.ts
│   │   │   │   └── push.module.ts
│   │   │   └── sms/
│   │   │       ├── sms.service.ts
│   │   │       └── sms.module.ts
│   │   ├── test/
│   │   └── dist/
│   ├── admin-service/
│   │   ├── Dockerfile
│   │   ├── package.json
│   │   ├── tsconfig.json
│   │   ├── src/
│   │   │   ├── main.ts
│   │   │   ├── app.module.ts
│   │   │   ├── admin/
│   │   │   │   ├── admin.controller.ts
│   │   │   │   ├── admin.service.ts
│   │   │   │   └── admin.module.ts
│   │   │   ├── moderation/
│   │   │   │   ├── moderation.controller.ts
│   │   │   │   ├── moderation.service.ts
│   │   │   │   └── moderation.module.ts
│   │   │   ├── reports/
│   │   │   │   ├── reports.controller.ts
│   │   │   │   ├── reports.service.ts
│   │   │   │   ├── reports.module.ts
│   │   │   │   └── entities/
│   │   │   │       └── report.entity.ts
│   │   │   ├── analytics/
│   │   │   │   ├── analytics.controller.ts
│   │   │   │   ├── analytics.service.ts
│   │   │   │   └── analytics.module.ts
│   │   │   └── audit/
│   │   │       ├── audit.service.ts
│   │   │       ├── audit.module.ts
│   │   │       └── entities/
│   │   │           └── audit-log.entity.ts
│   │   ├── test/
│   │   └── dist/
│   └── shared/
│       ├── database/
│       │   ├── database.module.ts
│       │   ├── entities/
│       │   └── migrations/
│       ├── redis/
│       │   ├── redis.module.ts
│       │   └── redis.service.ts
│       ├── storage/
│       │   ├── storage.module.ts
│       │   └── storage.service.ts
│       ├── common/
│       │   ├── decorators/
│       │   ├── filters/
│       │   ├── guards/
│       │   ├── interceptors/
│       │   ├── pipes/
│       │   └── utils/
│       └── types/
│           ├── user.types.ts
│           ├── stream.types.ts
│           ├── payment.types.ts
│           └── chat.types.ts
├── frontend/
│   ├── Dockerfile
│   ├── package.json
│   ├── tsconfig.json
│   ├── vite.config.ts
│   ├── index.html
│   ├── public/
│   │   ├── favicon.ico
│   │   ├── manifest.json
│   │   ├── icons/
│   │   └── locales/
│   │       ├── uk.json
│   │       ├── en.json
│   │       └── ru.json
│   ├── src/
│   │   ├── main.tsx
│   │   ├── App.tsx
│   │   ├── components/
│   │   │   ├── ui/
│   │   │   │   ├── button.tsx
│   │   │   │   ├── input.tsx
│   │   │   │   ├── modal.tsx
│   │   │   │   ├── dropdown.tsx
│   │   │   │   └── toast.tsx
│   │   │   ├── layout/
│   │   │   │   ├── Header.tsx
│   │   │   │   ├── Sidebar.tsx
│   │   │   │   ├── Footer.tsx
│   │   │   │   └── Navigation.tsx
│   │   │   ├── auth/
│   │   │   │   ├── LoginForm.tsx
│   │   │   │   ├── RegisterForm.tsx
│   │   │   │   ├── ForgotPasswordForm.tsx
│   │   │   │   └── OAuthButtons.tsx
│   │   │   ├── stream/
│   │   │   │   ├── StreamCard.tsx
│   │   │   │   ├── StreamGrid.tsx
│   │   │   │   ├── StreamPlayer.tsx
│   │   │   │   ├── StreamInfo.tsx
│   │   │   │   ├── StreamControls.tsx
│   │   │   │   └── StreamSettings.tsx
│   │   │   ├── chat/
│   │   │   │   ├── ChatContainer.tsx
│   │   │   │   ├── ChatMessage.tsx
│   │   │   │   ├── ChatInput.tsx
│   │   │   │   ├── ChatUserList.tsx
│   │   │   │   └── ChatModeration.tsx
│   │   │   ├── user/
│   │   │   │   ├── UserProfile.tsx
│   │   │   │   ├── UserSettings.tsx
│   │   │   │   ├── UserFollows.tsx
│   │   │   │   └── UserSubscriptions.tsx
│   │   │   ├── payment/
│   │   │   │   ├── TipModal.tsx
│   │   │   │   ├── SubscriptionModal.tsx
│   │   │   │   ├── PaymentForm.tsx
│   │   │   │   └── WalletBalance.tsx
│   │   │   └── admin/
│   │   │       ├── AdminDashboard.tsx
│   │   │       ├── UserManagement.tsx
│   │   │       ├── ContentModeration.tsx
│   │   │       └── Analytics.tsx
│   │   ├── pages/
│   │   │   ├── HomePage.tsx
│   │   │   ├── BrowsePage.tsx
│   │   │   ├── StreamPage.tsx
│   │   │   ├── ProfilePage.tsx
│   │   │   ├── SettingsPage.tsx
│   │   │   ├── DashboardPage.tsx
│   │   │   ├── AdminPage.tsx
│   │   │   └── NotFoundPage.tsx
│   │   ├── hooks/
│   │   │   ├── useAuth.ts
│   │   │   ├── useStream.ts
│   │   │   ├── useChat.ts
│   │   │   ├── usePayment.ts
│   │   │   ├── useSocket.ts
│   │   │   └── useLocalStorage.ts
│   │   ├── services/
│   │   │   ├── api.ts
│   │   │   ├── auth.service.ts
│   │   │   ├── stream.service.ts
│   │   │   ├── chat.service.ts
│   │   │   ├── payment.service.ts
│   │   │   ├── user.service.ts
│   │   │   └── socket.service.ts
│   │   ├── stores/
│   │   │   ├── authStore.ts
│   │   │   ├── streamStore.ts
│   │   │   ├── chatStore.ts
│   │   │   ├── userStore.ts
│   │   │   └── paymentStore.ts
│   │   ├── utils/
│   │   │   ├── constants.ts
│   │   │   ├── helpers.ts
│   │   │   ├── validation.ts
│   │   │   ├── formatting.ts
│   │   │   └── i18n.ts
│   │   ├── types/
│   │   │   ├── auth.types.ts
│   │   │   ├── stream.types.ts
│   │   │   ├── chat.types.ts
│   │   │   ├── user.types.ts
│   │   │   └── payment.types.ts
│   │   └── styles/
│   │       ├── globals.css
│   │       ├── components.css
│   │       └── tailwind.css
│   ├── test/
│   │   ├── unit/
│   │   ├── integration/
│   │   └── e2e/
│   │       ├── auth.spec.ts
│   │       ├── streaming.spec.ts
│   │       ├── chat.spec.ts
│   │       └── payment.spec.ts
│   └── dist/
├── mobile/
│   ├── package.json
│   ├── tsconfig.json
│   ├── vite.config.ts
│   ├── capacitor.config.ts
│   ├── public/
│   ├── src/
│   │   ├── main.tsx
│   │   ├── App.tsx
│   │   ├── components/
│   │   │   ├── mobile/
│   │   │   │   ├── MobilePlayer.tsx
│   │   │   │   ├── MobileChat.tsx
│   │   │   │   ├── MobileNavigation.tsx
│   │   │   │   └── MobileControls.tsx
│   │   │   └── shared/
│   │   ├── pages/
│   │   │   ├── mobile/
│   │   │   │   ├── MobileHomePage.tsx
│   │   │   │   ├── MobileStreamPage.tsx
│   │   │   │   └── MobileProfilePage.tsx
│   │   │   └── shared/
│   │   └── styles/
│   │       └── mobile.css
│   └── android/
│       └── ios/
├── streaming/
│   ├── nginx-rtmp/
│   │   ├── Dockerfile
│   │   ├── nginx.conf
│   │   ├── rtmp.conf
│   │   └── scripts/
│   │       ├── on_publish.sh
│   │       ├── on_play.sh
│   │       └── on_done.sh
│   ├── transcoding/
│   │   ├── Dockerfile
│   │   ├── package.json
│   │   ├── src/
│   │   │   ├── transcoder.ts
│   │   │   ├── workers/
│   │   │   │   ├── ffmpeg.worker.ts
│   │   │   │   └── hls.worker.ts
│   │   │   ├── config/
│   │   │   │   ├── presets.ts
│   │   │   │   └── quality.ts
│   │   │   └── utils/
│   │   │       ├── ffmpeg.utils.ts
│   │   │       └── storage.utils.ts
│   │   └── test/
│   ├── webrtc/
│   │   ├── Dockerfile
│   │   ├── package.json
│   │   ├── src/
│   │   │   ├── server.ts
│   │   │   ├── mediasoup/
│   │   │   │   ├── worker.ts
│   │   │   │   ├── router.ts
│   │   │   │   └── transport.ts
│   │   │   ├── signaling/
│   │   │   │   ├── signaling.gateway.ts
│   │   │   │   └── signaling.service.ts
│   │   │   └── config/
│   │   │       └── mediasoup.config.ts
│   │   └── test/
│   └── cdn/
│       ├── cloudflare/
│       │   ├── workers/
│       │   └── rules/
│       └── nginx/
│           ├── nginx.conf
│           └── cache.conf
├── monitoring/
│   ├── prometheus/
│   │   ├── prometheus.yml
│   │   ├── alerts.yml
│   │   └── rules/
│   ├── grafana/
│   │   ├── dashboards/
│   │   │   ├── system-overview.json
│   │   │   ├── application-metrics.json
│   │   │   ├── streaming-metrics.json
│   │   │   └── business-metrics.json
│   │   ├── provisioning/
│   │   │   ├── datasources/
│   │   │   └── dashboards/
│   │   └── grafana.ini
│   ├── elasticsearch/
│   │   ├── elasticsearch.yml
│   │   └── mappings/
│   ├── logstash/
│   │   ├── logstash.conf
│   │   ├── pipelines/
│   │   └── patterns/
│   └── kibana/
│       ├── kibana.yml
│       └── dashboards/
├── database/
│   ├── postgresql/
│   │   ├── init/
│   │   │   ├── 01-create-databases.sql
│   │   │   ├── 02-create-users.sql
│   │   │   └── 03-grant-permissions.sql
│   │   ├── migrations/
│   │   │   ├── 001_create_users_table.sql
│   │   │   ├── 002_create_streams_table.sql
│   │   │   ├── 003_create_payments_table.sql
│   │   │   ├── 004_create_chat_tables.sql
│   │   │   └── 005_create_indexes.sql
│   │   ├── seeds/
│   │   │   ├── users.sql
│   │   │   ├── categories.sql
│   │   │   └── test-data.sql
│   │   └── backups/
│   └── redis/
│       ├── redis.conf
│       └── scripts/
├── scripts/
│   ├── setup/
│   │   ├── install-dependencies.sh
│   │   ├── setup-development.sh
│   │   ├── setup-production.sh
│   │   └── create-ssl-certs.sh
│   ├── deployment/
│   │   ├── deploy.sh
│   │   ├── rollback.sh
│   │   ├── health-check.sh
│   │   └── backup.sh
│   ├── maintenance/
│   │   ├── cleanup-old-streams.sh
│   │   ├── optimize-database.sh
│   │   └── update-ssl-certs.sh
│   └── testing/
│       ├── run-tests.sh
│       ├── load-test.sh
│       └── simulate-stream.sh
├── tests/
│   ├── unit/
│   │   ├── auth/
│   │   ├── streams/
│   │   ├── chat/
│   │   ├── payments/
│   │   └── users/
│   ├── integration/
│   │   ├── api/
│   │   ├── database/
│   │   ├── streaming/
│   │   └── payments/
│   ├── e2e/
│   │   ├── user-flows/
│   │   ├── streaming-flows/
│   │   ├── payment-flows/
│   │   └── admin-flows/
│   ├── load/
│   │   ├── streaming-load.js
│   │   ├── api-load.js
│   │   └── chat-load.js
│   └── fixtures/
│       ├── users.json
│       ├── streams.json
│       └── payments.json
└── tools/
    ├── cli/
    │   ├── package.json
    │   ├── src/
    │   │   ├── commands/
    │   │   │   ├── user.ts
    │   │   │   ├── stream.ts
    │   │   │   └── admin.ts
    │   │   └── utils/
    │   └── bin/
    ├── generators/
    │   ├── service-generator.js
    │   ├── component-generator.js
    │   └── migration-generator.js
    └── validators/
        ├── api-validator.js
        ├── schema-validator.js
        └── security-validator.js
Key Directory Explanations
/services/ - Microservices
Each service is a standalone NestJS application with its own:

Dockerfile for containerization
src/ with modular structure (controllers, services, entities, DTOs)
test/ with unit, integration, and e2e tests
dist/ for compiled TypeScript output
/frontend/ - React Web Application
src/components/ - Reusable UI components organized by feature
src/pages/ - Route-level components
src/hooks/ - Custom React hooks for business logic
src/services/ - API client services
src/stores/ - Zustand state management stores
test/e2e/ - Playwright end-to-end tests
/streaming/ - Streaming Infrastructure
nginx-rtmp/ - RTMP ingestion server configuration
transcoding/ - FFmpeg transcoding workers
webrtc/ - MediaSoup WebRTC SFU server
cdn/ - CDN configuration and edge rules
/infrastructure/ - Infrastructure as Code
terraform/ - Infrastructure provisioning
kubernetes/ - K8s manifests for deployment
nginx/ - Load balancer and reverse proxy configs
/monitoring/ - Observability Stack
prometheus/ - Metrics collection configuration
grafana/ - Dashboards and visualizations
elasticsearch/ - Log storage and indexing
logstash/ - Log processing pipeline
kibana/ - Log analysis and visualization
/database/ - Database Setup
postgresql/ - Database initialization, migrations, and seeds
redis/ - Cache configuration and scripts
/scripts/ - Automation Scripts
setup/ - Environment setup automation
deployment/ - Deployment and rollback scripts
maintenance/ - Routine maintenance tasks
testing/ - Test execution and simulation scripts
/tests/ - Test Suites
unit/ - Service-level unit tests
integration/ - Cross-service integration tests
e2e/ - End-to-end user journey tests
load/ - Performance and load testing scripts
File Naming Conventions
Backend (NestJS)
Controllers: *.controller.ts (e.g., auth.controller.ts)
Services: *.service.ts (e.g., auth.service.ts)
Modules: *.module.ts (e.g., auth.module.ts)
Entities: *.entity.ts (e.g., user.entity.ts)
DTOs: *.dto.ts (e.g., create-user.dto.ts)
Guards: *.guard.ts (e.g., jwt.guard.ts)
Middlewares: *.middleware.ts (e.g., auth.middleware.ts)
Frontend (React)
Components: PascalCase .tsx (e.g., StreamPlayer.tsx)
Pages: PascalCase with “Page” suffix (e.g., HomePage.tsx)
Hooks: camelCase with “use” prefix (e.g., useAuth.ts)
Services: camelCase with “.service” suffix (e.g., auth.service.ts)
Stores: camelCase with “Store” suffix (e.g., authStore.ts)
Types: camelCase with “.types” suffix (e.g., user.types.ts)
Configuration Files
Docker: Dockerfile (no extension)
Docker Compose: docker-compose.yml, docker-compose.prod.yml
Kubernetes: kebab-case .yaml (e.g., auth-service-deployment.yaml)
Environment: .env, .env.example, .env.production
Development Workflow
1. Local Development Setup
# Clone repository
git clone <repository-url>
cd ukrainian-livestream-platform

# Setup environment
cp .env.example .env
./scripts/setup/setup-development.sh

# Start services
docker-compose up -d
2. Service Development
# Navigate to service
cd services/auth-service

# Install dependencies
npm install

# Run in development mode
npm run start:dev

# Run tests
npm run test
npm run test:e2e
3. Frontend Development
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev

# Run tests
npm run test
npm run test:e2e
4. Build and Deploy
# Build all services
./scripts/deployment/build.sh

# Deploy to staging
./scripts/deployment/deploy.sh staging

# Deploy to production
./scripts/deployment/deploy.sh production
This file structure provides a comprehensive foundation for developing, testing, and deploying the Ukrainian livestreaming platform while maintaining clear separation of concerns and scalability.