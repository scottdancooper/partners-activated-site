// Site-wide settings for Partners Activated.
// Main domain: partnersactivated.com (Scott, 16/12/2026). Change `url` here and `site` in astro.config.mjs together.
export const site = {
  name: 'Partners Activated',
  url: 'https://www.partnersactivated.com',
  tagline: 'Partner marketing and activation',
  // Scott's updated Calendly (16/12/2026): one public event, "Introductory Call", 30 minutes on Google Meet. Used for the partner review.
  calendly: 'https://calendly.com/scott-daniel-cooper/introductory-call',
  linkedin: 'https://www.linkedin.com/in/scottdanielcooper/',
  sdc: 'https://www.scottdanielcooper.io',
  location: 'Melbourne, Australia',
  cta: 'Book a partner activation review',
};

export const nav = [
  { href: '/how-we-work', label: 'How we work' },
  { href: '/ai-toolkit', label: 'Partner Marketing AI Toolkit' },
  { href: '/insights', label: 'Insights' },
  { href: '/about', label: 'About' },
];

// The partner problems founders bring to us, shown first on the home page (lead with the pain, Scott 16/12/2026).
export const pains = [
  { pain: "We've signed partners, but hardly any of them are bringing in revenue.", fix: 'A clear way to prioritise your partners, so your time and budget go to the ones most likely to move the needle for you.' },
  { pain: "Our partners can't explain what we do, or why their customers should care.", fix: 'A joint offer and story that shows how you fit their business, written for their sales team.' },
  { pain: 'Nobody really owns partner marketing.', fix: 'A partner marketing foundation with clear owners, a 90-day plan and a rhythm your team can keep running.' },
  { pain: "Every partner wants collateral, and we're building it one at a time.", fix: 'The Partner Marketing AI Toolkit, so partners can spin up their own campaigns in minutes, in their own name.' },
  { pain: 'Partners went quiet a few months after launch.', fix: 'An activation plan that keeps them engaged, with joint plans for focus partners and regular campaigns for everyone else.' },
  { pain: "We can't see which partners are actually doing anything.", fix: "A simple view of partner activity: who's active, what they're running and which customers they're reaching, so you know where to put more effort." },
];

// The story of how we work, shown as a connection diagram.
export const journey = [
  { n: '01', title: 'Understand the fit', text: 'Help each partner understand what you do and where it fits in their business and their customers.' },
  { n: '02', title: 'Position the joint offer', text: 'Shape a joint offer and story that partners are proud to take to their customers.' },
  { n: '03', title: 'Give them the tools', text: 'Partner marketing assets, plus the Partner Marketing AI Toolkit, which partners log into to spin up their own campaigns in minutes.' },
  { n: '04', title: 'Activate the network', text: 'Get partners out there in front of their network faster, and keep the momentum going.' },
];

// The service menu. No pricing on the site for now (Scott, 12/12/2026).
// Sprint is 2 months (Scott, 17/12/2026). TODO (Scott): confirm what's included.
export const services = [
  {
    id: 'review',
    step: 'Start here',
    name: 'Partner strategy review',
    problem: "Partners aren't delivering what you hoped, and it's hard to tell whether it's the strategy, the partners or the marketing behind it.",
    summary: "A 30-minute call where we go through your partner strategy together, look at which partners are worth backing and talk through what we'd fix first.",
    length: '30 minutes, no cost',
    href: '/contact',
  },
  {
    id: 'sprint',
    step: 'Build the foundation',
    name: 'Partner marketing foundation sprint',
    problem: "You've got partners signed, but there's no real partner marketing behind them yet.",
    summary: 'Two months building the foundations your partners need to sell you, from a review of your partner strategy and the joint offer through to partner marketing assets and the Partner Marketing AI Toolkit, live with your partners.',
    length: '2 months',
    href: '/how-we-work#sprint',
  },
  {
    id: 'activation',
    step: 'Keep it moving',
    name: 'Partner activation',
    problem: "You know what needs to happen, but nobody on the team has the time to run partner marketing every week.",
    summary: 'A six-month program to get your partner program stood up, activated and firing. We run partner marketing alongside your team, with joint plans and co-marketing for your focus partners and ready-to-run campaigns for the rest of the network.',
    length: '6-month program',
    href: '/how-we-work#activation',
  },
];

// What a foundation sprint covers, over two months (Scott, 17/12/2026).
export const sprintWeeks = [
  { w: 'Weeks 1 and 2', title: 'Partner strategy review', text: "We review your partner strategy, your program and your partners, then prioritise the partners worth backing so we know where to focus." },
  { w: 'Week 3', title: 'The joint offer', text: 'We shape the joint offer and story for each partner type, so partners can see how you fit their business and explain it to their customers.' },
  { w: 'Weeks 4 and 5', title: 'Partner marketing assets', text: 'Talk tracks, one-pagers, co-branded case studies and the core messaging partners need to start conversations.' },
  { w: 'Week 6', title: 'The AI Toolkit goes live', text: 'We set up the Partner Marketing AI Toolkit on your positioning, give your team and partners their logins and get the first partners creating campaigns.' },
  { w: 'Week 7', title: 'Channels and first campaigns', text: 'We map which channels work for your partners (email, LinkedIn, events and roundtables) and get the first campaigns out with your focus partners.' },
  { w: 'Week 8', title: 'Handover', text: 'You get your partner marketing readiness score, a 90-day plan and a team that knows how to keep it running, with or without us.' },
];
