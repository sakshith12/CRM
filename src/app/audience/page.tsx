"use client";
// This page uses useEffect and useState, so must be a client component
import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { getCustomers, type Customer } from '@/lib/customers';

export default function AudiencePage() {
  const [customers, setCustomers] = useState<Customer[]>([]);

  useEffect(() => {
    getCustomers().then(setCustomers);
  }, []);

  return (
    <Card className="mt-8 max-w-xl mx-auto">
      <CardHeader>
        <CardTitle>Audience (All Users)</CardTitle>
        <CardDescription>List of all users from the customers table.</CardDescription>
      </CardHeader>
      <CardContent>
        {customers.length > 0 ? (
          <ul className="list-disc pl-6">
            {customers.map((customer) => (
              <li key={customer.id}>
                {customer.name} <span className="text-muted-foreground">({customer.email})</span>
              </li>
            ))}
          </ul>
        ) : (
          <div className="text-muted-foreground">No users found.</div>
        )}
      </CardContent>
    </Card>
  );
}
