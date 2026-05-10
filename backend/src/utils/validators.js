/**
 * Form Validation Utilities
 * 
 * Contains validation functions for contact form data.
 */

/**
 * Validates email format
 * @param {string} email - Email address to validate
 * @returns {boolean} - True if valid, false otherwise
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Validates required form fields
 * @param {Object} formData - Form data object
 * @returns {Object} - { isValid: boolean, errors: Array }
 */
function validateContactForm(formData) {
    const errors = [];
    const { name, institution, email, phone, service } = formData;

    if (!name || !name.trim()) {
        errors.push('Name is required');
    }

    if (!institution || !institution.trim()) {
        errors.push('Institution name is required');
    }

    if (!email || !email.trim()) {
        errors.push('Email is required');
    } else if (!isValidEmail(email)) {
        errors.push('Invalid email format');
    }

    if (!phone || !phone.trim()) {
        errors.push('Phone number is required');
    }

    if (!service || !service.trim()) {
        errors.push('Service selection is required');
    }

    return {
        isValid: errors.length === 0,
        errors
    };
}

module.exports = {
    isValidEmail,
    validateContactForm
};
