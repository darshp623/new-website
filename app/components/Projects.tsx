"use client";
import { useState } from "react";
import Image from "next/image";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import { projects } from "../data/projects";
import PageHeading from "./PageHeading";
type Filter = "all" | "project" | "certification";
export default function Projects() {
  const [filter, setFilter] = useState<Filter>("all");
  const items = projects.filter(
    (item) => filter === "all" || item.type === filter,
  );
  return (
    <section id="projects" className="page-shell">
      <PageHeading
        eyebrow="Selected work & learning"
        title="Projects & certifications"
        description="Web applications, cloud-backed tools, and explorations in machine learning."
      />
      <div className="project-toolbar">
        <div className="project-filters" aria-label="Filter work">
          {(["all", "project", "certification"] as const).map((value) => (
            <button
              key={value}
              onClick={() => setFilter(value)}
              aria-pressed={filter === value}
            >
              {value === "all"
                ? "All work"
                : value === "project"
                  ? "Projects"
                  : "Certifications"}
            </button>
          ))}
        </div>
        <span aria-live="polite">{items.length} entries</span>
      </div>
      <div className="project-grid">
        {items.map((item, index) => (
          <article
            className={`project-item ${item.type === "certification" ? "certification" : ""}`}
            key={item.title}
          >
            <div className="project-image">
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(min-width: 1280px) 552px, (min-width: 768px) 45vw, 90vw"
                className={
                  item.type === "certification"
                    ? "object-contain"
                    : "object-cover"
                }
              />
              <span className="project-number">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>
            <div className="project-content">
              <p className="eyebrow">
                {item.type === "project"
                  ? "Project"
                  : `${item.issuer} / ${item.date}`}
              </p>
              <h2>{item.title}</h2>
              <p className="project-description">{item.description}</p>
              {item.skills && (
                <div className="technology-list">
                  {item.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              )}
              <div className="project-links">
                {item.links?.github && (
                  <a
                    href={item.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${item.title} GitHub repository`}
                  >
                    <FiGithub /> Source code
                  </a>
                )}
                {item.links?.live && (
                  <a
                    href={item.links.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${item.title} live site`}
                  >
                    View site <FiArrowUpRight />
                  </a>
                )}
                {item.links?.verify && (
                  <a
                    href={item.links.verify}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Verify certification <FiArrowUpRight />
                  </a>
                )}
                {!item.links && (
                  <span className="text-text-secondary text-sm">
                    Private work · NDA
                  </span>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
