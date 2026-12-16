// Partnership work Scott led before starting Partners Activated.
// Quotes are verbatim from the reviews Scott supplied (13/12/2026), trimmed with ellipses so they don't name his previous firm.
// Full versions live in the SDC repo (src/data/testimonials.ts).
export type Testimonial = { name: string; role?: string; company: string; quote: string; logo: string; logoH: number };

export const testimonials: Testimonial[] = [
  {
    name: 'Gordon Starkey', role: 'Former CRO', company: 'ELMO Software', logo: '/logos/elmo.svg', logoH: 20,
    quote: 'They worked effectively across our teams to ensure we had a market ready plan… and then provided partner marketing services to enable our team to effectively recruit new partners, and enable existing partners to sell ELMO more effectively.',
  },
  {
    name: 'Sophie Pank', role: 'Marketing Lead', company: 'Microsoft', logo: '/logos/microsoft.png', logoH: 22,
    quote: "It's incredible spending time with them to get their view on recurring revenue growth through the lens of partnerships... I don't know why we haven't implement our partnership strategy sooner.",
  },
  {
    name: 'Innovation Bay', company: 'Innovation Bay', logo: '/logos/innovation-bay.svg', logoH: 14,
    quote: "The biggest improvement we've noticed is a clear, actionable roadmap for scaling our partnerships, which has already started delivering tangible results.",
  },
  {
    name: 'Guy Yunghanns', role: 'Founder and CEO', company: 'Qbox', logo: '/logos/qbox.png', logoH: 34,
    quote: 'Scott and the team… provided exceptional advise and support around our marketing and partnership needs. Highly recommended.',
  },
];
