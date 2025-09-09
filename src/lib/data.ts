'use client';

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
  audienceRules: RuleGroup;
  message: string;
  audienceSize: number;
  sent: number;
  delivered: number;
  failed: number;
  createdAt: string;
}

const CAMPAIGNS_STORAGE_KEY = 'xeno-crm-campaigns';

const initialCampaigns: Campaign[] = [
  {
    id: '1',
    name: 'Diwali Dhamaka Offer',
    objective: 'Boost sales during the Diwali festival period.',
    audienceRules: {
      id: 'root',
      condition: 'AND',
      rules: [
        { id: '1', field: 'spend', operator: '>', value: '5000' },
        { id: '2', field: 'visits', operator: '>', value: '3' },
      ],
    },
    message: 'Hi {name}, celebrate Diwali with us! Get 20% off on your next purchase. Use code: DIWALI20',
    audienceSize: 1284,
    sent: 1284,
    delivered: 1140,
    failed: 144,
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '2',
    name: 'Win-back Inactive Users',
    objective: 'Re-engage users who have not made a purchase in the last 3 months.',
    audienceRules: {
      id: 'root',
      condition: 'AND',
      rules: [{ id: '1', field: 'inactive_days', operator: '>', value: '90' }],
    },
    message: "Hi {name}, we miss you! Here's a special 15% off coupon just for you. Come back and shop with us.",
    audienceSize: 850,
    sent: 850,
    delivered: 750,
    failed: 100,
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

export const getCampaigns = (): Campaign[] => {
  if (typeof window === 'undefined') {
    return [];
  }
  const data = localStorage.getItem(CAMPAIGNS_STORAGE_KEY);
  if (!data) {
    localStorage.setItem(CAMPAIGNS_STORAGE_KEY, JSON.stringify(initialCampaigns));
    return initialCampaigns;
  }
  return JSON.parse(data);
};

export const addCampaign = (campaign: Omit<Campaign, 'id' | 'createdAt'>) => {
  if (typeof window === 'undefined') return;
  const campaigns = getCampaigns();
  const newCampaign: Campaign = {
    ...campaign,
    id: new Date().getTime().toString(),
    createdAt: new Date().toISOString(),
  };
  const updatedCampaigns = [newCampaign, ...campaigns];
  localStorage.setItem(CAMPAIGNS_STORAGE_KEY, JSON.stringify(updatedCampaigns));
};
