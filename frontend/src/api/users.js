import { apiRequest, getAuthHeaders } from './config';

/**
 * Get current user profile
 * @returns {Promise<object>}
 */
export const getCurrentUser = async () => {
    const data = await apiRequest('/user/profile', {
        method: 'GET',
        headers: getAuthHeaders(),
    });
    
    return data;
};

/**
 * Update user profile
 * @param {object} userData 
 * @returns {Promise<object>}
 */
export const updateUserProfile = async (userData) => {
    const data = await apiRequest('/user/profile', {
        method: 'PUT',
        headers: getAuthHeaders(),
        body: JSON.stringify(userData),
    });
    
    return data;
};

/**
 * Get user by ID
 * @param {number} userId 
 * @returns {Promise<object>}
 */
export const getUserById = async (userId) => {
    const data = await apiRequest(`/users/${userId}`, {
        method: 'GET',
        headers: getAuthHeaders(),
    });
    
    return data;
};

// Добавьте другие user-related функции по мере необходимости
