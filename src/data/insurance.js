export const insurancePlans = [
  {
    id: 'basic',
    name: 'Basic Explorer',
    price: '$12 / trip (up to 7 days)',
    coverage: ['Emergency medical treatment up to $25,000', 'Trip cancellation up to $500', 'Lost baggage up to $300', '24/7 emergency helpline'],
  },
  {
    id: 'standard',
    name: 'Standard Traveler',
    price: '$28 / trip (up to 15 days)',
    coverage: ['Emergency medical treatment up to $75,000', 'Trip cancellation up to $1,500', 'Lost baggage up to $750', 'Emergency medical evacuation', '24/7 emergency helpline'],
  },
  {
    id: 'premium',
    name: 'Premium Adventurer',
    price: '$49 / trip (up to 30 days)',
    coverage: [
      'Emergency medical treatment up to $200,000',
      'Trip cancellation up to $3,000',
      'Lost baggage up to $1,500',
      'Emergency medical evacuation & repatriation',
      'Adventure sports cover (trekking, riding, water sports)',
      '24/7 emergency helpline with concierge support',
    ],
  },
];

export const claimSteps = [
  'Contact the 24/7 emergency helpline immediately after an incident.',
  'Collect supporting documents — medical reports, police reports, receipts, or photos.',
  'Submit your claim online within 30 days of the incident via the insurer portal.',
  'Track your claim status and respond to any requests for additional information.',
  'Receive reimbursement or direct settlement, typically within 10–15 business days.',
];

export const emergencyContacts = [
  { label: 'Wanderly 24/7 Travel Assistance', value: '+1 800 555 0199' },
  { label: 'Global Medical Emergency Line', value: '+1 800 555 0142' },
  { label: 'Local Police (India)', value: '100' },
  { label: 'Local Police (USA)', value: '911' },
];
