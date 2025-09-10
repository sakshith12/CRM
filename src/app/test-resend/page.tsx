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
    <div className="container mx-auto p-6 space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Email Test - Resend SDK</CardTitle>
          <CardDescription>
            Test the Resend SDK integration for your CRM email functionality
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">To Email:</label>
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="recipient@example.com"
            />
          </div>
          
          <div className="space-y-2">
            <label className="text-sm font-medium">Subject:</label>
            <Input
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Email subject"
            />
          </div>
          
          <div className="space-y-2">
            <label className="text-sm font-medium">Message:</label>
            <Textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Email content"
              rows={4}
            />
          </div>
          
          <div className="flex gap-2 flex-wrap">
            <Button 
              onClick={handleSendEmail} 
              disabled={loading}
              className="flex-1"
            >
              {loading ? 'Sending...' : 'Send Email'}
            </Button>
            
            <Button 
              onClick={handleTestService} 
              disabled={loading}
              variant="outline"
            >
              Test Service
            </Button>
            
            <Button 
              onClick={handleCheckEnv} 
              variant="outline"
            >
              Check Config
            </Button>
          </div>
          
          {result && (
            <div className={`p-4 rounded-lg ${result.success ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'}`}>
              <h3 className={`font-medium ${result.success ? 'text-green-800' : 'text-red-800'}`}>
                {result.success ? '✅ Success' : '❌ Error'}
              </h3>
              <pre className={`mt-2 text-sm ${result.success ? 'text-green-700' : 'text-red-700'}`}>
                {JSON.stringify(result, null, 2)}
              </pre>
            </div>
          )}
          
          {envInfo && (
            <div className="p-4 rounded-lg bg-blue-50 border border-blue-200">
              <h3 className="font-medium text-blue-800">Environment Info</h3>
              <pre className="mt-2 text-sm text-blue-700">
                {JSON.stringify(envInfo, null, 2)}
              </pre>
            </div>
          )}
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>Resend SDK Setup Notes</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 text-sm">
            <p><strong>✅ Installed:</strong> Resend SDK package</p>
            <p><strong>🔑 API Key:</strong> Set in .env.local (RESEND_API_KEY)</p>
            <p><strong>📧 Default Sender:</strong> onboarding@resend.dev (for testing)</p>
            <p><strong>🚫 Domain Verification:</strong> Required for custom domains in production</p>
            <p><strong>📝 Fallback:</strong> Mock emails when API key not configured or errors occur</p>
            <p><strong>🧪 Testing:</strong> Free tier allows sending to verified emails only</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
