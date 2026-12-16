// Testimonials for Partners Activated (Scott, 16/12/2026): ELMO and Qbox from Hockey Stick Advisory engagements Scott led,
// plus Brian at Shorthand. Quotes are verbatim from what Scott supplied; the ELMO quote is an excerpt of the full review.
// Starting set; Scott plans to add more.
export type Testimonial = { name: string; role?: string; company: string; quote: string; logo: string; logoH: number; context?: string };

export const testimonials: Testimonial[] = [
  {
    name: 'Gordon Starkey', role: 'Former CRO', company: 'ELMO Software', logo: '/logos/elmo.svg', logoH: 20, context: 'Hockey Stick Advisory engagement',
    quote: 'ELMO engaged the Hockey stick team to refine and curate our partnership strategy… They worked effectively across our teams to ensure we had a market ready plan… and then provided partner marketing services to enable our team to effectively recruit new partners, and enable existing partners to sell ELMO more effectively… ELMO is confident that we can grow with and through our partners.',
  },
  {
    name: 'Guy Yunghanns', role: 'Founder and CEO', company: 'Qbox', logo: '/logos/qbox.png', logoH: 34, context: 'Hockey Stick Advisory engagement',
    quote: 'Scott and the team at Hockey Stick provided exceptional advise and support around our marketing and partnership needs. Highly recommended, Thanks so much.',
  },
  {
    name: 'Brian Mahendra Lane', role: 'Director of Partnerships', company: 'Shorthand', logo: '/logos/shorthand.png', logoH: 26,
    quote: 'Scott demonstrated that entrepreneurial mindset of getting things done with little to no resources.',
  },
];

// Published on hockeystickadvisory.com (checked 16/12/2026). Results from Hockey Stick Advisory engagements, not all led by Scott personally.
export const hsaStats = [
  { n: '2023–26', l: 'on the leadership team scaling Hockey Stick Advisory and building its partner activation framework' },
  { n: '75+', l: 'companies Hockey Stick Advisory has worked with, from startups to international enterprise' },
  { n: '60–65%', l: 'partner-led lead conversion at PencilPay, where partnerships became the #1 acquisition channel' },
  { n: '40%', l: "of Lawpath's total user acquisition targeted through partnership-generated deals" },
];
export const hsaSource = 'https://hockeystickadvisory.com/';

// Logo bar under the home hero (Scott, 16/12/2026): Hockey Stick Advisory clients where the partner framework was used.
// Logo files copied from the scottdanielcooper-site repo.
export const frameworkClients = [
  { name: 'ELMO Software', logo: '/logos/elmo.svg', h: 26 },
  { name: 'SafetyCulture', logo: '/logos/safetyculture.png', h: 26 },
  { name: 'RecordPoint', logo: '/logos/recordpoint.png', h: 34 },
  { name: 'Digital Health CRC', logo: '/logos/dhcrc.png', h: 46 },
  { name: 'LYRO Robotics', logo: '/logos/lyro.png', h: 34 },
  { name: 'SprintSuite', logo: '/logos/sprintsuite.png', h: 28 },
  { name: 'Oho', logo: '/logos/oho.png', h: 32 },
];
