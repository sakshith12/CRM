'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { format } from 'date-fns';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import type { Campaign } from '@/lib/data';
import { getCampaigns } from '@/lib/data';
// import { getCustomers, type Customer } from '@/lib/customers';
import { PlusCircle } from 'lucide-react';
import { PageHeader } from '@/components/page-header';

export default function CampaignsPage() {
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);


  useEffect(() => {
    async function fetchCampaigns() {
      const data = await getCampaigns();
      setCampaigns(data);
    }
    fetchCampaigns();
  }, []);

  return (
    <>
      <PageHeader
        title="Campaigns"
        description="View and manage all your marketing campaigns."
      >
        <Button asChild>
          <Link href="/campaigns/new">
            <PlusCircle className="mr-2 h-4 w-4" />
            Create Campaign
          </Link>
        </Button>
      </PageHeader>
      <Card>
        <CardHeader>
          <CardTitle>Campaign History</CardTitle>
          <CardDescription>
            A list of all your past campaigns, with the most recent at the top.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Campaign</TableHead>
                <TableHead className="text-right">Audience Size</TableHead>
                <TableHead className="text-right">Sent</TableHead>
                <TableHead className="text-right">Delivered</TableHead>
                <TableHead className="text-right">Failed</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Created</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {campaigns.length > 0 ? (
                campaigns.map((campaign) => {
                  const deliveryRate = campaign.sent > 0 ? (campaign.delivered / campaign.sent) * 100 : 0;
                  const status = deliveryRate > 85 ? 'Completed' : 'Issues';
                  const statusVariant = deliveryRate > 85 ? 'default' : 'destructive';

                  return (
                    <TableRow key={campaign.id}>
                      <TableCell className="font-medium">{campaign.name}</TableCell>
                      <TableCell className="text-right">{campaign.audience_size.toLocaleString()}</TableCell>
                      <TableCell className="text-right">{campaign.sent.toLocaleString()}</TableCell>
                      <TableCell className="text-right">{campaign.delivered.toLocaleString()}</TableCell>
                      <TableCell className="text-right text-destructive">{campaign.failed.toLocaleString()}</TableCell>
                      <TableCell>
                        <Badge variant={statusVariant === 'default' ? 'secondary' : 'destructive'}>{status}</Badge>
                      </TableCell>
                      <TableCell>
                        {format(new Date(campaign.created_at), 'PP')}
                      </TableCell>
                    </TableRow>
                  );
                })
              ) : (
                <TableRow>
                  <TableCell colSpan={7} className="h-24 text-center">
                    No campaigns found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>


    </>
  );
}
