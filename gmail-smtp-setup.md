# Gmail SMTP Setup for CRM

## Why Gmail SMTP?
- ✅ **Completely Free** - No monthly limits for personal use
- ✅ **Very Reliable** - Gmail's infrastructure
- ✅ **No Domain Verification** - Send to any email address
- ✅ **Easy Setup** - Just need App Password
- ✅ **No Complex Templates** - Direct HTML/text sending

## Setup Steps

### 1. Enable 2-Factor Authentication
- Go to [Google Account Security](https://myaccount.google.com/security)
- Enable 2-Step Verification if not already enabled

### 2. Generate App Password
- Go to [App Passwords](https://myaccount.google.com/apppasswords)
- Select "Mail" as the app
- Generate password (16 characters, no spaces)

### 3. Update Environment Variables
Add to your `.env.local` file:
```
GMAIL_USER=sakshithb03@gmail.com
GMAIL_APP_PASSWORD=your_16_character_app_password
```

### 4. Test
- Restart your development server
- Visit http://localhost:9002/test
- Click "Test Gmail SMTP"

## How It Works
1. Uses Nodemailer with Gmail SMTP
2. Authenticates with your Gmail + App Password
3. Sends emails from your Gmail account
4. No templates needed - direct HTML/text
5. Gracefully falls back to mock emails if not configured

## Security
- App Passwords are safer than your main password
- Only works with 2FA enabled
- Can be revoked anytime from Google Account
