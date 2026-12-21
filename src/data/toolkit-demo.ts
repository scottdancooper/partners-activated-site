// Toolkit demo content (Scott 21/12/2026: detailed, human, partner-specific, no hashtags).
// Made-up vendor (Northwind Payroll) and made-up partners. Each output is written for one partner's
// customers and voice, using the inputs the toolkit is set up with: positioning and joint offer,
// the partner's customers, voice and brand, the product, industry and ICP guides, and 2026-27 writing guides.
// Partner stories are things the partner adds in the toolkit; the toolkit never invents them.

export type DemoOutput = { title: string; added: string; why: string[]; text: string };
export type DemoPartner = { id: string; label: string; name: string; profile: string; outputs: Record<'li' | 'email' | 'talk', DemoOutput> };

export const vendor = 'Northwind Payroll';

export const demoPartners: DemoPartner[] = [
  {
    id: 'acc', label: 'Accounting firm', name: 'Harbour Accounting',
    profile: 'Geelong accounting firm. Mostly cafes, restaurants and trades businesses. Warm, plain-spoken, a bit of local colour.',
    outputs: {
      li: {
        title: 'LinkedIn post', added: "A cafe client who'd been underpaying Sunday penalty rates",
        why: ['Opens with a real client moment Priya added, not a product claim', 'Hospitality ICP guide: pays get done after close, award penalties are the risk', 'LinkedIn guide: short paragraphs, no hashtags, one low-pressure ask'],
        text: `One of our cafe clients found out last month they'd been underpaying a casual's Sunday rates for most of the year.

Nobody did anything dodgy. The award changed, the spreadsheet didn't, and the owner was doing pays at 10pm on a Tuesday after close.

We sorted the back pay together, but it got me thinking about how many of our hospitality and trades clients are still running payroll exactly the same way.

So we've started setting clients up on Northwind Payroll. It works out penalties and overtime straight from the roster, pays super on time, and syncs into Xero, which means we're not untangling it all at BAS time.

If pays are still eating into your Tuesday nights, send me a message and I'll show you what it looks like for your business. No pressure either way.`,
      },
      email: {
        title: 'Customer email', added: 'Sam, owner of two cafes, mentioned rostering headaches at his last BAS meeting',
        why: ['Picks up a real conversation, so it reads like Priya, not a campaign', 'Joint offer: Harbour joins the call and keeps it practical', 'Email guide: under 150 words, plain text, one clear ask'],
        text: `Subject: Sunday rates and your pay runs

Hi Sam,

Hope the Christmas rush has been kind to you both.

You mentioned at our last catch-up that rosters across the two cafes have been a juggle. With the latest award increases, a couple of our other hospitality clients have found small underpayments on weekend and late-night shifts, which is really easy to miss when pays are done from a spreadsheet.

We've been moving clients onto Northwind Payroll. It calculates penalties straight from your roster and syncs with Xero, so wages, super and your BAS all line up without us chasing numbers.

Would 20 minutes in January be worth it to see how it would look with your current roster? I'll jump on the call too so we keep it practical.

Cheers,
Priya`,
      },
      talk: {
        title: 'Talk track', added: 'Used in BAS and year-end reviews',
        why: ['Built around the moment Priya actually sees clients', 'Objection answers come from approved Northwind claims', 'Talk track guide: start with a question, not a pitch'],
        text: `When to bring it up
At a BAS or year-end review, when a hospitality or trades client mentions pays taking ages, staff querying their pay, or rosters changing week to week.

Open with a question
"How long are pays taking you each week at the moment, and who's checking the weekend rates?"

If they say it's all fine
"That's great to hear. A few of our cafe clients said the same, and when we spot-checked a couple of weekend shifts we found some small gaps. Happy to check one pay run with you if you like."

How to describe Northwind in your own words
"It reads the award for you, pulls the hours from your roster and drops everything into Xero, so we're not fixing things at BAS time."

If they ask about cost
"It's priced per employee each month, so it grows with you. Northwind will give you an exact number on the call."

If they're nervous about switching
"Northwind moves your staff details across and runs one pay alongside your current setup first, so nothing changes until you're comfortable."

Next step
Offer a 20-minute call in the next fortnight with you on it.`,
      },
    },
  },
  {
    id: 'msp', label: 'IT services provider', name: 'Brightline IT',
    profile: 'Brisbane managed IT provider. Looks after multi-site allied health clinics with 30 to 150 staff. Direct, systems-minded, no fluff.',
    outputs: {
      li: {
        title: 'LinkedIn post', added: 'The number of systems a new starter needs at a typical clinic',
        why: ["Leads with Brightline's world (logins, access, offboarding), not payroll", 'Allied health ICP guide: multi-site onboarding is the pain', 'LinkedIn guide: a specific number in the first line, no hashtags'],
        text: `Most of the clinics we look after have between six and ten systems that touch an employee.

Rostering, practice management, payroll, super, the HR folder on the shared drive, and usually a spreadsheet someone built years ago that nobody wants to touch.

Every one of those is another login to set up when someone starts, and another one to remember to shut off when they leave. That second part is where we see the real risk.

For a few clients we've cut that back by moving payroll, leave and onboarding into Northwind Payroll and connecting it to the tools they already run. Single sign-on through Microsoft 365, one place to manage access, and offboarding is one step instead of six.

If you run a multi-site practice and your new starter checklist keeps getting longer, I'm happy to walk you through how we've set it up.`,
      },
      email: {
        title: 'Customer email', added: 'Jess, practice manager, said onboarding a new physio took most of a day',
        why: ["Opens on Jess's own words from the quarterly review", 'Positions Northwind as part of the IT fix, which is how Brightline sells', 'Email guide: specific subject line, one ask with a time'],
        text: `Subject: Getting new starters set up in one go

Hi Jess,

Quick one off the back of our quarterly review. You mentioned onboarding the new physio took the best part of a day across rostering, payroll and the shared drive.

We've fixed that for a couple of other clinics by bringing payroll, leave and onboarding into Northwind Payroll and connecting it to Microsoft 365 and your rostering tool. New starters get one login on day one, and when someone leaves we switch off access in one place.

I can show you how it's running at another clinic in about 20 minutes. Would Tuesday or Wednesday next week work?

Tom`,
      },
      talk: {
        title: 'Talk track', added: 'Used in quarterly IT reviews and security conversations',
        why: ["Frames payroll as an access and security question, Brightline's lane", 'Answers the accountant question that comes up every time', 'Talk track guide: one point to land, clear next step'],
        text: `When to bring it up
In a quarterly IT review, a security conversation, or the next time a client asks you to set up a new starter.

Open with a question
"How many systems does a new starter need on day one, and who's setting all of those up?"

The one point to land
Fewer systems means fewer logins and less risk when someone leaves. Northwind handles payroll, leave and onboarding in one place and connects to Microsoft 365 for single sign-on.

If they say payroll is the accountant's job
"Totally, and Northwind syncs straight into Xero or MYOB, so your accountant still gets everything they need. We just take out the double entry."

If they ask about data security
"Data's hosted in Australia, with MFA and role-based access, and we set it up under the same Microsoft policies we already manage for you."

Next step
Offer a short demo with Northwind, then a scoping session with us on the integrations.`,
      },
    },
  },
  {
    id: 'hr', label: 'HR consultancy', name: 'People First Advisory',
    profile: 'Sydney HR consultancy. Works with aged care and early childhood providers. Considered and caring, careful with compliance language.',
    outputs: {
      li: {
        title: 'LinkedIn post', added: "Mel's view that underpayments are a trust issue, not just a compliance one",
        why: ["Carries Mel's point of view, so it sounds like her and not the vendor", 'Care sector ICP guide: multiple awards, daily roster changes, audit pressure', 'LinkedIn guide: a clear opinion up top, no hashtags, gentle close'],
        text: `Payroll compliance in aged care and early childhood isn't a back-office problem anymore. It's a people problem.

When a carer is underpaid on a broken shift or a sleepover, the back pay is the easy part. The harder part is the trust you lose with someone who already gives so much to your residents or families.

Most of the providers I work with aren't getting it wrong on purpose. They're working across awards and enterprise agreements, with rosters that change every day, on payroll systems that were never built for that.

That's why we've partnered with Northwind Payroll. It applies the award rules straight from the roster, flags anything unusual before the pay run goes out, and keeps a clear record for audits.

If you'd like a second set of eyes on how your pay rules are set up, I'm always happy to have a chat.`,
      },
      email: {
        title: 'Customer email', added: 'Andrew, CEO of a four-centre childcare provider, raised educator pay at a recent workshop',
        why: ['Follows up a real workshop, so the ask feels earned', 'Joint offer: People First runs the session, Northwind supports', 'Email guide: warm, measured tone for a CEO, no pressure in the ask'],
        text: `Subject: A quick check before the next pay run

Hi Andrew,

I hope the end of the year is going smoothly across the centres.

Since our workshop, I've been thinking about the point your team raised on educator pay and the latest award increases. It's one of the areas where we're seeing the most risk for providers at the moment, mostly because the rules are complex and rosters change so often.

We've partnered with Northwind Payroll, which applies the award rules directly from the roster and flags unusual pays for review before they're processed. For a provider your size it also gives you a clear audit trail if questions ever come up.

Would you be open to a short session in January where we walk through your current setup together? There's no obligation, and you'll come away with a clearer picture either way.

Warm regards,
Mel`,
      },
      talk: {
        title: 'Talk track', added: 'Used in compliance reviews and when a provider opens a new site',
        why: ['Leads with care for staff, which is how Mel talks about compliance', 'Handles change fatigue, the biggest blocker in this sector', 'Talk track guide: acknowledge first, then one clear point'],
        text: `When to bring it up
During a compliance review, after an underpayment issue, or when a provider is opening a new centre or facility.

Open with a question
"When the last award increase came through, how confident were you that every pay rule was updated in time?"

Acknowledge first
Most providers are doing their best with very complex awards. Lead with looking after staff, not with penalties.

The one point to land
Northwind applies the award from the roster, flags anything unusual before pays go out, and keeps the record you need if you're ever audited.

If they're worried about change fatigue
"Northwind runs a pay alongside your current system first, and we'll support your team through the change so it doesn't land on top of everything else."

If they ask about enterprise agreements
"It handles EAs as well as modern awards. We'd map yours together during setup."

Next step
Suggest a joint session with Northwind's implementation lead.`,
      },
    },
  },
];
