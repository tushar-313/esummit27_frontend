export interface WorkshopHost {
  name: string;
  role: string;
  image: string;
}

export interface Workshop {
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  containerAsset: string;
  date: string;
  startDate?: string;
  time?: string;
  venue?: string;
  format: string;
  theme?: string;
  speaker?: string;
  speakerName?: string;
  speakerRole?: string;
  speakerImage?: string;
  hosts?: WorkshopHost[];
  prizePool?: string;
  registrationFee?: string;
  summary: string;
  introduction: string[];
  sections: { heading: string; items: string[] }[];
  highlight?: { heading: string; text: string };
  audience: string;
  outcome?: string;
  disclaimer?: string;
}

export const workshops: Workshop[] = [
  {
    slug: "ai-agent",
    title: "Hands-on Agentic AI Session",
    shortTitle: "Hands-on Agentic AI Session",
    category: "Agentic AI",
    containerAsset: "/images/events/container-startup-street.png",
    date: "29th Jan 2027",
    startDate: "2027-01-29",
    time: "29th Jan – 9:00 AM to 1:30 PM",
    venue: "Seminar Hall",
    format: "Full hands-on session",
    theme: "AI agents with Microsoft Foundry",
    speakerName: "Kashish Sharma",
    speakerRole: "Microsoft MVP",
    speakerImage: "/images/workshops/kashish-sharma.webp",
    registrationFee: "₹500 per participant",
    summary: "Start from zero and build your own working AI agent in a four-hour hands-on session following Microsoft’s Applied Skills track.",
    introduction: [
      "AI agents are changing the way software and startups are built. In this four-hour session, participants will start from zero and build their own working AI agent. The session follows Microsoft’s Applied Skills track.",
      "The content is based on the Microsoft Learn module on generative AI models and agents, and the Applied Skills credential “Get started developing agents in Microsoft Foundry” (beginner level).",
    ],
    sections: [
      {
        heading: "What participants will learn",
        items: [
          "Understand how an agent uses a model, system instructions and tools.",
          "Choose a suitable model from the Foundry model catalog.",
          "Deploy a model in the Foundry portal.",
          "Create and test an agent, and check its behaviour in the Playground.",
          "Call the agent from code using the Foundry Project API.",
        ],
      },
      {
        heading: "What participants will get",
        items: [
          "Their own working AI agent.",
          "Practical experience with Microsoft Foundry.",
          "A co-branded certificate.",
          "Microsoft goodies.",
          "Microsoft Applied Skills credential, awarded only to those who pass the online lab assessment (a retake is allowed after 72 hours).",
        ],
      },
      {
        heading: "Requirements",
        items: [
          "Basic understanding of machine learning and generative AI concepts.",
          "Familiarity with the new Microsoft Foundry portal is helpful for the credential assessment.",
          "A laptop, a Microsoft account and a stable internet connection.",
        ],
      },
    ],
    highlight: {
      heading: "Microsoft Applied Skills credential note",
      text: "The event certificate and the Microsoft credential are separate. The Microsoft credential is earned by passing an online lab assessment that covers deploying a model, creating an agent and testing it (retake allowed after 72 hours).",
    },
    audience: "Coders and non-coders, from first year to final year.",
    outcome: "Students move from hearing about AI agents to building one themselves, and get a clear path to a recognised Microsoft credential.",
  },
  {
    slug: "finance",
    title: "Finance and Stock Market Workshop",
    shortTitle: "Finance & Stock Market Workshop",
    category: "Finance & Investing",
    containerAsset: "/images/events/container-hackathon.png",
    date: "29th Jan 2027",
    startDate: "2027-01-29",
    time: "29th Jan – 1:30 PM to 7:00 PM",
    venue: "Room 302",
    format: "Workshop, stock market segment and trading simulator challenge",
    speaker: "IIITN alumnus from the first graduating batch, finance educator with 250k+ subscribers",
    speakerName: "Anushri Laddha",
    speakerRole: "Finance Content Creator",
    speakerImage: "/images/workshops/anushri-laddha.webp",
    prizePool: "₹5,000 in total, top 3 performers",
    registrationFee: "₹250 per participant",
    summary: "Build a simple money plan for your early 20s in one sitting, plus a 2-day BSE 500 trading simulator challenge with ₹5,000 in prizes.",
    introduction: [
      "Students will build a simple money plan for their early 20s, step by step, in one sitting.",
      "Why attend: Students leave with one clear plan they can start that week, not ten different opinions. They also get to interact with a college alumnus who teaches finance.",
    ],
    sections: [
      {
        heading: "What the workshop covers",
        items: [
          "1. Why starting early matters: a story with real numbers showing that timing beats the amount invested.",
          "2. Your skills as an investment: why growing what you can earn matters as much as growing what you save.",
          "3. Where to put your first salary: a quick tour of the options, then one starting move: a SIP in an index fund, with a small share in gold.",
          "4. Choosing a fund without getting lost: cutting through fund categories and setting up goal-based buckets.",
          "5. Organising your money: a three-account setup so the investing habit survives a monthly salary.",
          "6. Your safety net: emergency fund, health insurance and term insurance.",
          "Stock market segment (20 to 25 minutes): a focused session on the stock market.",
        ],
      },
      {
        heading: "Trading simulator challenge",
        items: [
          "Registered students get access to a BSE 500 simulator 2 days before the event.",
          "They trade with virtual money for two days and practise in market conditions.",
          "The top 3 performers receive cash prizes from a total pool of ₹5,000.",
          "Simulator login: Udyam E-Cell will send registered students’ data to the simulator company 3 days before the event, by 26 January. The company will issue each student a unique ID and password. Only the details needed to create logins will be shared, with students’ consent taken at registration.",
        ],
      },
      {
        heading: "Takeaways",
        items: [
          "A 30-day action plan.",
          "A clear first step for investing.",
          "Hands-on trading practice without risking real money.",
          "Direct interaction with an alumnus.",
          "A co-branded certificate of participation from E-Summit.",
        ],
      },
    ],
    highlight: {
      heading: "Prize pool: ₹5,000 (top 3 performers)",
      text: "Registered students trade with virtual money on a BSE 500 simulator for two days before the workshop. The top 3 performers receive cash prizes from a total pool of ₹5,000.",
    },
    audience: "IIIT Nagpur students.",
    disclaimer: "The workshop is for financial education only and is not personal investment advice.",
  },
  {
    slug: "ai-content",
    title: "AI Content Creation & Monetisation Workshop",
    shortTitle: "AI Content & Monetisation",
    category: "AI Content & Monetisation",
    containerAsset: "/images/events/container-workshops.png",
    date: "30th Jan 2027",
    startDate: "2027-01-30",
    venue: "IIIT Nagpur",
    format: "Hands-on AI content pipeline & monetisation workshop",
    theme: "AI Content Creation & Monetisation",
    speaker: "Ankit Jha and Nandini Sharma",
    hosts: [
      {
        name: "Ankit Jha",
        role: "Founder, DesiAISchool",
        image: "/images/workshops/ankit-jha.webp",
      },
      {
        name: "Nandini Sharma",
        role: "Educator & Entrepreneur",
        image: "/images/workshops/nandini-sharma.webp",
      },
    ],
    registrationFee: "₹300 per participant",
    summary: "Set up an end-to-end AI content pipeline with Ankit Jha and Nandini Sharma, see real page use cases, and learn how to monetise content.",
    introduction: [
      "AI has changed how content is made: work that needed a writer, designer and editor can now be handled by one person with the right tools.",
      "In this workshop, Ankit Jha and Nandini Sharma will show how to set up an AI content pipeline, how they use it on real pages, and how that content can become a source of income.",
    ],
    sections: [
      {
        heading: "What will happen",
        items: [
          "1. Tools and setup: All the tools needed for AI content creation, what each one is used for, and how to set up the entire workflow from the start—covering the path from an idea to a finished post.",
          "2. Use cases: Different pages where the speakers run their AI content creation pipelines, so participants can see what these pipelines produce in practice.",
          "3. Live cases and automation: Live demonstrations of how AI fast-tracks content creation, and how a pipeline can be automated so that it runs with very little manual work.",
          "4. Monetisation: How content can be turned into earnings, including a path towards ₹1 lakh a month (results will differ with the niche, effort and consistency of each person).",
        ],
      },
      {
        heading: "What participants will take away",
        items: [
          "A clear list of AI tools and how they fit together.",
          "An understanding of how an automated content pipeline is set up.",
          "Real examples to learn from.",
          "A starting plan to monetise their own content.",
          "A certificate from the speakers.",
        ],
      },
    ],
    highlight: {
      heading: "Certificate & live pipeline demos",
      text: "See live demonstrations of automated AI content workflows on real pages, get a starting monetisation plan, and receive a certificate from the speakers.",
    },
    audience: "Open to students of every branch and year.",
  },
];

export const workshopPath = (slug: string) => `/events/workshops/${slug}`;

export function getWorkshopBySlug(slug: string): Workshop | undefined {
  return workshops.find((workshop) => workshop.slug === slug);
}
