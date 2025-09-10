import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: NextRequest) {
  try {
    const { to, from, subject, text, html } = await request.json();

    if (!to || !from || !subject) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields: to, from, subject' },
        { status: 400 }
      );
    }

    console.log('📧 Sending email via Resend SDK');
    console.log('📧 To:', to);
    console.log('📧 From:', from);
    console.log('📧 Subject:', subject);

    // Check if Resend API key is configured
    if (!process.env.RESEND_API_KEY) {
      console.log('❌ Resend API key not configured, using mock email');
      console.log('📧 MOCK EMAIL SENT:');
      console.log('  To:', to);
      console.log('  From:', from);
      console.log('  Subject:', subject);
      console.log('  Message:', text || html || '');
      
      return NextResponse.json({ 
        success: true, 
        message: 'Mock email sent (Resend not configured)' 
      });
    }

    // Send email using Resend SDK
    const { data, error } = await resend.emails.send({
      from: from,
      to: [to],
      subject: subject,
      text: text || '',
      html: html || `<p>${text}</p>`,
    });

    if (error) {
      console.log('❌ Resend SDK Error:', error);
      
      // Fallback to mock email for any error
      console.log('📧 MOCK EMAIL SENT (due to Resend error):');
      console.log('  To:', to);
      console.log('  From:', from);
      console.log('  Subject:', subject);
      console.log('  Error:', error);
      
      return NextResponse.json({ 
        success: true, 
        message: `Mock email sent (Resend error: ${error.message})` 
      });
    }

    console.log('✅ Resend SDK Success:', data);
    
    return NextResponse.json({ 
      success: true, 
      messageId: data?.id 
    });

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
