// All editable website content lives here.

export const site = {
  name: 'Dr T.G. Rikhotso Counselling',
  fullName: 'Dr. Tsakani Glory Rikhotso',
  shortName: 'Dr. Rikhotso',
  credentials: 'Registered Counsellor, PhD · HPCSA',
  practiceNumber: '1269623',
  description:
    'Dr. Tsakani Glory Rikhotso is an HPCSA registered counsellor (PhD) in Hoedspruit, Limpopo, offering individual, relationship, trauma and premarital counselling in person and online.',
  phone: '087 250 0409',
  phoneHref: 'tel:+27872500409',
  email: 'tgngobeni@gmail.com',
  address: {
    street: 'Eland Street',
    town: 'Hoedspruit',
    postalCode: '1380',
    province: 'Limpopo',
    country: 'ZA',
  },
};

export const nav = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Focus', href: '#focus' },
  { label: 'Practice', href: '#practice' },
  { label: 'FAQ', href: '#faq' },
];

export const credentials = [
  { title: 'HPCSA registered', detail: `Practice no. ${site.practiceNumber}` },
  { title: 'PhD qualified', detail: 'Doctoral-level training' },
  { title: 'In person & online', detail: 'Hoedspruit or from home' },
  { title: 'By appointment only', detail: 'No walk-ins, please' },
];

export const services = [
  {
    title: 'Individual counselling',
    description:
      'A private, supportive space to understand what you are carrying and find a way forward.',
  },
  {
    title: 'Relationship support',
    description:
      'Guidance for couples, families and individuals navigating conflict or change together.',
  },
  {
    title: 'Trauma counselling',
    description:
      'Gentle, practical support that honours your story and helps you feel grounded again.',
  },
  {
    title: 'Premarital counselling',
    description:
      'Preparing for marriage together: communication, expectations and a strong foundation for the years ahead.',
  },
];

export const focusAreas = [
  'Relationships',
  'Grief & loss',
  'Career guidance',
  'Family conflict',
  'Mental health workshops & seminars',
  'Women’s wellbeing',
  'Life transitions',
  'Parenting support',
  'Premarital counselling',
  'Trauma counselling',
];

export const practiceDetails = [
  { label: 'Location', value: `${site.address.street}, ${site.address.town} ${site.address.postalCode}` },
  { label: 'Sessions', value: 'In person and online' },
  { label: 'Appointments', value: 'By appointment only, no walk-ins' },
  { label: 'Practice no.', value: site.practiceNumber },
  { label: 'First step', value: 'Free 15-minute consultation' },
];

export const faqs = [
  {
    q: 'Do you offer online sessions?',
    a: 'Yes. Sessions are available online or in person from the practice in Hoedspruit, depending on what feels most supportive for you.',
  },
  {
    q: 'What happens in the first session?',
    a: 'The first session is a chance to get to know each other. We talk about what brings you here, what you hope might change, and how we can work together at a pace that feels comfortable. There is no pressure to share more than you are ready to.',
  },
  {
    q: 'How do I make an appointment?',
    a: 'Simply call or email to book your free 15-minute consultation. From there we can find a time that suits you, either in person or online. Please note that the practice works by appointment only, so walk-ins cannot be accommodated.',
  },
  {
    q: 'Is what I share kept confidential?',
    a: 'Yes. What you share in sessions is kept confidential, in line with HPCSA ethical guidelines. The few legal exceptions will be explained clearly in your first session.',
  },
];
