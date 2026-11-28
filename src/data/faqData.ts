export interface BuyerFaqItem {
  id: string;
  question: string;
  answer: string;
  category: "Agency & Pedigree" | "Services" | "Global & Pricing" | "Process";
}

export const BUYER_FAQ_DATA: BuyerFaqItem[] = [
  {
    id: "what-makes-alt-dot-different",
    category: "Agency & Pedigree",
    question: "What makes Alt DOT Creative different as a growing creative agency in Dhaka?",
    answer:
      "Clients get the best of both worlds with Alt DOT Creative: the agility, hunger, and speed of a fast-growing next-generation agency powered directly by talented creative minds who have individually shaped popular campaigns for bKash, Honda Bangladesh, Sheba Platform, Asix Bangladesh, and national Government projects—delivering big-brand standards with direct senior involvement and zero corporate bureaucracy.",
  },
  {
    id: "core-services-local-global",
    category: "Services",
    question: "What core services does Alt DOT Creative deliver for local and global brands?",
    answer:
      "Alt DOT Creative delivers end-to-end commercial video pre- and post-production, performance ad creatives with hook variations, our specialized Food Work gastronomy photography studio, UGC and AI-hybrid content workflows, branding and logo identity systems, custom web development with Technical SEO and GEO (AI Search Optimization), full-funnel social media marketing, and agile ground activations for local and global brands.",
  },
  {
    id: "large-scale-team-pedigree",
    category: "Agency & Pedigree",
    question: "Has your team worked on large-scale corporate and national campaigns?",
    answer:
      "Yes—transparently, before and alongside building Alt DOT Creative, our individual directors, editors, designers, and marketing planners have contributed to widely popular, high-visibility campaigns for bKash, Honda Bangladesh, Sheba Platform, Asix Bangladesh, and major Government initiatives. That collective real-world pedigree allows our growing agency to bring enterprise-grade storytelling, speed, and production discipline to every client brief.",
  },
  {
    id: "international-remote-clients",
    category: "Global & Pricing",
    question: "Does Alt DOT Creative work remotely with international clients in the US, UK, and Middle East?",
    answer:
      "Yes. Alt DOT Creative partners remotely with ambitious brands, founders, and agencies across the United States, United Kingdom, and the Middle East (UAE). International clients rely on our Dhaka creative team for commercial video editing, high-retention Reels, Shorts, and YouTube content engines, founder podcast production, performance ad creatives, brand identity design, and custom web development with fast turnaround.",
  },
  {
    id: "pricing-engagement-models",
    category: "Global & Pricing",
    question: "What pricing and engagement models does Alt DOT Creative offer?",
    answer:
      "We offer flexible, transparent engagement models built around your growth stage: fixed-scope project sprints for commercial videos, brand identities, and websites; monthly content and video production retainers for ongoing Reels, Shorts, and paid social creative; and custom campaign packages. You collaborate directly with our core creative minds without bloated multi-layer agency markups or hidden fees.",
  },
  {
    id: "kickoff-speed",
    category: "Process",
    question: "How quickly can we kick off a project with Alt DOT Creative?",
    answer:
      "You can start right away by submitting a brief through our website portal, emailing connect@altdotcreative.com, or messaging our WhatsApp desk at +880 1310-577702. Our team responds within 12 hours with a tailored creative roadmap, scope, and timeline—ready to collaborate online globally or in person at our Niketon, Gulshan-1, Dhaka workspace.",
  },
];
