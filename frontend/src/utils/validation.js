import { VALIDATION_RULES, ERROR_MESSAGES } from './constants';

/**
 * Validate email format
 * @param {string} email 
 * @returns {object} { isValid: boolean, error: string }
 */
export const validateEmail = (email) => {
    if (!email || email.trim() === '') {
        return { isValid: false, error: ERROR_MESSAGES.REQUIRED_FIELDS };
    }
    
    if (!VALIDATION_RULES.EMAIL_REGEX.test(email)) {
        return { isValid: false, error: ERROR_MESSAGES.INVALID_EMAIL };
    }
    
    return { isValid: true, error: null };
};

/**
 * Validate password strength
 * @param {string} password 
 * @returns {object} { isValid: boolean, error: string }
 */
export const validatePassword = (password) => {
    if (!password || password.trim() === '') {
        return { isValid: false, error: ERROR_MESSAGES.REQUIRED_FIELDS };
    }
    
    if (password.length < VALIDATION_RULES.MIN_PASSWORD_LENGTH) {
        return { isValid: false, error: ERROR_MESSAGES.WEAK_PASSWORD };
    }
    
    return { isValid: true, error: null };
};

/**
 * Validate login form
 * @param {string} email 
 * @param {string} password 
 * @returns {object} { isValid: boolean, errors: object }
 */
export const validateLoginForm = (email, password) => {
    const emailValidation = validateEmail(email);
    const passwordValidation = validatePassword(password);
    
    return {
        isValid: emailValidation.isValid && passwordValidation.isValid,
        errors: {
            email: emailValidation.error,
            password: passwordValidation.error,
        }
    };
};

/**
 * Validate register form
 * @param {string} email 
 * @param {string} password 
 * @returns {object} { isValid: boolean, errors: object }
 */
export const validateRegisterForm = (email, password) => {
    return validateLoginForm(email, password);
};
