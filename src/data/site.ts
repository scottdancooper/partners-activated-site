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
  { href: '/partner-marketing-ai-toolkit', label: 'Partner Marketing AI Toolkit' },
  { href: '/insights', label: 'Insights' },
  { href: '/about', label: 'About' },
];

// The partner problems founders bring to us, shown first on the home page (lead with the pain, Scott 16/12/2026).
export const pains = [
  { pain: "We've signed partners, but hardly any of them are bringing in revenue.", fix: 'A clear way to prioritise your partners, so your time and budget go to the ones most likely to move the needle for you.' },
  { pain: "Our partners can't explain what we do, or why their customers should care.", fix: "We help you build a joint offer and value proposition that shows how your businesses fit together, ready for their team to take out through sales and marketing." },
  { pain: 'Nobody really owns partner marketing.', fix: 'A partner marketing foundation with clear owners, a 90-day plan and a rhythm your team can keep running.' },
  { pain: "Every partner wants collateral, and we're building it one at a time.", fix: "One-off collateral is a thing of the past. We set you up with a Partner Marketing AI Toolkit, so partners can spin up their own campaigns, suited to their customers and positioning, that keep up as things change." },
  { pain: 'Partners went quiet a few months after launch.', fix: 'An activation plan and the tools to support it, with joint plans for focus partners and regular campaigns for everyone else, so they stay engaged.' },
  { pain: "We can't see which partners are actually doing anything.", fix: "We help set up tracking so it's easy to see which assets partners are using most, how they're using them and what's coming back through from it." },
];

// The story of how we work, shown as a connection diagram.
export const journey = [
  { n: '01', title: 'Understand the fit', text: 'Help each partner understand what you do and where it fits in their business and their customers.' },
  { n: '02', title: 'Understand the joint positioning', text: 'Shape a joint value proposition and offer that partners are proud to take to their customers, with value on both sides.' },
  { n: '03', title: 'Give them the tools', text: 'Partner marketing assets, plus the Partner Marketing AI Toolkit, which partners log into to spin up their own campaigns in minutes.' },
  { n: '04', title: 'Activate the network', text: 'Support partners to engage their network and promote the joint offer clearly and effectively.' },
];

// The service menu. No pricing on the site for now (Scott, 12/12/2026).
// Foundation sprint is 3 months (Scott, 21/12/2026).
export const services = [
  {
    id: 'review',
    step: 'Start here',
    name: 'Partner marketing strategy review',
    problem: "Partners aren't delivering what you hoped, and it's hard to tell whether it's the strategy, the partners or the marketing behind it.",
    summary: "A 30-minute call where we go through your partner strategy together, look at which partners are worth backing and talk through what we'd fix first.",
    length: '30 minutes',
    href: '/contact',
  },
  {
    id: 'sprint',
    step: 'Build the foundation',
    name: 'Partner marketing foundation sprint',
    problem: "You've got partners signed, but there's no real partner marketing behind them yet.",
    summary: 'Three months building the foundations your partners need: understanding the fit and the joint offer in month one, building the tools in month two, then rolling it out with your partners in month three so they activate their networks.',
    length: '3 months',
    href: '/how-we-work#sprint',
  },
  {
    id: 'activation',
    step: 'Keep it moving',
    name: 'Partner marketing activation',
    problem: "You know what needs to happen, but nobody on the team has the time to run partner marketing every week.",
    summary: 'A six-month program to get your partner program stood up, activated and firing. We run partner marketing alongside your team, with joint plans and co-marketing for your focus partners and ready-to-run campaigns for the rest of the network.',
    length: '6-month program',
    href: '/how-we-work#activation',
  },
];

// What a foundation sprint covers, over three months (Scott, 21/12/2026).
export const sprintWeeks = [
  { w: 'Month 1', steps: 'Steps 01 and 02', title: 'The fit and the joint offer', text: 'We review your partner strategy, prioritise the partners worth backing and understand how you fit with each of them, then shape the joint offer and partner value proposition.' },
  { w: 'Month 2', steps: 'Step 03', title: 'Build the tools', text: 'We build the partner marketing assets and set up the Partner Marketing AI Toolkit on your positioning, with logins for your team and your partners.' },
  { w: 'Month 3', steps: 'Step 04', title: 'Roll it out with partners', text: 'We roll it out with your focus partners, get the first campaigns running so they activate their networks, and hand over a 90-day plan your team can keep running.' },
];
