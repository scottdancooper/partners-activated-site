// Site-wide settings for Partners Activated.
// Main domain: partnersactivated.com (Scott, 16/12/2026). Change `url` here and `site` in astro.config.mjs together.
export const site = {
  name: 'Partners Activated',
  url: 'https://www.partnersactivated.com',
  tagline: 'Partner marketing and activation',
  // TODO (Scott): a separate "Partner review" event type on Calendly, if wanted. Uses Scott's booking page for now.
  calendly: 'https://calendly.com/scottdanielcooper',
  linkedin: 'https://www.linkedin.com/in/scottdanielcooper/',
  sdc: 'https://www.scottdanielcooper.io',
  location: 'Melbourne, Australia',
  cta: 'Book a partner review',
};

export const nav = [
  { href: '/how-we-work', label: 'How we work' },
  { href: '/partner-scorecard', label: 'Partner scorecard' },
  { href: '/ai-toolkit', label: 'AI toolkit' },
  { href: '/insights', label: 'Insights' },
  { href: '/about', label: 'About' },
];

// The partner problems founders bring to us, shown first on the home page (lead with the pain, Scott 16/12/2026).
export const pains = [
  { pain: "We've signed partners, but hardly any of them are sending deals.", fix: 'Work out which partners are worth backing with the 4C scorecard, and put your time where the revenue is.' },
  { pain: "Our partners can't explain what we do, or why their customers should care.", fix: 'A joint offer and story that shows how you fit their business, written for their sales team.' },
  { pain: 'Nobody really owns partner marketing.', fix: 'A partner marketing foundation with clear owners, a 90-day plan and a rhythm your team can keep running.' },
  { pain: "Every partner wants collateral, and we're building it one at a time.", fix: 'A partner marketing toolkit, with ready-to-run campaigns partners can send under their own name.' },
  { pain: "We can't tell the board what partners are actually bringing in.", fix: 'Tracking and attribution, so partner-sourced and partner-influenced pipeline shows up in your numbers.' },
  { pain: 'Partners went quiet a few months after launch.', fix: 'An activation plan that keeps them engaged, with joint plans for focus partners and regular campaigns for everyone else.' },
];

// The story of how we work, shown as a connection diagram.
export const journey = [
  { n: '01', title: 'Understand the fit', text: 'Help each partner understand what you do and where it fits in their business and their customers.' },
  { n: '02', title: 'Position the joint offer', text: 'Shape a joint offer and story that partners are proud to take to their customers.' },
  { n: '03', title: 'Build the toolkit', text: 'Campaigns, talk tracks and an AI toolkit that lets partners create their own marketing in minutes.' },
  { n: '04', title: 'Activate the network', text: 'Get partners out there in front of their network faster, and keep the momentum going.' },
];

// The service menu. No pricing on the site for now (Scott, 12/12/2026).
// TODO (Scott): confirm lengths and what's included.
export const services = [
  {
    id: 'review',
    step: 'Start here',
    name: 'Partner review',
    problem: "Partners aren't delivering what you hoped, and it's hard to tell whether it's the partners, the program or the marketing behind it.",
    summary: "A 30-minute call where we go through your partner program together, look at your partners through the 4C lens and talk through what we'd fix first.",
    length: '30 minutes, no cost',
    href: '/contact',
  },
  {
    id: 'sprint',
    step: 'Build the foundation',
    name: 'Partner marketing foundation sprint',
    problem: "You've got partners signed, but there's no real partner marketing behind them yet.",
    summary: 'Six weeks building the foundations your partners need to sell you, from the joint offer and partner scoring through to a partner marketing toolkit and the AI toolkit, set up and ready to use.',
    length: 'Usually 6 weeks',
    href: '/how-we-work#sprint',
  },
  {
    id: 'activation',
    step: 'Keep it moving',
    name: 'Partner activation',
    problem: "You know what needs to happen, but nobody on the team has the time to run partner marketing every week.",
    summary: 'We run partner marketing alongside your team, with joint plans and co-marketing for your focus partners and ready-to-run campaigns for the rest of the network.',
    length: 'Ongoing, at least 3 months',
    href: '/how-we-work#activation',
  },
];

// What a foundation sprint covers, week by week.
export const sprintWeeks = [
  { w: 'Week 1', title: 'Discovery and partner scoring', text: 'We get to know your product, customers and partners, and score your partners against the 4C framework so we know where to focus.' },
  { w: 'Week 2', title: 'The joint offer', text: 'We shape the joint offer and story for each partner type, so partners can see how you fit their business and explain it to their customers.' },
  { w: 'Weeks 3 and 4', title: 'The partner marketing toolkit', text: 'We build the toolkit: campaign-in-a-box, talk tracks, one-pagers and email and LinkedIn copy, plus the AI toolkit trained on your positioning.' },
  { w: 'Week 5', title: 'Channels and first campaign', text: 'We map which channels work for your partners (email, LinkedIn, events and roundtables) and get the first campaign out with your focus partners.' },
  { w: 'Week 6', title: 'Handover', text: 'You get your partner marketing readiness score, a 90-day plan and a team that knows how to keep it running, with or without us.' },
];
