import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabaseClient';

// POST /api/communication-log - Log a communication event
export async function POST(req: NextRequest) {
  const data = await req.json();
  // TODO: Add validation here (e.g., zod)
  const { error } = await supabase.from('communication_log').insert([data]);
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
  return NextResponse.json({ success: true });
}

// GET /api/communication-log - List all logs (for testing/demo)
export async function GET() {
  const { data, error } = await supabase.from('communication_log').select('*');
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
  return NextResponse.json(data);
}
