// Toolkit demo content (Scott 21/12/2026): made-up compliance software vendor, three made-up partners,
// each with two customer segments, two outcome goals and three assets (LinkedIn, email, talk track).
// Pieces are written per partner, per segment and per goal, then assembled, so every combination is specific.
// Partner stories are things the partner adds in the toolkit; the toolkit never invents them.

export const vendor = 'Northwind Compliance';

export const goals = [
  { id: 'meeting', label: 'Start a conversation', why: 'Goal: start a conversation, so the ask is one short, specific call' },
  { id: 'event', label: 'Invite to an event', why: 'Goal: event invite, so the ask is a seat, not a sales call' },
];

export const assetWhy = {
  li: 'LinkedIn guide: open with a real moment, short paragraphs, no hashtags',
  email: 'Email guide: under 150 words, plain text, picks up a real conversation, one ask',
  talk: 'Talk track guide: start with a question, one point to land, answers ready',
};

type Seg = { id: string; label: string; added: string; why: string; li: string; to: string; context: string; subject: Record<string, string>; when: string; question: string };
type Goal = { li: string; email: string; talk: string };
export type DemoPartner = {
  id: string; label: string; name: string; profile: string; voice: string; signoff: string;
  li: string; email: string; point: string; objections: [string, string][];
  segments: Seg[]; goals: Record<string, Goal>;
};

export const demoPartners: DemoPartner[] = [
  {
    id: 'msp', label: 'IT services provider', name: 'Brightline IT',
    profile: 'Brisbane managed IT provider for clinics and professional services firms with 30 to 150 staff. Direct, systems-minded, no fluff.',
    voice: "Written in Tom's voice: direct and systems-first",
    signoff: 'Tom',
    li: "We've started rolling out Northwind Compliance for a few clients. Policies, staff training, incidents and risks all sit in one place, it chases people when training is due, and when an auditor or insurer asks for evidence it's a couple of clicks instead of a week of digging.",
    email: "We've been setting a few clients up on Northwind Compliance. It keeps your policies, staff training and incident register in one place, sends reminders when something's due, and pulls an audit-ready report when you need one. It also sits neatly alongside the Microsoft 365 setup we already manage for you.",
    point: 'Northwind keeps policies, training and incidents in one place and produces the evidence when someone asks for it. It runs alongside the Microsoft 365 setup we already manage, with single sign-on.',
    objections: [
      ["If they say it's all in SharePoint", '"That\'s a good start. The hard part is knowing who\'s read what, and when training lapses. Northwind tracks that for you."'],
      ['If they ask about data security', '"It\'s hosted in Australia, with MFA and role-based access, and we set it up under the same policies we already manage for you."'],
    ],
    segments: [
      {
        id: 'clinics', label: 'Allied health clinics', added: 'A clinic laptop went missing, and proving what happened took three days',
        why: 'Allied health ICP guide: patient privacy and staff training records are the pressure points',
        li: "A clinic we look after had a laptop go missing from the car park last month.\n\nIt was encrypted, so the patient data was fine. What took three days was proving it: who had access, what training they'd done, which privacy policy was current and what the clinic did next.\n\nMost clinics have all of that somewhere. It's just spread across email, the shared drive and someone's memory.",
        to: 'Jess',
        context: "Hope the clinics are winding down nicely for Christmas.\n\nAfter the laptop last month, you mentioned how long it took to pull together who had access, what training they'd done and which policy was current. That's the part that worries me most for clinics, especially with privacy rules tightening.",
        subject: { meeting: 'Making the next privacy question easier', event: 'Privacy breakfast for practice managers' },
        when: 'In a quarterly IT review, after any security incident, or when a clinic asks how they would prove compliance to an insurer.',
        question: 'If a patient asked what happened to their data tomorrow, how long would it take you to show them?',
      },
      {
        id: 'prof', label: 'Professional services firms', added: "A law firm's cyber insurer asked for staff training evidence at renewal",
        why: 'Professional services ICP guide: insurers and clients now want evidence, not promises',
        li: "Cyber insurance renewals have changed.\n\nA law firm we look after got a 40-question form this year, and half of it wasn't about firewalls. It was about people: who's done security training and when, how incidents get logged, and whether policies are actually signed off.\n\nThe technical questions took an afternoon. Finding the evidence for the people questions took two weeks.",
        to: 'Rachel',
        context: "Hope things are settling down before the break.\n\nWhen we talked about the insurance renewal, the part that took longest wasn't the technical questions. It was finding evidence of staff training and signed policies, and clients and insurers are only going to ask for more of that.",
        subject: { meeting: 'Your next insurance renewal', event: 'Breakfast briefing: what insurers are asking for' },
        when: 'At insurance renewal time, in a quarterly review, or when a firm takes on a client with strict security requirements.',
        question: 'When your insurer last asked for proof of staff training, where did you go to find it?',
      },
    ],
    goals: {
      meeting: {
        li: "If that sounds familiar, send me a message and I'll show you how we've set it up for another client. It takes about 20 minutes.",
        email: "I can show you how it's running for another client in about 20 minutes. Would Tuesday or Wednesday next week work?",
        talk: "Offer a 20-minute look at how it's set up for another client, then a scoping session with us.",
      },
      event: {
        li: "We're running a short breakfast briefing in Brisbane in February on what auditors and insurers are asking for now, and how to have the evidence ready. If you'd like a spot, send me a message.",
        email: "We're running a small breakfast briefing in February with the Northwind team on exactly this. Would you like me to save you a seat? You're welcome to bring someone from the team too.",
        talk: 'Invite them to the February breakfast briefing, and offer to save seats for them and their office manager.',
      },
    },
  },
  {
    id: 'hr', label: 'HR consultancy', name: 'People First Advisory',
    profile: 'Sydney HR consultancy for aged care and early childhood providers. Considered and caring, careful with compliance language.',
    voice: "Written in Mel's voice: warm, measured and people-first",
    signoff: 'Warm regards,\nMel',
    li: "That's why we've partnered with Northwind Compliance. It keeps policies, staff training, incidents and risks in one place, reminds people before anything lapses, and gives you a clear record when the regulator or an assessor comes to visit.",
    email: "We've partnered with Northwind Compliance, which brings policies, staff training, incident reporting and your risk register into one place. It flags training and certifications before they lapse, and gives you a clear, audit-ready record without the late nights.",
    point: 'Northwind keeps policies, training, incidents and risks in one place, flags anything about to lapse, and gives you a clear record for assessments.',
    objections: [
      ["If they're worried about change fatigue", '"We\'d start with one area, usually training records, and we\'ll support your team through it so it doesn\'t land on top of everything else."'],
      ['If they ask whether it covers their standards', '"It comes with templates mapped to the standards you\'re assessed against, and we\'d tailor them to your service together."'],
    ],
    segments: [
      {
        id: 'aged', label: 'Aged care providers', added: "An assessor visit flagged gaps in a provider's training records",
        why: 'Aged care ICP guide: the new Act and strengthened standards have raised the evidence bar',
        li: "Aged care providers are carrying more compliance than ever, and most of it lands on people who'd rather be with residents.\n\nOne of the providers I work with had an assessor visit recently. The care was excellent. What came up was paperwork: training records spread across three systems, and a couple of certifications that had quietly expired.\n\nNobody was cutting corners. They just didn't have one place to see it all.",
        to: 'Andrew',
        context: "I hope the end of the year is going smoothly across the homes.\n\nSince the assessor visit, I've been thinking about the point your team raised on keeping training records and certifications up to date. With the new Aged Care Act and the strengthened standards, it's one of the areas where we're seeing the most pressure on providers.",
        subject: { meeting: 'Before your next assessment', event: 'Invitation: aged care compliance roundtable' },
        when: 'During a compliance review, after an assessor visit, or when a provider is opening a new home.',
        question: 'If an assessor arrived tomorrow, how quickly could you show them that every staff member\'s training is current?',
      },
      {
        id: 'ece', label: 'Early childhood providers', added: 'A centre director tracks educator certifications in a spreadsheet on Sunday nights',
        why: 'Early childhood ICP guide: educator certifications and child safety training carry the most risk',
        li: "Ask any centre director what keeps them up at night and compliance comes up fast.\n\nFirst aid, child protection training, working with children checks, each with its own expiry date, for every educator, across every room. One director told me last week it all lives in a spreadsheet she updates on Sunday nights.\n\nShe's doing an incredible job. She just shouldn't have to do it that way.",
        to: 'Priya',
        context: "I hope the end of year concerts have been as chaotic and lovely as ever.\n\nYou mentioned last week that educator certifications are tracked in a spreadsheet you update on the weekend. I hear that from a lot of directors, and with child safety expectations rising, it's one of the areas where a missed date really matters.",
        subject: { meeting: 'Getting your Sunday nights back', event: 'Invitation: a morning for centre directors' },
        when: 'During a compliance review, when a director mentions certifications, or when a provider is opening a new centre.',
        question: "How do you keep track of every educator's first aid and child protection training at the moment?",
      },
    ],
    goals: {
      meeting: {
        li: "If you'd like a second set of eyes on how your records are set up, I'm always happy to have a chat.",
        email: "Would you be open to a short session in January where we walk through your current setup together? There's no obligation, and you'll come away with a clearer picture either way.",
        talk: "Suggest a joint session with Northwind's implementation lead to walk through their current setup.",
      },
      event: {
        li: "We're hosting a small roundtable in Sydney in February for providers working through this. If you'd like to join us, send me a message and I'll share the details.",
        email: "We're hosting a small roundtable in Sydney in February with the Northwind team, for providers working through exactly this. I'd love you to join us, and you're welcome to bring your quality lead.",
        talk: 'Invite them to the February roundtable, and suggest they bring their quality or compliance lead.',
      },
    },
  },
  {
    id: 'broker', label: 'Insurance broker', name: 'Harbour Risk & Insurance',
    profile: 'Geelong insurance broker for construction, trades and manufacturing businesses. Practical, down to earth, plain English about risk.',
    voice: "Written in Dave's voice: practical, plain English, no jargon",
    signoff: 'Cheers,\nDave',
    li: "So we've started pointing clients to Northwind Compliance. Inductions, toolbox talks, incident reports and safety documents all live in one place on a phone, it reminds people when tickets and training are due, and the records are there when an inspector or insurer asks.",
    email: "We've partnered with Northwind Compliance, which puts inductions, toolbox talks, incident reports and safety documents in one place your team can use from their phones. It reminds you when tickets and training are due, and gives you a clear record when an inspector or insurer asks.",
    point: 'Northwind gets safety records off paper and onto phones, reminds people when tickets lapse, and has the evidence ready when an inspector or insurer asks.',
    objections: [
      ["If they say the crew won't use an app", '"It\'s built for site crews. Sign-ins and toolbox talks take a minute on a phone, and Northwind helps get everyone set up."'],
      ['If they ask whether it will lower their premium', '"I can\'t promise that, but good records make claims and renewals a lot smoother, and underwriters notice."'],
    ],
    segments: [
      {
        id: 'build', label: 'Construction and trades', added: "A builder's claim was slowed down by missing toolbox talk records",
        why: 'Construction ICP guide: paper on site, lots of subcontractors, WHS evidence after incidents',
        li: "A builder we look after had a sub hurt on site a few months back. Nothing life changing, thankfully.\n\nThe claim took weeks longer than it should have, and not because of the injury. The toolbox talk records were in a ute somewhere, the induction form was half filled out, and nobody could find the latest safe work method statement.\n\nGood operators lose time and money this way every day.",
        to: 'Gav',
        context: "Hope you get a decent break over Christmas, you've earned it.\n\nAfter the claim earlier in the year, you said the hardest part was tracking down the toolbox talk records and the sub's induction. It's the most common thing we see slow claims down on construction jobs.",
        subject: { meeting: 'Getting the paperwork off the dashboard', event: 'Toolbox session in January' },
        when: 'At renewal, after any incident or claim, or when a client picks up a bigger contract with tighter safety requirements.',
        question: 'If something happened on site tomorrow, how quickly could you find the induction and the last toolbox talk?',
      },
      {
        id: 'mfg', label: 'Manufacturing', added: "A manufacturer is preparing for a major retailer's supplier audit",
        why: 'Manufacturing ICP guide: customer supplier audits and psychosocial hazards are on the rise',
        li: "More of our manufacturing clients are being audited by their own customers.\n\nOne of them supplies a big national retailer, and this year's supplier audit went well past quality. Training records, the incident register, how they manage psychosocial hazards, the lot.\n\nThey had most of it. It just lived in four different places and in one person's head.",
        to: 'Leanne',
        context: "Hope the shutdown is coming together nicely.\n\nYou mentioned the retailer's supplier audit is coming up in March, and that pulling together training records and the incident register was the part you were dreading. We're seeing more customers ask for that level of detail.",
        subject: { meeting: 'Ready for the March audit', event: 'Supplier audit workshop in February' },
        when: 'At renewal, when a client mentions a customer or supplier audit, or after a near miss.',
        question: 'When your customers audit you, how long does it take to pull the safety and training records together?',
      },
    ],
    goals: {
      meeting: {
        li: "If that sounds a bit close to home, give me a call or send me a message and I'll show you how it works.",
        email: "Would it be worth half an hour in January to have a look? I'll come along so we can talk through how it fits with your cover too.",
        talk: 'Offer a half-hour look with Northwind, with you there to tie it back to their cover.',
      },
      event: {
        li: "We're running a short session in Geelong in January with the Northwind team on keeping site records tight. Send me a message if you'd like to come along.",
        email: "We're running a short session in Geelong in January with the Northwind team on exactly this. Would you like me to put you down, along with whoever looks after safety on your team?",
        talk: 'Invite them and whoever looks after safety to the January session in Geelong.',
      },
    },
  },
];
