import { supabase } from './supabaseClient';

export interface Rule {
  id: string;
  field: 'spend' | 'visits' | 'inactive_days';
  operator: '>' | '<' | '=';
  value: string;
}

export interface RuleGroup {
  id: string;
  condition: 'AND' | 'OR';
  rules: (Rule | RuleGroup)[];
}

export interface Campaign {
  id: string;
  name: string;
  objective: string;
  audience_rules: RuleGroup;
  message: string;
  audience_size: number;
  sent: number;
  delivered: number;
  failed: number;
  created_at: string;
}

// Fetch campaigns from Supabase
export async function getCampaigns(): Promise<Campaign[]> {
  const { data, error } = await supabase
    .from('campaigns')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) {
    console.error('Error fetching campaigns:', error.message);
    return [];
  }
  return data as Campaign[];
}

// Add a new campaign to Supabase
export async function addCampaign(campaign: Omit<Campaign, 'id' | 'created_at'>) {
  const { error } = await supabase.from('campaigns').insert([
    {
      ...campaign,
      created_at: new Date().toISOString(),
    },
  ]);
  if (error) {
    throw new Error(error.message);
  }
}

// Upsert Google user into customers table
export async function upsertGoogleUser(user: { id?: string; name?: string | null; email?: string | null; image?: string | null }) {
  if (!user.email) return;
  const { error } = await supabase.from('customers').upsert([
    {
      email: user.email,
      name: user.name,
      phone: null,
      // Add more fields as needed
    },
  ], { onConflict: 'email' });
  if (error) {
    console.error('Error upserting user:', error.message);
  }
}

// Log a communication event
export async function logCommunication(entry: {
  campaign_id: string;
  customer_id: string;
  message: string;
  status: string;
  sent_at?: string;
  delivery_receipt_at?: string;
}) {
  const { error } = await supabase.from('communication_log').insert([entry]);
  if (error) {
    console.error('Error logging communication:', error.message);
  }
}
