# EmailJS Template Setup

## Template Variables
Your EmailJS template should include these variables:

```
Subject: {{subject}}

Dear {{to_name}},

{{message}}

Best regards,
{{from_name}}

---
This email was sent from: {{from_email}}
To: {{to_email}}
```

## Template Parameters
The following parameters are sent from the CRM:
- `to_email` - Recipient email address
- `from_email` - Sender email address  
- `subject` - Email subject
- `message` - Campaign message content
- `to_name` - Recipient name (extracted from email)
- `from_name` - Sender name (defaults to "CRM Campaign")

## Setup Steps
1. Go to emailjs.com and create account
2. Add email service (Gmail recommended)
3. Create email template with above variables
4. Get Service ID, Template ID, and Public Key
5. Update .env.local with your credentials
