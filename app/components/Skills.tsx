import type { IconType } from "react-icons";
import { FiCode, FiLayout, FiCloud, FiDatabase, FiTool } from "react-icons/fi";
import PageHeading from "./PageHeading";
const categories: {
  title: string;
  description: string;
  icon: IconType;
  items: string[];
}[] = [
  {
    title: "Frontend",
    description: "Interfaces and web experiences",
    icon: FiLayout,
    items: [
      "React",
      "TypeScript",
      "JavaScript",
      "Next.js",
      "HTML/CSS",
      "Tailwind CSS",
      "React Native",
    ],
  },
  {
    title: "Backend & data",
    description: "Services, APIs, and persistence",
    icon: FiDatabase,
    items: ["GraphQL", "Python", "C#", ".NET", "MySQL", "Amazon DynamoDB"],
  },
  {
    title: "Cloud & infrastructure",
    description: "Serverless applications and deployment",
    icon: FiCloud,
    items: [
      "AWS Cloud",
      "AWS Lambda",
      "Amazon S3",
      "Amazon Cognito",
      "Amazon EventBridge",
      "CloudFlare",
      "Digital Ocean",
    ],
  },
  {
    title: "Languages & tooling",
    description: "Supporting the development workflow",
    icon: FiTool,
    items: ["C++", "Git", "Docker", "Resend"],
  },
];
export default function Skills() {
  return (
    <section className="page-shell" id="skills">
      <PageHeading
        eyebrow="Technical toolkit"
        title="Skills & technologies"
        description="The tools I use across frontend development, backend services, and cloud infrastructure."
      />
      <div className="skills-intro">
        <FiCode aria-hidden="true" />
        <p>
          My current work centers on{" "}
          <strong>React, TypeScript, and GraphQL</strong>, supported by
          serverless AWS services.
        </p>
      </div>
      <div className="skill-categories">
        {categories.map(({ title, description, icon: Icon, items }) => (
          <div key={title} className="skill-category">
            <div className="skill-category-heading">
              <Icon aria-hidden="true" />
            </div>
            <h2>{title}</h2>
            <p>{description}</p>
            <ul>
              {items.map((name) => (
                <li key={name}>
                  <span aria-hidden="true" />
                  {name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
