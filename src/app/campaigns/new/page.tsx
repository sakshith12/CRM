import { PageHeader } from '@/components/page-header';
import { CreateCampaignForm } from '@/components/campaigns/create-campaign-form';
import { Suspense } from 'react';
import { Loader2 } from 'lucide-react';

export default function NewCampaignPage() {
  return (
    <>
      <PageHeader
        title="Create New Campaign"
        description="Define your audience and craft the perfect message to engage them."
      />
      <Suspense fallback={<div className="flex justify-center p-8"><Loader2 className="h-8 w-8 animate-spin" /></div>}>
        <CreateCampaignForm />
      </Suspense>
    </>
  );
}
