const sgMail = require('@sendgrid/mail');
const fs = require('fs');
const path = require('path');

// Initialize SendGrid
sgMail.setApiKey(process.env.SENDGRID_API_KEY);

// Service to document mapping
const serviceDocuments = {
  'Faculty Development Program (FDP)': 'fdp-brochure.pdf',
  'Student Development Program (SDP)': 'sdp-catalog.pdf',
  'AIY Analytics Platform': 'aiy-platform.pdf',
  'Custom AI Solutions': 'custom-ai.pdf',
  'General Consultation': 'consultation.pdf',
};

// Service-specific messages
const serviceMessages = {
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

exports.handler = async (event) => {
  // Handle CORS
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
  };

  // Handle preflight
  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers, body: '' };
  }

  // Only allow POST
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({ error: 'Method not allowed' }),
    };
  }

  try {
    // Check if environment variables are loaded
    if (!process.env.SENDGRID_API_KEY) {
      console.error('ERROR: SENDGRID_API_KEY not found in environment variables');
      return {
        statusCode: 500,
        headers,
        body: JSON.stringify({
          error: 'Server configuration error',
          message: 'SENDGRID_API_KEY not configured'
        }),
      };
    }

    console.log('Environment check passed');
    console.log('Request body:', event.body);

    const { name, institution, email, phone, service, details } = JSON.parse(event.body);

    console.log('Parsed form data:', { name, institution, email, phone, service });

    // Validate required fields
    if (!name || !institution || !email || !phone || !service) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({
          error: 'Missing required fields',
          required: ['name', 'institution', 'email', 'phone', 'service']
        }),
      };
    }

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ error: 'Invalid email format' }),
      };
    }

    // Send admin notification
    console.log(`Sending admin email to: ${process.env.ADMIN_EMAIL || 'ceo@aivalytics.com'}`);

    await sgMail.send({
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
    });

    console.log('✅ Admin email sent successfully!');

    // Send user auto-response with PDF attachment
    const documentName = serviceDocuments[service];

    // Use absolute path from project root
    const projectRoot = process.cwd();
    const documentPath = path.join(projectRoot, 'netlify', 'functions', 'documents', documentName);

    console.log(`Looking for PDF at: ${documentPath}`);

    let attachment = null;
    if (fs.existsSync(documentPath)) {
      const fileContent = fs.readFileSync(documentPath);
      attachment = {
        content: fileContent.toString('base64'),
        filename: documentName,
        type: 'application/pdf',
        disposition: 'attachment',
      };
    }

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
            ${serviceMessages[service]?.replace(/\n/g, '<br>') || ''}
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

    // Add attachment if PDF exists
    if (attachment) {
      userEmail.attachments = [attachment];
      console.log(`📎 PDF attached: ${documentName}`);
    } else {
      console.log(`⚠️  PDF not found: ${documentPath}`);
    }

    console.log(`Sending user email to: ${email}`);
    await sgMail.send(userEmail);
    console.log('✅ User email sent successfully!');

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ success: true, message: 'Emails sent successfully' }),
    };

  } catch (error) {
    console.error('=== FUNCTION ERROR ===');
    console.error('Error name:', error.name);
    console.error('Error message:', error.message);
    console.error('Error stack:', error.stack);
    console.error('======================');

    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({
        error: 'Failed to process request',
        message: error.message,
        details: error.toString()
      }),
    };
  }
};
