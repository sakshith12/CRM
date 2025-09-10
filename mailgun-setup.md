# Mailgun Setup for CRM

## Why Mailgun?
- ✅ **5000 Free Emails/Month** - More than most alternatives
- ✅ **Professional Grade** - Used by many companies
- ✅ **No Domain Verification Required** - Use sandbox domain
- ✅ **Simple API** - RESTful HTTP API
- ✅ **No Complex Setup** - Just API key and domain
- ✅ **Reliable Delivery** - High deliverability rates

## Setup Steps

### 1. Create Account
- Go to [mailgun.com](https://www.mailgun.com)
- Click "Sign Up" 
- Create free account (no credit card required)
- Verify your email address

### 2. Get API Credentials
- Login to Mailgun dashboard
- Go to **Settings** → **API Keys**
- Copy your **Private API Key** (starts with `key-`)
- Go to **Sending** → **Domains**
- Copy your **Sandbox Domain** (ends with `.mailgun.org`)

### 3. Update Environment Variables
Add to your `.env.local` file:
```
MAILGUN_API_KEY=key-xxxxxxxxxxxxxxxxxxxxxxxx
MAILGUN_DOMAIN=sandboxxxxxxxxxxxxxxxxx.mailgun.org
```

### 4. Test
- Restart your development server
- Visit http://localhost:9002/test
- Click "Test Mailgun"

## Sandbox Domain
- Free account includes a sandbox domain
- Can send to any email address immediately
- Perfect for testing and small projects
- No need to verify your own domain initially

## Features
- 5000 emails/month free
- Simple REST API
- Detailed delivery analytics
- Bounce and complaint handling
- Email validation
- Template support

## Upgrade Options
- Add your own domain for branded emails
- Increase monthly limit with paid plans
- Advanced features like A/B testing

## How It Works
1. Uses Mailgun's HTTP API
2. Authenticates with API key
3. Sends emails from sandbox domain
4. No SMTP configuration needed
5. Gracefully falls back to mock emails if not configured
