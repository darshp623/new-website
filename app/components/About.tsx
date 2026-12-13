import Image from "next/image";
import Link from "next/link";
import { FiArrowUpRight, FiBookOpen, FiAward } from "react-icons/fi";
import PageHeading from "./PageHeading";

export default function About() {
  return (
    <section className="page-shell" id="about">
      <PageHeading
        eyebrow="A little background"
        title="About me"
        description="My work, education, and interests in software engineering"
      />
      <div className="about-layout">
        <div className="about-photo">
          <Image
            src="/darsh.jpg"
            alt="Darsh Patel"
            fill
            sizes="(min-width: 901px) 360px, (min-width: 601px) 320px, 85vw"
            className="object-cover"
            preload
          />
        </div>
        <div className="about-copy">
          <h2>Frontend-focused, full-stack engineering</h2>
          <p>
            I’m a full-time, remote Software Engineer at Unison on the Bidscale
            team. My primary focus is frontend development, with additional
            backend responsibilities. I build features using React, TypeScript,
            and GraphQL, and work with AWS services to support the application.
          </p>
          <p>
            I independently deliver epics and present live product
            demonstrations during sprint reviews. I’ve also started an ongoing
            architecture documentation initiative to support knowledge sharing
            and developer onboarding.
          </p>
          <p>
            I enjoy building impactful web and software experiences, bringing
            together my interests in interfaces, cloud development, and AI.
          </p>
          <Link className="text-action" href="/experience">
            Explore my experience <FiArrowUpRight />
          </Link>
        </div>
      </div>
      <div className="about-facts">
        <div>
          <FiBookOpen aria-hidden="true" />
          <div>
            <p className="eyebrow">Education</p>
            <h3>B.S. Computer Science</h3>
            <p>University of Maryland, Baltimore County</p>
            <p>AI / Machine Learning track · Cum Laude</p>
          </div>
        </div>
        <div>
          <FiAward aria-hidden="true" />
          <div>
            <p className="eyebrow">Certification</p>
            <h3>AWS Certified Cloud Practitioner</h3>
            <p>A foundation in cloud services and infrastructure</p>
          </div>
        </div>
      </div>
    </section>
  );
}
