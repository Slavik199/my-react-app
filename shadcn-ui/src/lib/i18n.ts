import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// Ukrainian translations
const resources = {
  uk: {
    translation: {
      // Navigation
      'nav.home': 'Головна',
      'nav.browse': 'Огляд',
      'nav.dashboard': 'Панель',
      'nav.login': 'Увійти',
      'nav.register': 'Реєстрація',
      'nav.logout': 'Вийти',
      'nav.profile': 'Профіль',

      // Home page
      'home.title': 'StreamUA - Українська стрімінгова платформа',
      'home.subtitle': 'Дивіться та транслюйте контент українською мовою',
      'home.featured': 'Рекомендовані стріми',
      'home.live': 'Прямий ефір',
      'home.viewers': 'глядачів',
      'home.category': 'Категорія',
      'home.noStreams': 'Наразі немає активних стрімів',

      // Stream page
      'stream.chat': 'Чат',
      'stream.viewers': 'Глядачі',
      'stream.follow': 'Підписатися',
      'stream.tip': 'Підтримати',
      'stream.share': 'Поділитися',
      'stream.offline': 'Стрім офлайн',
      'stream.loading': 'Завантаження...',

      // Chat
      'chat.placeholder': 'Напишіть повідомлення...',
      'chat.send': 'Надіслати',
      'chat.loginToChat': 'Увійдіть, щоб писати в чат',
      'chat.connected': 'Підключено до чату',
      'chat.disconnected': 'Відключено від чату',

      // Authentication
      'auth.login': 'Вхід',
      'auth.register': 'Реєстрація',
      'auth.email': 'Електронна пошта',
      'auth.password': 'Пароль',
      'auth.confirmPassword': 'Підтвердіть пароль',
      'auth.username': 'Ім\'я користувача',
      'auth.displayName': 'Відображуване ім\'я',
      'auth.loginButton': 'Увійти',
      'auth.registerButton': 'Зареєструватися',
      'auth.forgotPassword': 'Забули пароль?',
      'auth.alreadyHaveAccount': 'Вже маєте акаунт?',
      'auth.dontHaveAccount': 'Немає акаунта?',

      // Dashboard
      'dashboard.title': 'Панель стрімера',
      'dashboard.streamKey': 'Ключ стріму',
      'dashboard.rtmpUrl': 'RTMP URL',
      'dashboard.streamTitle': 'Назва стріму',
      'dashboard.streamDescription': 'Опис стріму',
      'dashboard.category': 'Категорія',
      'dashboard.startStream': 'Почати стрім',
      'dashboard.stopStream': 'Зупинити стрім',
      'dashboard.streamStatus': 'Статус стріму',
      'dashboard.analytics': 'Аналітика',
      'dashboard.earnings': 'Заробіток',

      // Categories
      'category.gaming': 'Ігри',
      'category.music': 'Музика',
      'category.talk': 'Розмови',
      'category.art': 'Мистецтво',
      'category.education': 'Освіта',
      'category.sports': 'Спорт',
      'category.other': 'Інше',

      // Payments
      'payment.tip': 'Підтримка',
      'payment.amount': 'Сума',
      'payment.currency': 'грн',
      'payment.message': 'Повідомлення',
      'payment.send': 'Відправити',
      'payment.success': 'Дякуємо за підтримку!',
      'payment.error': 'Помилка платежу',

      // Common
      'common.loading': 'Завантаження...',
      'common.error': 'Помилка',
      'common.success': 'Успішно',
      'common.cancel': 'Скасувати',
      'common.save': 'Зберегти',
      'common.delete': 'Видалити',
      'common.edit': 'Редагувати',
      'common.back': 'Назад',
      'common.next': 'Далі',
      'common.previous': 'Попередній',
      'common.search': 'Пошук',
      'common.filter': 'Фільтр',
      'common.sort': 'Сортування',

      // Time formats
      'time.now': 'зараз',
      'time.minutesAgo': '{{count}} хв тому',
      'time.hoursAgo': '{{count}} год тому',
      'time.daysAgo': '{{count}} дн тому',

      // Errors
      'error.network': 'Помилка мережі',
      'error.unauthorized': 'Не авторизовано',
      'error.forbidden': 'Доступ заборонено',
      'error.notFound': 'Не знайдено',
      'error.serverError': 'Помилка сервера',
      'error.validation': 'Помилка валідації',
    }
  },
  en: {
    translation: {
      // Fallback English translations
      'nav.home': 'Home',
      'nav.browse': 'Browse',
      'nav.dashboard': 'Dashboard',
      'nav.login': 'Login',
      'nav.register': 'Register',
      'nav.logout': 'Logout',
      'nav.profile': 'Profile',

      'home.title': 'StreamUA - Ukrainian Streaming Platform',
      'home.subtitle': 'Watch and stream content in Ukrainian',
      'home.featured': 'Featured Streams',
      'home.live': 'Live',
      'home.viewers': 'viewers',
      'home.category': 'Category',
      'home.noStreams': 'No active streams right now',

      'stream.chat': 'Chat',
      'stream.viewers': 'Viewers',
      'stream.follow': 'Follow',
      'stream.tip': 'Tip',
      'stream.share': 'Share',
      'stream.offline': 'Stream Offline',
      'stream.loading': 'Loading...',

      'chat.placeholder': 'Type a message...',
      'chat.send': 'Send',
      'chat.loginToChat': 'Login to chat',
      'chat.connected': 'Connected to chat',
      'chat.disconnected': 'Disconnected from chat',

      'auth.login': 'Login',
      'auth.register': 'Register',
      'auth.email': 'Email',
      'auth.password': 'Password',
      'auth.confirmPassword': 'Confirm Password',
      'auth.username': 'Username',
      'auth.displayName': 'Display Name',
      'auth.loginButton': 'Login',
      'auth.registerButton': 'Register',
      'auth.forgotPassword': 'Forgot Password?',
      'auth.alreadyHaveAccount': 'Already have an account?',
      'auth.dontHaveAccount': 'Don\'t have an account?',

      'dashboard.title': 'Streamer Dashboard',
      'dashboard.streamKey': 'Stream Key',
      'dashboard.rtmpUrl': 'RTMP URL',
      'dashboard.streamTitle': 'Stream Title',
      'dashboard.streamDescription': 'Stream Description',
      'dashboard.category': 'Category',
      'dashboard.startStream': 'Start Stream',
      'dashboard.stopStream': 'Stop Stream',
      'dashboard.streamStatus': 'Stream Status',
      'dashboard.analytics': 'Analytics',
      'dashboard.earnings': 'Earnings',

      'category.gaming': 'Gaming',
      'category.music': 'Music',
      'category.talk': 'Talk Shows',
      'category.art': 'Art',
      'category.education': 'Education',
      'category.sports': 'Sports',
      'category.other': 'Other',

      'payment.tip': 'Tip',
      'payment.amount': 'Amount',
      'payment.currency': 'UAH',
      'payment.message': 'Message',
      'payment.send': 'Send',
      'payment.success': 'Thank you for your support!',
      'payment.error': 'Payment error',

      'common.loading': 'Loading...',
      'common.error': 'Error',
      'common.success': 'Success',
      'common.cancel': 'Cancel',
      'common.save': 'Save',
      'common.delete': 'Delete',
      'common.edit': 'Edit',
      'common.back': 'Back',
      'common.next': 'Next',
      'common.previous': 'Previous',
      'common.search': 'Search',
      'common.filter': 'Filter',
      'common.sort': 'Sort',

      'time.now': 'now',
      'time.minutesAgo': '{{count}} min ago',
      'time.hoursAgo': '{{count}} hr ago',
      'time.daysAgo': '{{count}} day ago',

      'error.network': 'Network error',
      'error.unauthorized': 'Unauthorized',
      'error.forbidden': 'Access forbidden',
      'error.notFound': 'Not found',
      'error.serverError': 'Server error',
      'error.validation': 'Validation error',
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'uk', // Default to Ukrainian
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;