'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from '@/lib/auth';
import { Logo } from '@/components/icons';

const GoogleIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M15.5 16.5c-2-1-3.1-2.2-3.8-3.5a5.4 5.4 0 0 1 .4-5.5 5.4 5.4 0 0 1 5.5-.4c1.3.3 2.5.9 3.5 1.7l-1.3 1.3c-.7-.5-1.5-.9-2.3-1.1a3.4 3.4 0 0 0-3.5.3 3.4 3.4 0 0 0-1.2 3.5c.6 1 1.5 1.8 2.5 2.5l-1.2 1.2z"/><path d="M22 12c0 6-4.5 9-9 9s-9-3-9-9 4.5-9 9-9c1.6 0 3.2.4 4.5 1.2l-1.5 1.5C15 4.2 14 4 13 4c-4.4 0-8 3.6-8 8s3.6 8 8 8 8-3.6 8-8h-3"/><path d="M15.5 16.5c-2-1-3.1-2.2-3.8-3.5a5.4 5.4 0 0 1 .4-5.5 5.4 5.4 0 0 1 5.5-.4c1.3.3 2.5.9 3.5 1.7l-1.3 1.3c-.7-.5-1.5-.9-2.3-1.1a3.4 3.4 0 0 0-3.5.3 3.4 3.4 0 0 0-1.2 3.5c.6 1 1.5 1.8 2.5 2.5l-1.2 1.2z"/></svg>
)

export default function LoginPage() {
  const { login } = useAuth();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <Card className="w-full max-w-sm shadow-2xl">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
            <Logo className="h-8 w-8" />
          </div>
          <CardTitle className="font-headline text-3xl">Welcome to XenoCRM</CardTitle>
          <CardDescription>
            The mini CRM for customer segmentation and personalized campaigns.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button onClick={login} className="w-full" size="lg">
            <GoogleIcon className="mr-2 h-5 w-5" />
            Sign in with Google
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
