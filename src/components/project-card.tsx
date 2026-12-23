import type { Project } from "@/content/projects";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { Tag, TextLink } from "./ui";

type Props = { project: Project; lang: Locale; t: Dictionary; featured?: boolean };

export function ProjectCard({ project, lang, t, featured = false }: Props) {
  return (
    <article className="flex h-full flex-col gap-4 rounded-2xl border border-line bg-cream-light p-6">
      {featured ? (
        <>
          <p className="text-xs uppercase tracking-[0.08em] text-muted">{t.hero.featured}</p>
          <TrendLine />
        </>
      ) : (
        project.year && <p className="text-sm text-muted">{project.year}</p>
      )}
      <h3 className="text-xl font-bold tracking-tight">{project.title[lang]}</h3>
      <p className="leading-relaxed text-muted">{project.summary[lang]}</p>
      <ul className="flex flex-wrap gap-1.5">
        {project.tags.map((tag) => (
          <Tag key={tag}>{tag}</Tag>
        ))}
      </ul>
      {(project.github || project.demo) && (
        <div className="mt-auto flex gap-5 pt-2 text-sm">
          {project.github && (
            <TextLink href={project.github} target="_blank" rel="noreferrer">
              {t.projects.code} ↗
            </TextLink>
          )}
          {project.demo && (
            <TextLink href={project.demo} target="_blank" rel="noreferrer">
              {t.projects.demo} ↗
            </TextLink>
          )}
        </div>
      )}
    </article>
  );
}

// Decorative rising line, as in the design.
function TrendLine() {
  return (
    <svg viewBox="0 0 260 100" className="h-auto w-full" aria-hidden="true">
      {[25, 50, 75].map((y) => (
        <line key={y} x1="0" y1={y} x2="260" y2={y} className="stroke-line" strokeWidth="1" />
      ))}
      <polyline
        points="0,88 40,80 80,70 120,62 160,40 200,34 240,18 256,14"
        fill="none"
        className="stroke-accent"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="256" cy="14" r="4" className="fill-accent" />
    </svg>
  );
}
