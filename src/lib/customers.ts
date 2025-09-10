import { supabase } from './supabaseClient';

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone?: string;
}

export async function getCustomers(): Promise<Customer[]> {
  const { data, error } = await supabase
    .from('customers')
    .select('id, name, email, phone');
  if (error) {
    console.error('Error fetching customers:', error.message);
    return [];
  }
  return data as Customer[];
}
