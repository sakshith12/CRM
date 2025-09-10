'use client';

import { useState } from 'react';

export default function EmailTest() {
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const testEmailJS = async () => {
    setLoading(true);
    setResult(null);

    try {
      // Import EmailJS dynamically
      const emailjs = await import('@emailjs/browser');

      console.log('🔍 Environment Variables:');
      console.log('Service ID:', process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID);
      console.log('Template ID:', process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID);
      console.log('Public Key:', process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY);

      if (!process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID) {
        setResult({ error: 'Service ID missing' });
        setLoading(false);
        return;
      }

      if (!process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID) {
        setResult({ error: 'Template ID missing' });
        setLoading(false);
        return;
      }

      if (!process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY) {
        setResult({ error: 'Public Key missing' });
        setLoading(false);
        return;
      }

      // Initialize EmailJS
      console.log('🔧 Initializing EmailJS...');
      emailjs.default.init(process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY);

      // Test parameters
      const templateParams = {
        to_email: 'sakshithb03@gmail.com',
        from_email: 'crm@test.com',
        subject: 'Test Email',
        message: 'This is a test message from your CRM.',
        to_name: 'sakshithb03',
        from_name: 'CRM Test'
      };

      console.log('📤 Sending email with params:', templateParams);

      // Send email
      const response = await emailjs.default.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
        templateParams
      );

      console.log('✅ Success:', response);
      setResult({ success: true, response });

    } catch (error: any) {
      console.error('❌ Full Error Object:', error);
      console.error('❌ Error Message:', error?.message);
      console.error('❌ Error Status:', error?.status);
      console.error('❌ Error Text:', error?.text);
      console.error('❌ Error Stack:', error?.stack);
      
      setResult({ 
        error: error?.message || error?.text || 'Unknown error',
        fullError: error,
        errorType: typeof error,
        errorKeys: Object.keys(error || {})
      });
    }

    setLoading(false);
  };

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">EmailJS Direct Test</h1>
      
      <button
        onClick={testEmailJS}
        disabled={loading}
        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50"
      >
        {loading ? 'Testing EmailJS...' : 'Test EmailJS Directly'}
      </button>

      {result && (
        <div className="mt-6 p-4 border rounded">
          <h2 className="font-semibold mb-2">Test Result:</h2>
          <pre className="text-sm bg-gray-100 p-2 rounded overflow-auto">
            {JSON.stringify(result, null, 2)}
          </pre>
        </div>
      )}

      <div className="mt-6 p-4 bg-yellow-50 border rounded">
        <h2 className="font-semibold mb-2">Instructions:</h2>
        <ol className="list-decimal list-inside space-y-1 text-sm">
          <li>Open browser console (F12)</li>
          <li>Click the test button</li>
          <li>Check console for detailed logs</li>
          <li>Verify your EmailJS template has these variables: to_email, from_email, subject, message, to_name, from_name</li>
        </ol>
      </div>
    </div>
  );
}
