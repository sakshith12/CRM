// Free Email Service using Gmail SMTP (reliable and free!)

export interface EmailOptions {
  to: string;
  from: string;
  subject: string;
  text?: string;
  html?: string;
}

// Gmail SMTP - Free and reliable
export async function sendEmail(options: EmailOptions): Promise<{ success: boolean; error?: string }> {
  try {
    console.log('📧 Sending email via Gmail SMTP API');
    console.log('📧 To:', options.to);
    console.log('📧 Subject:', options.subject);

    // Call our Gmail API endpoint
    const response = await fetch('/api/send-gmail', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        to: options.to,
        subject: options.subject,
        text: options.text,
        html: options.html,
      }),
    });

    const result = await response.json();
    
    if (response.ok) {
      console.log('✅ Email sent successfully:', result);
      return { success: true };
    } else {
      console.error('❌ Email API error:', result);
      return { success: false, error: result.error || 'Email sending failed' };
    }
  } catch (error: any) {
    console.error('❌ Email sending error:', error);
    return { success: false, error: error.message };
  }
}

// Mock email function for testing when Gmail is not configured
export async function sendMockEmail(options: EmailOptions): Promise<{ success: boolean; error?: string }> {
  console.log('📧 MOCK EMAIL SENT:');
  console.log('  To:', options.to);
  console.log('  Subject:', options.subject);
  console.log('  Message:', options.text || options.html || '');
  
  // Simulate a small delay like a real email service
  await new Promise(resolve => setTimeout(resolve, 500));
  
  return { success: true };
}

// Test function to verify Gmail SMTP works
export async function testEmailJS(): Promise<{ success: boolean; error?: string; details?: any }> {
  try {
    const result = await sendEmail({
      to: 'sakshithb03@gmail.com',
      from: 'crm@yourcompany.com',
      subject: 'Test Email - Gmail SMTP Verification',
      text: 'This is a test email to verify Gmail SMTP is working correctly with your CRM.',
    });

    return {
      success: result.success,
      error: result.error,
      details: { message: 'Gmail SMTP test completed' }
    };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

// Client-side environment test function
export async function testEnvironment(): Promise<{ apiKeyConfigured: boolean; apiKeyValue: string | null; nodeEnv: string; serverCheck?: any }> {
  try {
    // Call our test API to check Gmail configuration
    const response = await fetch('/api/send-gmail', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        to: 'test@example.com',
        subject: 'Test Configuration Check',
        text: 'Configuration test'
      })
    });

    const result = await response.json();
    
    return {
      apiKeyConfigured: result.success,
      apiKeyValue: result.success ? 'Gmail SMTP Configured' : 'Not Configured',
      nodeEnv: process.env.NODE_ENV || 'unknown',
      serverCheck: result,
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
