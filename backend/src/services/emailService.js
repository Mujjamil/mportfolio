/**
 * Email Service
 * 
 * Handles all email-related operations including:
 * - Admin notifications
 * - User auto-responses
 * - PDF attachments
 */

const sgMail = require('../config/sendgrid');
const fs = require('fs');
const path = require('path');

// Service to document mapping
const SERVICE_DOCUMENTS = {
    'Faculty Development Program (FDP)': 'fdp-brochure.pdf',
    'Student Development Program (SDP)': 'sdp-catalog.pdf',
    'AIY Analytics Platform': 'aiy-platform.pdf',
    'Custom AI Solutions': 'custom-ai.pdf',
    'General Consultation': 'consultation.pdf',
};

// Service-specific email messages
const SERVICE_MESSAGES = {
    'Faculty Development Program (FDP)': `Our Faculty Development Program offers:
• Comprehensive AI and EdTech training
• Customizable curriculum (half-day to multi-day sessions)
• Online, Offline, and Hybrid delivery modes
• Hands-on workshops with real-world applications
• Certificate of completion

Please find the detailed program brochure attached. I'll reach out within 24-48 hours to discuss your specific requirements.`,

    'Student Development Program (SDP)': `Our Student Development Program includes:
• Interactive AI and technology workshops
• Project-based learning approach
• Career-focused skill development
• Real-world applications and case studies
• Portfolio-building opportunities

The attached catalog contains our full workshop offerings. I'll contact you soon to customize a program for your students.`,

    'AIY Analytics Platform': `AIY Analytics Platform features:
• MCQ automation with AI-powered question generation
• Intelligent attendance tracking
• Comprehensive evaluation analytics
• Student performance insights
• Seamless LMS/ERP integration

The attached guide provides detailed platform information. I'll arrange a personalized demo for you shortly.`,

    'Custom AI Solutions': `Our Custom AI Solutions process:
• Comprehensive requirement analysis
• Tailored AI model development
• Integration with your existing systems
• Scalable and secure architecture
• Ongoing support and maintenance

Please review the attached process document. I'll schedule a consultation to discuss your unique needs.`,

    'General Consultation': `Our consultation services cover:
• AI strategy and roadmap development
• Digital transformation planning
• Technology assessment and recommendations
• Implementation guidance
• Change management support

The attached information sheet outlines our consultation approach. I'll reach out to schedule a strategy session.`,
};

/**
 * Sends admin notification email
 * @param {Object} formData - Contact form data
 */
async function sendAdminNotification(formData) {
    const { name, institution, email, phone, service, details } = formData;

    const msg = {
        to: process.env.ADMIN_EMAIL || 'ceo@aivalytics.com',
        from: process.env.ADMIN_EMAIL || 'ceo@aivalytics.com',
        subject: `New Inquiry - ${service}`,
        html: `
            <h2>New Work With Me Form Submission</h2>
            <table style="border-collapse: collapse; width: 100%; max-width: 600px;">
                <tr>
                    <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">Name</td>
                    <td style="padding: 10px; border: 1px solid #ddd;">${name}</td>
                </tr>
                <tr>
                    <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">Institution</td>
                    <td style="padding: 10px; border: 1px solid #ddd;">${institution}</td>
                </tr>
                <tr>
                    <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">Email</td>
                    <td style="padding: 10px; border: 1px solid #ddd;"><a href="mailto:${email}">${email}</a></td>
                </tr>
                <tr>
                    <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">Phone</td>
                    <td style="padding: 10px; border: 1px solid #ddd;">${phone}</td>
                </tr>
                <tr>
                    <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">Service</td>
                    <td style="padding: 10px; border: 1px solid #ddd;">${service}</td>
                </tr>
                <tr>
                    <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold; vertical-align: top;">Details</td>
                    <td style="padding: 10px; border: 1px solid #ddd;">${details || 'No additional details provided'}</td>
                </tr>
            </table>
        `,
    };

    await sgMail.send(msg);
}

/**
 * Sends user auto-response with PDF attachment
 * @param {Object} formData - Contact form data
 * @param {string} documentsPath - Path to documents folder
 */
async function sendUserResponse(formData, documentsPath) {
    const { name, institution, email, service } = formData;
    const documentName = SERVICE_DOCUMENTS[service];
    const documentPath = path.join(documentsPath, documentName);

    // Prepare email message
    const userEmail = {
        to: email,
        from: process.env.ADMIN_EMAIL || 'ceo@aivalytics.com',
        replyTo: process.env.ADMIN_EMAIL || 'ceo@aivalytics.com',
        subject: `Thank you for your interest in ${service}`,
        html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                <h2 style="color: #333;">Thank you for your interest!</h2>
                
                <p>Dear ${name},</p>
                
                <p>Thank you for reaching out! I've received your inquiry about <strong>${service}</strong> for ${institution}.</p>
                
                <div style="background: #f5f5f5; padding: 20px; margin: 20px 0; border-left: 4px solid #0066cc;">
                    ${SERVICE_MESSAGES[service]?.replace(/\n/g, '<br>') || ''}
                </div>
                
                <p>Best regards,</p>
                <p>
                    <strong>Maaz Patel</strong><br>
                    AI Platform Architect<br>
                    <a href="mailto:ceo@aivalytics.com">ceo@aivalytics.com</a>
                </p>
            </div>
        `,
    };

    // Add PDF attachment if file exists
    if (fs.existsSync(documentPath)) {
        const fileContent = fs.readFileSync(documentPath);
        userEmail.attachments = [{
            content: fileContent.toString('base64'),
            filename: documentName,
            type: 'application/pdf',
            disposition: 'attachment',
        }];
    }

    await sgMail.send(userEmail);
}

/**
 * Main function to send both emails
 * @param {Object} formData - Contact form data
 * @param {string} documentsPath - Path to documents folder
 */
async function sendContactEmails(formData, documentsPath) {
    try {
        // Send both emails concurrently
        await Promise.all([
            sendAdminNotification(formData),
            sendUserResponse(formData, documentsPath)
        ]);

        return { success: true, message: 'Emails sent successfully' };
    } catch (error) {
        console.error('Email sending error:', error);
        throw new Error(`Failed to send emails: ${error.message}`);
    }
}

module.exports = {
    sendAdminNotification,
    sendUserResponse,
    sendContactEmails
};
