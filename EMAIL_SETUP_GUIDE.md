# Email Setup Guide for Portfolio Contact Form

Your contact form is now configured to send emails to `rajugupta6423@gmail.com` when submitted! Here's how to complete the setup:

## 🚀 Quick Setup with EmailJS (Recommended)

### Step 1: Create EmailJS Account
1. Go to [https://www.emailjs.com/](https://www.emailjs.com/)
2. Click "Get Started" and create a free account
3. Verify your email address

### Step 2: Add Email Service
1. In EmailJS dashboard, go to "Email Services"
2. Click "Add New Service"
3. Choose your email provider (Gmail recommended)
4. For Gmail:
   - Service ID: Give it a name like "gmail_service"
   - Email: `rajugupta6423@gmail.com`
   - Follow the OAuth setup for Gmail
5. Save the service and note down the **Service ID**

### Step 3: Create Email Template
1. Go to "Email Templates" in EmailJS dashboard
2. Click "Create New Template"
3. Template ID: Give it a name like "contact_form"
4. Use this template content:

```
Subject: New Contact Form Submission - {{subject}}

Hello Raju,

You have received a new message from your portfolio contact form:

From: {{from_name}} ({{from_email}})
Subject: {{subject}}

Message:
{{message}}

---
You can reply directly to {{reply_to}}

Best regards,
Portfolio Contact Form
```

5. Save the template and note down the **Template ID**

### Step 4: Get Public Key
1. Go to "Account" → "General"
2. Find your **Public Key** (starts with something like "user_...")

### Step 5: Update Configuration
1. Open `src/config/emailConfig.ts`
2. Replace the placeholder values:

```typescript
export const emailConfig = {
  serviceId: 'your_actual_service_id',     // From Step 2
  templateId: 'your_actual_template_id',   // From Step 3
  publicKey: 'your_actual_public_key'      // From Step 4
};
```

## 🧪 Testing

1. Start your development server: `npm start`
2. Navigate to the contact section
3. Fill out and submit the form
4. Check your email at `rajugupta6423@gmail.com`
5. Check browser console for any errors

## 📧 What Happens When Form is Submitted

When someone fills out your contact form:
1. The form data is validated
2. An email is sent to `rajugupta6423@gmail.com` containing:
   - Sender's name and email
   - Subject line
   - Message content
   - Reply-to address (so you can respond directly)
3. The sender sees a success message
4. The form is cleared

## 🔧 Alternative Solutions

If you prefer different approaches:

### Option 2: Formspree (No signup required)
Replace the form action with Formspree endpoint:
```html
<form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
```

### Option 3: Backend API
Create a Node.js/Express backend with nodemailer to handle email sending.

## 🛡️ Security Notes

- EmailJS credentials are safe to use in frontend code
- Your actual email password is never exposed
- Rate limiting is handled by EmailJS
- Consider adding reCAPTCHA for production use

## 📱 Features Included

✅ Email sent to rajugupta6423@gmail.com  
✅ Reply-to functionality  
✅ Form validation  
✅ Loading states  
✅ Success/error feedback  
✅ Automatic form clearing  
✅ Graceful fallback if not configured  

## 🆘 Troubleshooting

**Form submits but no email received:**
- Check EmailJS configuration values
- Verify email service is connected
- Check spam folder
- Look at browser console for errors

**"Failed to send email" error:**
- Verify internet connection
- Check EmailJS service status
- Ensure template variables match

Need help? The form will still work and log submissions to console even before EmailJS is fully configured!
