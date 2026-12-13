"use client";
import { useState } from "react";
import Image from "next/image";
import { FiArrowUpRight, FiGithub, FiMapPin } from "react-icons/fi";
import { experiences } from "../data/experience";
import { formatEmploymentPeriod, isActiveEmployment } from "../lib/employment";
import { useCurrentDate } from "../lib/use-current-date";
import PageHeading from "./PageHeading";

const roles = [...experiences].sort(
  (a, b) =>
    b.start.year - a.start.year ||
    b.start.month - a.start.month ||
    (b.start.day ?? 0) - (a.start.day ?? 0),
);
export default function Experience() {
  const [selected, setSelected] = useState(() =>
    Math.max(0, roles.findIndex(isActiveEmployment)),
  );
  const today = useCurrentDate();
  const role = roles[selected];
  return (
    <section className="page-shell" id="experience">
      <PageHeading
        eyebrow="Professional journey"
        title="Experience"
        description="From research and student-led teams to building software at Unison."
      />
      <div className="experience-layout">
        <nav className="experience-nav" aria-label="Select a role">
          {roles.map((item, index) => (
            <button
              key={`${item.company}-${item.title}`}
              className={`role-button ${selected === index ? "selected" : ""}`}
              aria-pressed={selected === index}
              aria-controls="role-details"
              onClick={() => setSelected(index)}
            >
              <span className="role-company">
                {item.company}
                {isActiveEmployment(item) && (
                  <span className="current-label">Current</span>
                )}
              </span>
              <span className="role-title">{item.title}</span>
              <span className="role-period">
                {formatEmploymentPeriod(item, today)}
              </span>
            </button>
          ))}
        </nav>
        <article
          key={selected}
          id="role-details"
          className="role-details"
          aria-label={`${role.title} at ${role.company}`}
        >
          <div className="role-heading">
            <div>
              <p className="eyebrow">
                {role.employmentType ?? "Experience"}
                {role.team && ` / ${role.team} team`}
              </p>
              <h2>{role.title}</h2>
              <p className="company-name">{role.company}</p>
            </div>
            <div className="company-logo">
              <Image
                src={role.image}
                alt={`${role.company} logo`}
                fill
                sizes="72px"
                className="object-contain"
              />
            </div>
          </div>
          <div className="role-meta">
            <p>{formatEmploymentPeriod(role, today)}</p>
            <p>
              <FiMapPin aria-hidden="true" />
              {role.location}
            </p>
          </div>
          <ul className="responsibilities">
            {role.description.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          {role.technologies && (
            <div className="technology-list" aria-label="Technologies">
              {role.technologies.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>
          )}
          <div className="role-links">
            {role.links.website && (
              <a
                href={role.links.website}
                target="_blank"
                rel="noopener noreferrer"
              >
                Company website <FiArrowUpRight />
              </a>
            )}
            {role.links.github && (
              <a
                href={role.links.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FiGithub /> Repository
              </a>
            )}
          </div>
        </article>
      </div>
    </section>
  );
}
