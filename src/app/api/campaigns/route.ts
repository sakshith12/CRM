import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabaseClient';

// POST /api/campaigns - Create a new campaign
export async function POST(req: NextRequest) {
  const data = await req.json();
  // TODO: Add validation here (e.g., zod)
  const { error } = await supabase.from('campaigns').insert([data]);
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
  return NextResponse.json({ success: true });
}

// GET /api/campaigns - List all campaigns (for testing/demo)
export async function GET() {
  const { data, error } = await supabase.from('campaigns').select('*').order('created_at', { ascending: false });
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
  return NextResponse.json(data);
}
