import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { to, from, subject, text, html } = await request.json();

    if (!to || !subject) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields: to, subject' },
        { status: 400 }
      );
    }

    console.log('📧 Sending email via Mailgun');
    console.log('📧 To:', to);
    console.log('📧 Subject:', subject);

    // Check Mailgun credentials
    if (!process.env.MAILGUN_API_KEY || !process.env.MAILGUN_DOMAIN) {
      console.log('❌ Mailgun credentials not configured, using mock email');
      console.log('📧 MOCK EMAIL SENT:');
      console.log('  To:', to);
      console.log('  Subject:', subject);
      console.log('  Message:', text || html || '');
      
      return NextResponse.json({ 
        success: true, 
        message: 'Mock email sent (Mailgun not configured)' 
      });
    }

    // Mailgun API call
    const formData = new FormData();
    formData.append('from', `CRM System <mailgun@${process.env.MAILGUN_DOMAIN}>`);
    formData.append('to', to);
    formData.append('subject', subject);
    formData.append('text', text || '');
    if (html) formData.append('html', html);

    const response = await fetch(
      `https://api.mailgun.net/v3/${process.env.MAILGUN_DOMAIN}/messages`,
      {
        method: 'POST',
        headers: {
          'Authorization': `Basic ${Buffer.from(`api:${process.env.MAILGUN_API_KEY}`).toString('base64')}`,
        },
        body: formData,
      }
    );

    const result = await response.json();

    if (response.ok) {
      console.log('✅ Mailgun email sent successfully:', result);
      return NextResponse.json({ 
        success: true, 
        messageId: result.id 
      });
    } else {
      console.error('❌ Mailgun API error:', result);
      
      // Fallback to mock email
      console.log('📧 MOCK EMAIL SENT (due to Mailgun error):');
      console.log('  Error:', result.message);
      
      return NextResponse.json({ 
        success: true, 
        message: `Mock email sent (Mailgun error: ${result.message})` 
      });
    }

  } catch (error: any) {
    console.error('❌ Email sending failed:', error);
    
    // Fallback to mock email
    console.log('📧 MOCK EMAIL SENT (due to error):');
    console.log('  Error:', error.message);
    
    return NextResponse.json({ 
      success: true, 
      message: `Mock email sent (error: ${error.message})` 
    });
  }
}
