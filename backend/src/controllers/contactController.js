/**
 * Contact Controller
 * 
 * Handles contact form submissions and coordinates email sending.
 */

const { validateContactForm } = require('../utils/validators');
const { sendContactEmails } = require('../services/emailService');

/**
 * Handles contact form submission
 * @param {Object} formData - Form data from request
 * @param {string} documentsPath - Path to PDF documents
 * @returns {Object} - Response object with success status
 */
async function handleContactSubmission(formData, documentsPath) {
    // Validate form data
    const validation = validateContactForm(formData);

    if (!validation.isValid) {
        throw new Error(`Validation failed: ${validation.errors.join(', ')}`);
    }

    // Send emails
    const result = await sendContactEmails(formData, documentsPath);

    return result;
}

module.exports = {
    handleContactSubmission
};
