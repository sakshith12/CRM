'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { RuleBuilder } from './rule-builder';
import { addCampaign, logCommunication } from '@/lib/data';
import { getCustomers } from '@/lib/customers';
import { supabase } from '@/lib/supabaseClient';
import { sendEmail } from '@/lib/email';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import { Sparkles, Loader2, Send } from 'lucide-react';
import { useState, useTransition } from 'react';
import { getAiMessageSuggestions } from '@/app/campaigns/new/actions';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';

const ruleSchema = z.object({
  id: z.string(),
  field: z.enum(['spend', 'visits', 'inactive_days']),
  operator: z.enum(['>', '<', '=']),
  value: z.string().min(1, 'Value is required'),
});

export const campaignSchema = z.object({
  name: z.string().min(3, { message: 'Campaign name must be at least 3 characters.' }),
  objective: z.string().min(10, { message: 'Objective must be at least 10 characters.' }),
  audience_rules: z.object({
    id: z.string(),
    condition: z.enum(['AND', 'OR']),
    rules: z.array(ruleSchema),
  }),
  message: z.string().min(10, { message: 'Message must be at least 10 characters.' }),
});

export function CreateCampaignForm() {
  const router = useRouter();
  const { toast } = useToast();
  const [isAiPending, startAiTransition] = useTransition();
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [isSuggestionModalOpen, setSuggestionModalOpen] = useState(false);

  const form = useForm<z.infer<typeof campaignSchema>>({
    resolver: zodResolver(campaignSchema),
    defaultValues: {
      name: '',
      objective: '',
      audience_rules: {
        id: 'root',
        condition: 'AND',
        rules: [{ id: '1', field: 'spend', operator: '>', value: '10000' }],
      },
      message: '',
    },
  });

  async function onSubmit(values: z.infer<typeof campaignSchema>) {
    // Fetch all customers
    const customers = await getCustomers();
    let sent = 0;
    let delivered = 0;
    let failed = 0;

    // Add campaign to DB first to get its id
    const campaignData = { ...values, audience_size: customers.length, sent: 0, delivered: 0, failed: 0 };
    const { data: campaignInsert, error } = await supabase
      .from('campaigns')
      .insert([{ ...campaignData, created_at: new Date().toISOString() }])
      .select('id')
      .single();
    if (error || !campaignInsert) {
      toast({
        variant: 'destructive',
        title: 'Error creating campaign',
        description: error?.message || 'Unknown error',
      });
      return;
    }
    const campaign_id = campaignInsert.id;

    // Now send and log communications
    for (const customer of customers) {
      sent++;

      // Send email using Resend SDK
      const emailResult = await sendEmail({
        to: customer.email,
        from: 'onboarding@resend.dev', // Resend's verified sender for testing
        subject: `Campaign: ${values.name}`,
        text: values.message,
        html: `<p>${values.message}</p>`
      });

      const isDelivered = emailResult.success;
      if (isDelivered) {
        delivered++;
      } else {
        failed++;
        console.error(`Email failed for ${customer.email}:`, emailResult.error);
      }
      
      await logCommunication({
        campaign_id,
        customer_id: customer.id,
        message: values.message,
        status: isDelivered ? 'delivered' : 'failed',
        sent_at: new Date().toISOString(),
        delivery_receipt_at: isDelivered ? new Date().toISOString() : undefined,
      });
    }

    // Update campaign with final sent/delivered/failed counts
    await supabase
      .from('campaigns')
      .update({ sent, delivered, failed })
      .eq('id', campaign_id);

    toast({
      title: 'Campaign Launched! 🚀',
      description: `Your campaign "${values.name}" is now live.`,
    });

    router.push('/campaigns');
  }

  const handleGetSuggestions = () => {
    const objective = form.getValues('objective');
    if (!objective || objective.length < 10) {
      form.setError('objective', {
        type: 'manual',
        message: 'Please provide a clear objective before getting suggestions.',
      });
      return;
    }

    startAiTransition(async () => {
      const result = await getAiMessageSuggestions({ campaignObjective: objective });
      if (result.error) {
        toast({
          variant: 'destructive',
          title: 'Oh no! Something went wrong.',
          description: result.error,
        });
      } else if (result.suggestions) {
        setSuggestions(result.suggestions);
        setSuggestionModalOpen(true);
      }
    });
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="space-y-8 lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Campaign Details</CardTitle>
                <CardDescription>Give your campaign a name and a clear objective.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Campaign Name</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Summer Sale Kickoff" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="objective"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Campaign Objective</FormLabel>
                      <FormControl>
                        <Textarea placeholder="e.g., To promote the new summer collection and drive sales." {...field} />
                      </FormControl>
                      <FormDescription>This will be used for AI message suggestions.</FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Audience Segmentation</CardTitle>
                <CardDescription>Define the target audience for this campaign using rules.</CardDescription>
              </CardHeader>
              <CardContent>
                <FormField
                  control={form.control}
                  name="audience_rules"
                  render={() => (
                    <FormItem>
                      <FormControl>
                        <RuleBuilder control={form.control} errors={form.formState.errors} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <Button variant="link" className="mt-4 px-0">Preview audience size (3,450 users)</Button>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-8 lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Message</CardTitle>
                <CardDescription>Craft the message for your audience.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Personalized Message</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Hi {name}, here's 10% off on your next order!" className="min-h-[150px]" {...field} />
                      </FormControl>
                      <FormDescription>Use {'{name}'} for personalization.</FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="button" onClick={handleGetSuggestions} disabled={isAiPending} className="w-full">
                  {isAiPending ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <Sparkles className="mr-2 h-4 w-4" />
                  )}
                  Get AI Suggestions
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="flex justify-end">
          <Button type="submit" size="lg">
            <Send className="mr-2 h-4 w-4"/>
            Save and Launch Campaign
          </Button>
        </div>
      </form>
      <Dialog open={isSuggestionModalOpen} onOpenChange={setSuggestionModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>AI Message Suggestions</DialogTitle>
            <DialogDescription>
              Based on your objective, here are a few suggestions. Click one to use it.
            </DialogDescription>
          </DialogHeader>
          <div className="mt-4 space-y-4">
            {suggestions.map((s, i) => (
              <Card 
                key={i} 
                className="cursor-pointer transition-all hover:border-primary hover:shadow-lg"
                onClick={() => {
                  form.setValue('message', s);
                  setSuggestionModalOpen(false);
                }}
              >
                <CardContent className="p-4">
                  <p>{s}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </Form>
  );
}
