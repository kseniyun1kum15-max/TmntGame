import { STORAGE_KEYS } from './constants';

/**
 * Save token to localStorage
 * @param {string} token 
 */
export const saveToken = (token) => {
    try {
        localStorage.setItem(STORAGE_KEYS.TOKEN, token);
    } catch (error) {
        console.error('Error saving token:', error);
    }
};

/**
 * Get token from localStorage
 * @returns {string|null}
 */
export const getToken = () => {
    try {
        return localStorage.getItem(STORAGE_KEYS.TOKEN);
    } catch (error) {
        console.error('Error getting token:', error);
        return null;
    }
};

/**
 * Remove token from localStorage
 */
export const removeToken = () => {
    try {
        localStorage.removeItem(STORAGE_KEYS.TOKEN);
    } catch (error) {
        console.error('Error removing token:', error);
    }
};

/**
 * Check if user is authenticated
 * @returns {boolean}
 */
export const isAuthenticated = () => {
    return !!getToken();
};

/**
 * Save user data to localStorage
 * @param {object} user 
 */
export const saveUser = (user) => {
    try {
        localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
    } catch (error) {
        console.error('Error saving user:', error);
    }
};

/**
 * Get user data from localStorage
 * @returns {object|null}
 */
export const getUser = () => {
    try {
        const user = localStorage.getItem(STORAGE_KEYS.USER);
        return user ? JSON.parse(user) : null;
    } catch (error) {
        console.error('Error getting user:', error);
        return null;
    }
};

/**
 * Remove user data from localStorage
 */
export const removeUser = () => {
    try {
        localStorage.removeItem(STORAGE_KEYS.USER);
    } catch (error) {
        console.error('Error removing user:', error);
    }
};

/**
 * Clear all auth data from localStorage
 */
export const clearAuthData = () => {
    removeToken();
    removeUser();
};
