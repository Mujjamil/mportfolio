# Backend - Email Automation Service (Reference Code)

> ⚠️ **IMPORTANT**: This folder contains **reference/documentation code only**.  
> The **actual working code** is in `/netlify/functions/contact.js`  
> This organized structure is for easy analysis and understanding.

---

## 📁 Folder Structure (Reference)

```
backend/src/
├── config/          # Configuration examples
│   └── sendgrid.js  # SendGrid setup
├── services/        # Business logic examples
│   └── emailService.js
├── controllers/     # Request handler examples
│   └── contactController.js
└── utils/           # Helper function examples
    └── validators.js
```

## 🎯 Purpose

This backend folder provides:
1. **Organized code structure** - Easy to understand
2. **Modular examples** - Shows separation of concerns
3. **Documentation** - Clear code comments
4. **Reference** - For future development

## 🚀 Actual Deployment

The **working code** is deployed from:
```
/netlify/functions/contact.js  ← ACTUAL WORKING FILE
/netlify/functions/documents/  ← PDF FILES LOCATION
```

## 📧 Email Flow

1. User submits form → Frontend calls Netlify Function
2. `/netlify/functions/contact.js` handles request
3. Validates data and sends emails via SendGrid
4. Attaches PDFs from `/netlify/functions/documents/`

## 🔑 Environment Variables

Located in **Netlify Dashboard** (not in this folder):
- `SENDGRID_API_KEY` - Your SendGrid API key
- `ADMIN_EMAIL` - ceo@aivalytics.com

The `.env` file in this folder is **for reference only**.

## 📝 How to Use This Reference

- **Study the structure** - See how code is organized
- **Understand the flow** - Follow from controller → service
- **Learn patterns** - Separation of concerns, validation, etc.
- **Reference for changes** - When modifying `/netlify/functions/contact.js`
