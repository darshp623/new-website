import Link from "next/link";
import Image from "next/image";
import {
  FiArrowDown,
  FiArrowUpRight,
  FiGithub,
  FiLinkedin,
} from "react-icons/fi";

export default function Hero() {
  return (
    <section className="hero page-shell">
      <div className="hero-main">
        <div className="hero-portrait">
          <div className="portrait-frame">
            <Image
              src="/darsh_pfp.png"
              alt="Darsh Patel"
              fill
              sizes="(max-width: 600px) 160px, 200px"
              className="object-cover"
              preload
            />
          </div>
        </div>
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="status-dot" /> Unison · Bidscale team
          </p>
          <h1>
            Darsh <span>Patel</span>
          </h1>
          <p className="hero-role">Software Engineer</p>
          <p className="hero-intro">
            I build frontend-focused, full-stack features with React,
            TypeScript, GraphQL, and AWS. Currently working remotely on the
            Bidscale team at Unison.
          </p>
          <div className="hero-actions">
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-special"
            >
              Download CV <FiArrowDown />
            </a>
            <Link href="/contact" className="btn-outline">
              Get in touch <FiArrowUpRight />
            </Link>
          </div>
          <div className="hero-socials">
            <a
              href="https://github.com/darshp623/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FiGithub /> GitHub <FiArrowUpRight />
            </a>
            <a
              href="https://www.linkedin.com/in/darshp623/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FiLinkedin /> LinkedIn <FiArrowUpRight />
            </a>
          </div>
          <Link className="hero-experience" href="/experience">
            Explore my experience <FiArrowUpRight />
          </Link>
        </div>
      </div>
    </section>
  );
}
