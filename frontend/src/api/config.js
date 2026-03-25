import { API_BASE_URL } from '../utils/constants';
import { getToken } from '../utils/storage';

/**
 * Base API configuration
 */
export const apiConfig = {
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
};

/**
 * Get authorization headers with token
 * @returns {object}
 */
export const getAuthHeaders = () => {
    const token = getToken();
    return {
        ...apiConfig.headers,
        ...(token && { Authorization: `Bearer ${token}` }),
    };
};

/**
 * Make API request with error handling
 * @param {string} url 
 * @param {object} options 
 * @returns {Promise}
 */
export const apiRequest = async (url, options = {}) => {
    try {
        const response = await fetch(`${apiConfig.baseURL}${url}`, {
            ...options,
            headers: {
                ...apiConfig.headers,
                ...options.headers,
            },
        });

        // Handle non-OK responses
        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(errorText || `HTTP error! status: ${response.status}`);
        }

        // Try to parse JSON, return text if fails
        const contentType = response.headers.get('content-type');
        if (contentType && contentType.includes('application/json')) {
            return await response.json();
        }
        
        return await response.text();
    } catch (error) {
        console.error('API Request Error:', error);
        throw error;
    }
};
