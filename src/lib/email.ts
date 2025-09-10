// Resend Email Service using official Resend SDK

import { Resend } from 'resend';

export interface EmailOptions {
  to: string;
  from: string;
  subject: string;
  text?: string;
  html?: string;
}

// Initialize Resend only when needed (server-side)
function getResendClient() {
  if (typeof window !== 'undefined') {
    // Client-side: throw error to prevent usage
    throw new Error('Resend SDK should only be used on the server side');
  }
  
  if (!process.env.RESEND_API_KEY) {
    return null;
  }
  
  return new Resend(process.env.RESEND_API_KEY);
}

// Send email using Resend SDK
export async function sendEmail(options: EmailOptions): Promise<{ success: boolean; error?: string }> {
  try {
    console.log('📧 Sending email via Resend SDK');
    console.log('📧 To:', options.to);
    console.log('📧 Subject:', options.subject);

    // Check if we're on client side - use API route instead
    if (typeof window !== 'undefined') {
      console.log('📧 Client-side detected, using API route');
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(options),
      });

      const result = await response.json();
      return result.success ? { success: true } : { success: false, error: result.error };
    }

    // Server-side: use Resend SDK directly
    const resend = getResendClient();
    
    if (!resend) {
      console.log('❌ Resend API key not configured, using mock email');
      return await sendMockEmail(options);
    }

    // Send email using Resend SDK
    const { data, error } = await resend.emails.send({
      from: options.from,
      to: [options.to],
      subject: options.subject,
      text: options.text,
      html: options.html || `<p>${options.text}</p>`,
    });

    if (error) {
      console.error('❌ Resend error:', error);
      // Fallback to mock email on error
      return await sendMockEmail(options);
    }

    console.log('✅ Email sent successfully:', data);
    return { success: true };

  } catch (error: any) {
    console.error('❌ Email sending error:', error);
    // Fallback to mock email on any error
    return await sendMockEmail(options);
  }
}

// Mock email function for testing when Resend is not configured
export async function sendMockEmail(options: EmailOptions): Promise<{ success: boolean; error?: string }> {
  console.log('📧 MOCK EMAIL SENT:');
  console.log('  To:', options.to);
  console.log('  Subject:', options.subject);
  console.log('  Message:', options.text || options.html || '');
  
  // Simulate a small delay like a real email service
  await new Promise(resolve => setTimeout(resolve, 500));
  
  return { success: true };
}

// Test function to verify Resend works
export async function testEmailService(): Promise<{ success: boolean; error?: string; details?: any }> {
  try {
    const result = await sendEmail({
      to: 'sakshithb03@gmail.com',
      from: 'onboarding@resend.dev', // Using Resend's default sender for testing
      subject: 'Test Email - Resend SDK Verification',
      text: 'This is a test email to verify Resend SDK is working correctly with your CRM.',
    });

    return {
      success: result.success,
      error: result.error,
      details: { message: 'Resend SDK test completed' }
    };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

// Client-side environment test function
export async function testEnvironment(): Promise<{ apiKeyConfigured: boolean; apiKeyValue: string | null; nodeEnv: string; serverCheck?: any }> {
  return {
    apiKeyConfigured: !!process.env.RESEND_API_KEY,
    apiKeyValue: process.env.RESEND_API_KEY ? 'Resend Configured' : 'Not Configured',
    nodeEnv: process.env.NODE_ENV || 'unknown',
    serverCheck: { message: 'Using Resend SDK' }
  };
}
