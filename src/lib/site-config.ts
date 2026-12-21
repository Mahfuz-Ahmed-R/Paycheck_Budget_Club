export const SITE_CONFIG = {
  "brand": "Paycheck Budget Club",
  "slugName": "paycheck-budget-club",
  "tagline": "Simple paycheck-by-paycheck budget templates, working calculators, and printable savings trackers.",
  "heroTitle": "Paycheck Budget Club: Plan Every Payday Clearly",
  "heroSubtitle": "Free browser calculators, modelled budget examples, and printable savings trackers built for beginners.",
  "niche": "Paycheck Budgeting & Trackers",
  "pinterest": "@paycheckbudgetclub",
  "postRoute": "posts",
  "privacyRoute": "privacy-policy",
  "extraLegal": null,
  "aboutSummary": "Paycheck Budget Club provides educational budgeting templates, arithmetic calculators, and printable trackers. We do not offer personalised financial advice.",
  "honestyNote": "All numbers, budgets, and savings timelines are modelled examples for educational planning only—not personalised financial advice.",
  "categories": [
    {
      "name": "Paycheck Budgeting Templates",
      "slug": "paycheck-budgeting-templates"
    },
    {
      "name": "Savings Challenges & Trackers",
      "slug": "savings-challenges-trackers"
    },
    {
      "name": "Debt Payoff Plans",
      "slug": "debt-payoff-plans"
    },
    {
      "name": "No-Spend Challenge Ideas",
      "slug": "no-spend-challenge-ideas"
    },
    {
      "name": "Budgeting for Beginners",
      "slug": "budgeting-for-beginners"
    }
  ]
} as const;
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://paycheck-budget-club.vercel.app').replace(/\/+$/, '');
