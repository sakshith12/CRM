'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { sendEmail, testEmailService, testEnvironment } from '@/lib/email';

export default function TestEmailPage() {
  const [email, setEmail] = useState('sakshithb03@gmail.com');
  const [subject, setSubject] = useState('Test Email from CRM');
  const [message, setMessage] = useState('This is a test email from your CRM system using Resend SDK.');
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [envInfo, setEnvInfo] = useState<any>(null);

  useEffect(() => {
    handleCheckEnv();
  }, []);

  const handleSendEmail = async () => {
    setLoading(true);
    setResult(null);
    
    try {
      const response = await sendEmail({
        to: email,
        from: 'onboarding@resend.dev', // Resend's default sender
        subject,
        text: message,
      });
      
      setResult(response);
    } catch (error: any) {
      setResult({ success: false, error: error.message });
    } finally {
      setLoading(false);
    }
  };

  const handleTestService = async () => {
    setLoading(true);
    setResult(null);
    
    try {
      const response = await testEmailService();
      setResult(response);
    } catch (error: any) {
      setResult({ success: false, error: error.message });
    } finally {
      setLoading(false);
    }
  };

  const handleCheckEnv = async () => {
    try {
      const info = await testEnvironment();
      setEnvInfo(info);
    } catch (error: any) {
      setEnvInfo({ error: error.message });
    }
  };

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Environment & API Test</h1>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="p-6 border rounded-lg">
          <h2 className="text-xl font-semibold mb-4">Environment Variables</h2>
          {envLoading ? (
            <p>Loading environment status...</p>
          ) : envStatus?.error ? (
            <p className="text-red-500">Error: {envStatus.error}</p>
          ) : (
            <div className="space-y-2">
              <p><strong>API Key Configured:</strong> {envStatus?.apiKeyConfigured ? '✅' : '❌'}</p>
              <p><strong>API Key Value:</strong> {envStatus?.apiKeyValue || 'N/A'}</p>
              <p><strong>Node Environment:</strong> {envStatus?.nodeEnv}</p>
              {envStatus?.serverCheck && (
                <details className="mt-4">
                  <summary className="cursor-pointer text-sm">Server Details</summary>
                  <pre className="mt-2 text-xs bg-gray-100 p-2 rounded overflow-auto">
                    {JSON.stringify(envStatus.serverCheck, null, 2)}
                  </pre>
                </details>
              )}
            </div>
          )}
        </div>

        <div className="p-6 border rounded-lg">
          <h2 className="text-xl font-semibold mb-4">API Test</h2>
          <button
            onClick={handleTestAPI}
            disabled={loading}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50"
          >
            {loading ? 'Testing...' : 'Test Mailgun'}
          </button>

          {apiTest && (
            <div className="mt-4 p-4 bg-gray-50 rounded">
              <p><strong>Success:</strong> {apiTest.success ? '✅' : '❌'}</p>
              {apiTest.error && <p><strong>Error:</strong> {apiTest.error}</p>}
              {apiTest.details && (
                <details className="mt-2">
                  <summary className="cursor-pointer">API Response Details</summary>
                  <pre className="mt-2 text-sm bg-gray-100 p-2 rounded overflow-auto">
                    {JSON.stringify(apiTest.details, null, 2)}
                  </pre>
                </details>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="mt-8 p-6 border rounded-lg">
        <h2 className="text-xl font-semibold mb-4">Instructions</h2>
        <ol className="list-decimal list-inside space-y-2">
          <li>Check if Mailgun is configured above</li>
          <li>Click "Test Mailgun" to send a test email</li>
          <li>If not configured, follow the setup instructions below</li>
          <li>Visit <a href="/campaigns/new" className="text-blue-500 underline">campaign creation</a> to test emails</li>
          <li>Check browser console for detailed logs</li>
          <li><strong>Note:</strong> Mailgun can send to any email address</li>
        </ol>
      </div>

      <div className="mt-8 p-6 border rounded-lg bg-green-50">
        <h2 className="text-xl font-semibold mb-4 text-green-800">🚀 Mailgun Setup (3 minutes)</h2>
        <p className="mb-4 text-green-700">
          Mailgun is a professional email service with 5000 free emails/month:
        </p>
        <ol className="list-decimal list-inside space-y-2 text-green-700">
          <li>Go to <a href="https://www.mailgun.com" className="underline" target="_blank">mailgun.com</a></li>
          <li>Create a free account (no credit card required)</li>
          <li>Verify your email address</li>
          <li>Go to Dashboard → API Keys</li>
          <li>Copy your Private API Key</li>
          <li>Use the sandbox domain (or add your own domain)</li>
          <li>Update .env.local with your credentials</li>
        </ol>
        <div className="mt-4 p-3 bg-white border rounded">
          <p className="text-sm text-gray-600">Add to .env.local:</p>
          <code className="text-sm">
            MAILGUN_API_KEY=key-xxxxxxxxxxxxxxxxxxxxxxxx<br/>
            MAILGUN_DOMAIN=sandboxxxxxxxxxxxxxxxxx.mailgun.org
          </code>
        </div>
      </div>
    </div>
  );
}
