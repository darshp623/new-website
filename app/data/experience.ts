import type { EmploymentPeriod } from "../lib/employment";

export interface ExperienceEntry extends EmploymentPeriod {
  title: string;
  company: string;
  location: string;
  image: string;
  description: string[];
  team?: string;
  employmentType?: string;
  technologies?: string[];
  links: { website?: string; github?: string };
}

export const experiences: ExperienceEntry[] = [
  {
    title: "Web Dev Intern",
    company: "CHOYCES",
    location: "Baltimore, Maryland · Remote",
    start: { year: 2024, month: 9 },
    end: { year: 2024, month: 11 },
    historicalMonths: 3,
    image: "/choyces.png",
    description: [
      "Optimized the CHOYCES website using WordPress, HTML, and CSS to improve visuals, and create a user-friendly design.",
      "Conducted research on optimizing CHOYCES website viewports for mobile and tablet devices, implementing adjustments that led to praise from leadership.",
    ],
    links: {
      website: "https://choyces.org",
    },
  },
  {
    title: "Undergraduate Researcher",
    company: "DAMS Lab",
    location: "Baltimore, Maryland · On-site",
    start: { year: 2024, month: 9 },
    end: { year: 2024, month: 12 },
    historicalMonths: 4,
    image: "/umbc.jpg",
    description: [
      "Composed Python scripts for detailed prompt engineering, analyzing and summarizing thousands of privacy policies to evaluate the processing capabilities of large language models within the GenAIPABench project.",
      "Built a small React-based interface connected to a Python backend to visualize policy scores and enable filtering/searching.",
    ],
    links: {
      github: "https://github.com/darshp623/dams-research-proj",
      website: "https://damslabumbc.github.io/members/",
    },
  },
  {
    title: "Tech Team Organizer",
    company: "hackUMBC",
    location: "Baltimore, Maryland · Hybrid",
    start: { year: 2024, month: 4 },
    end: { year: 2024, month: 10 },
    historicalMonths: 6,
    image: "/hackUMBC24.png",
    description: [
      "Migrated hackUMBC.tech to Next.js and reworked front-end design using React, JavaScript, and Tailwind.",
      "Streamlined user data collection by integrating a type form with AWS DynamoDB, and AWS S3, for over 500+ participants.",
      "Deployed with AWS Amplify to allow secure, seamless updates.",
    ],
    links: {
      website: "https://hackumbc.tech",
      github: "https://github.com/umbchackers/hackumbc-web",
    },
  },
  {
    title: "Technical Team Lead",
    company: "hackUMBC",
    location: "Baltimore, Maryland · Hybrid",
    start: { year: 2024, month: 10 },
    end: { year: 2025, month: 10 },
    historicalMonths: 12,
    image: "/hackumbc2025.png",
    description: [
      "Led a team of 6 to rebuild hackUMBC.tech using React, Next.js, and Tailwind, improving stability, and redesigning the UI for 600+ participants.",
      "Deployed AWS-backed registration tools (DynamoDB + S3) to handle resume storage and participant management at scale.",
      "Coordinated cross-team communication, release cycles, and version control best practices for student developers.",
    ],
    links: {
      website: "https://hackumbc.tech",
      github: "https://github.com/umbchackers/hackumbc-web",
    },
  },
  {
    title: "Software Engineer Intern",
    company: "bwtech@UMBC",
    location: "Baltimore, Maryland · On-site",
    start: { year: 2024, month: 10 },
    end: { year: 2025, month: 10 },
    historicalMonths: 12,
    image: "/bwtech.png",
    description: [
      "Built cloud-hosted infrastructure for internal and client-facing apps using AWS Amplify, S3, CloudFront, Route 53, and Digital Ocean, ensuring secure team access via IAM roles and policies.",
      "Developed an AI-assisted Raman spectroscopy processing platform for BISYN LLC, supporting classification, spectral binning, and automated workflows.",
      "Worked directly with upper leadership to support product deployment, feature testing, and cloud integration.",
    ],
    links: {
      website: "https://nexsystech.vercel.app/",
      github: "https://github.com/darshp623/NexSys-Web",
    },
  },
  {
    title: "Software Engineer",
    company: "Unison",
    location: "McLean, Virginia · Remote",
    start: { year: 2026, month: 6, day: 8 },
    end: null,
    team: "Bidscale",
    employmentType: "Full-time",
    technologies: [
      "React",
      "TypeScript",
      "GraphQL",
      "AWS Lambda",
      "Amazon DynamoDB",
      "Amazon S3",
      "Amazon Cognito",
      "Amazon EventBridge",
    ],
    image: "/unison.jpg",
    description: [
      "Independently own and deliver entire epics, taking features from implementation through completion and presenting live product demonstrations to large cross-functional audiences during sprint reviews.",
      "Develop and maintain frontend-focused, full-stack features for Bidscale using React, TypeScript, and GraphQL, contributing to user-facing functionality and backend services.",
      "Work with AWS Lambda, DynamoDB, S3, Cognito, and EventBridge to support serverless development, data storage, authentication, and event-driven workflows.",
      "Initiated an ongoing application architecture documentation effort to improve technical knowledge sharing, simplify developer onboarding, and strengthen the team’s understanding of application structure and service interactions.",
    ],
    links: {
      website: "https://unisonglobal.com",
    },
  },
];
