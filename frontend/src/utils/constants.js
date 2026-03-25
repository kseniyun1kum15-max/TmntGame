// API URLs
export const API_BASE_URL = 'http://localhost:5000';

export const API_ENDPOINTS = {
    LOGIN: '/login',
    REGISTER: '/register',
    PROTECTED: '/protected',
};

// Routes
export const ROUTES = {
    HOME: '/',
    LOGIN: '/login',
    REGISTER: '/register',
    DASHBOARD: '/dashboard',
};

// Error messages
export const ERROR_MESSAGES = {
    REQUIRED_FIELDS: 'Заполните все поля',
    INVALID_EMAIL: 'Неверный формат email',
    WEAK_PASSWORD: 'Пароль должен содержать минимум 6 символов',
    LOGIN_FAILED: 'Ошибка входа',
    REGISTER_FAILED: 'Ошибка регистрации',
    NO_TOKEN: 'Токен не найден',
    NETWORK_ERROR: 'Ошибка сети',
};

// Storage keys
export const STORAGE_KEYS = {
    TOKEN: 'token',
    USER: 'user',
};

// Validation rules
export const VALIDATION_RULES = {
    EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    MIN_PASSWORD_LENGTH: 6,
};
