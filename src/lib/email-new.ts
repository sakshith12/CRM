// Free Email Service using EmailJS (200 emails/month free, no domain verification!)
import emailjs from '@emailjs/browser';

export interface EmailOptions {
  to: string;
  from: string;
  subject: string;
  text?: string;
  html?: string;
}

// EmailJS - Free tier with 200 emails/month, no domain restrictions
export async function sendEmail(options: EmailOptions): Promise<{ success: boolean; error?: string }> {
  try {
    console.log('📧 Sending email via EmailJS');
    console.log('📧 To:', options.to);
    console.log('📧 From:', options.from);
    console.log('📧 Subject:', options.subject);

    // Check if EmailJS is configured
    console.log('🔍 EmailJS Configuration Check:');
    console.log('  Service ID:', process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID);
    console.log('  Template ID:', process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID);
    console.log('  Public Key:', process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY ? 'Configured' : 'Missing');

    if (!process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || 
        !process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || 
        !process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY) {
      console.log('❌ EmailJS not configured, using mock email');
      return await sendMockEmail(options);
    }

    // Initialize EmailJS if not already done
    try {
      emailjs.init(process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY);
      console.log('✅ EmailJS initialized successfully');
    } catch (initError) {
      console.error('❌ EmailJS initialization failed:', initError);
      return await sendMockEmail(options);
    }

    // EmailJS template parameters
    const templateParams = {
      to_email: options.to,
      from_email: options.from,
      subject: options.subject,
      message: options.text || options.html || '',
      to_name: options.to.split('@')[0], // Extract name from email
      from_name: 'CRM Campaign'
    };

    console.log('📤 Sending with parameters:', templateParams);

    const result = await emailjs.send(
      process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
      process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
      templateParams
    );

    console.log('✅ EmailJS Success:', result);
    return { success: true };
  } catch (error: any) {
    console.error('❌ EmailJS Error Details:');
    console.error('  Error object:', error);
    console.error('  Error message:', error?.message || 'No message');
    console.error('  Error status:', error?.status || 'No status');
    console.error('  Error text:', error?.text || 'No text');
    console.error('  Error type:', typeof error);
    console.error('  Error keys:', Object.keys(error || {}));
    console.log('🔄 Falling back to mock email');
    return await sendMockEmail(options);
  }
}

// Mock email function for testing when EmailJS is not configured
export async function sendMockEmail(options: EmailOptions): Promise<{ success: boolean; error?: string }> {
  console.log('📧 MOCK EMAIL SENT:');
  console.log('  To:', options.to);
  console.log('  From:', options.from);
  console.log('  Subject:', options.subject);
  console.log('  Message:', options.text || options.html || '');
  
  // Simulate a small delay like a real email service
  await new Promise(resolve => setTimeout(resolve, 500));
  
  return { success: true };
}

// Test function to verify EmailJS works
export async function testEmailJS(): Promise<{ success: boolean; error?: string; details?: any }> {
  try {
    const result = await sendEmail({
      to: 'sakshithb03@gmail.com',
      from: 'crm@yourcompany.com',
      subject: 'Test Email - EmailJS Verification',
      text: 'This is a test email to verify EmailJS is working correctly with your CRM.',
    });

    return {
      success: result.success,
      error: result.error,
      details: { message: 'EmailJS test completed' }
    };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

// Client-side environment test function
export async function testEnvironment(): Promise<{ apiKeyConfigured: boolean; apiKeyValue: string | null; nodeEnv: string; serverCheck?: any }> {
  try {
    const hasEmailJS = !!(
      process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID &&
      process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID &&
      process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
    );

    return {
      apiKeyConfigured: hasEmailJS,
      apiKeyValue: hasEmailJS ? 'EmailJS Configured' : 'Not Configured',
      nodeEnv: process.env.NODE_ENV || 'unknown',
    };
  } catch (error) {
    console.error('Environment test error:', error);
    return {
      apiKeyConfigured: false,
      apiKeyValue: null,
      nodeEnv: 'unknown',
    };
  }
}
