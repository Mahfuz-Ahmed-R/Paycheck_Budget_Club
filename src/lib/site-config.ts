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
  "lively": {
      "eyebrow": "From payday",
      "headline": "Every paycheck,",
      "accent": "a clear plan.",
      "cover": "Cover 01 / 02",
      "promise": "Budget-by-paycheck templates, working calculators, and printable trackers — modelled examples, zero judgement.",
      "gallery": [
          {
              "src": "/images/lively/lively-1.webp",
              "alt": "A paycheck budget planner open beside a calculator and coffee",
              "caption": "Payday ritual: bills, groceries, savings — assigned before spending starts."
          },
          {
              "src": "/images/lively/lively-2.webp",
              "alt": "A biweekly budget tracker with savings envelopes and a pen",
              "caption": "Two paychecks, two plans: split big bills so no week feels impossible."
          }
      ],
      "methodTitle": "The paycheck method",
      "methodIntro": "Monthly budgets fail when rent lands before payday. Planning per paycheck fixes the timing, not just the totals.",
      "steps": [
          {
              "title": "List what is due",
              "text": "Write every bill due before your next paycheck, with real dates and amounts."
          },
          {
              "title": "Assign every dollar",
              "text": "Needs, wants, savings — use the calculator to test percentages in seconds."
          },
          {
              "title": "Track and adjust",
              "text": "Print the tracker, tick off each payday, and move one sinking fund at a time."
          }
      ]
  },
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
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://paycheck-budget-club.pages.dev').replace(/\/+$/, '');
