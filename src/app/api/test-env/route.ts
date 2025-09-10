import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    resendApiKey: process.env.RESEND_API_KEY ? '✅ Configured' : '❌ Not configured',
    apiKeyValue: process.env.RESEND_API_KEY ? process.env.RESEND_API_KEY.substring(0, 10) + '...' : 'N/A',
    allEnvVars: Object.keys(process.env).filter(key => key.includes('RESEND') || key.includes('EMAIL'))
  });
}
