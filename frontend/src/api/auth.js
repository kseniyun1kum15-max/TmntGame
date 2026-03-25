import { apiRequest, getAuthHeaders } from './config';
import { API_ENDPOINTS } from '../utils/constants';
import { saveToken, removeToken } from '../utils/storage';

/**
 * Login user
 * @param {string} email 
 * @param {string} password 
 * @returns {Promise<object>} { token: string }
 */
export const loginUser = async (email, password) => {
    const data = await apiRequest(API_ENDPOINTS.LOGIN, {
        method: 'POST',
        body: JSON.stringify({ email, password }),
    });
    
    // Save token to localStorage
    if (data.token) {
        saveToken(data.token);
    }
    
    return data;
};

/**
 * Register new user
 * @param {string} email 
 * @param {string} password 
 * @returns {Promise<string>} Success message
 */
export const registerUser = async (email, password) => {
    const data = await apiRequest(API_ENDPOINTS.REGISTER, {
        method: 'POST',
        body: JSON.stringify({ email, password }),
    });
    
    return data;
};

/**
 * Logout user (clear token)
 */
export const logoutUser = () => {
    removeToken();
};

/**
 * Verify token and get user info
 * @returns {Promise<object>}
 */
export const verifyToken = async () => {
    const data = await apiRequest(API_ENDPOINTS.PROTECTED, {
        method: 'GET',
        headers: getAuthHeaders(),
    });
    
    return data;
};
