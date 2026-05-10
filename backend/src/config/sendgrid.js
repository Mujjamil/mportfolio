/**
 * SendGrid Configuration
 * 
 * Initializes and exports SendGrid client with API key from environment variables.
 */

const sgMail = require('@sendgrid/mail');

// Initialize SendGrid with API key
sgMail.setApiKey(process.env.SENDGRID_API_KEY);

module.exports = sgMail;
