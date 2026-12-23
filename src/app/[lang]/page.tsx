import Image from "next/image";
import { notFound } from "next/navigation";
import { ProjectCard } from "@/components/project-card";
import { ButtonLink, Section, Tag, TextLink } from "@/components/ui";
import { certifications } from "@/content/certifications";
import { experience } from "@/content/experience";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { research } from "@/content/research";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);

  return (
    <>
      {/* Hero */}
      <section id="home" className="mx-auto grid max-w-6xl scroll-mt-8 items-center gap-12 px-6 pb-24 pt-8 md:grid-cols-[minmax(0,1fr)_auto] md:pt-16">
        <div className="flex flex-col gap-5">
          <p className="text-xs uppercase tracking-[0.08em] text-muted">{t.hero.eyebrow}</p>
          <h1 className="text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl">
            {t.hero.titleStart}
            <br />
            <span className="font-serif font-normal italic text-accent">{t.hero.titleAccent}</span>
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-muted">{t.hero.intro}</p>
          <div className="mt-2 flex flex-wrap gap-3">
            <ButtonLink href="#projects">{t.hero.ctaProjects}</ButtonLink>
            <ButtonLink variant="secondary" href={profile.cv[lang]} target="_blank" rel="noreferrer">
              {t.hero.ctaCv}
            </ButtonLink>
          </div>
        </div>
        {profile.photo && (
          // The whole photo in an oval frame with an orange border. rounded-[50%] turns the
          // tall rectangle into an oval. The width sets the size: 260px on phones, 340px on large screens.
          <div className="mx-auto w-[min(260px,75vw)] rounded-[50%] border-[6px] border-accent p-2 md:w-[300px] lg:w-[340px]">
            <Image
              src={profile.photo.src}
              alt={profile.photo.alt[lang]}
              preload
              placeholder="blur"
              sizes="(min-width: 1024px) 340px, (min-width: 768px) 300px, 260px"
              className="w-full rounded-[50%]"
            />
          </div>
        )}
      </section>

      <Section id="projects" title={t.projects.title} intro={t.projects.intro}>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <li key={project.slug}>
              <ProjectCard project={project} lang={lang} t={t} />
            </li>
          ))}
        </ul>
      </Section>

      {research.length > 0 && (
        <Section id="research" title={t.research.title} intro={t.research.intro}>
          <ol className="flex flex-col">
            {research.map((paper) => (
              <li
                key={paper.title}
                className="grid gap-2 border-t border-line py-8 first:border-t-0 first:pt-0 md:grid-cols-[220px_minmax(0,1fr)] md:gap-10"
              >
                <div className="text-sm text-muted">
                  <p className="font-semibold text-ink">{paper.role[lang]}</p>
                  {(paper.year || paper.status) && (
                    <p className="mt-1">
                      {[paper.year, paper.status && t.research.status[paper.status]].filter(Boolean).join(" · ")}
                    </p>
                  )}
                </div>
                <div>
                  <h3 className="max-w-3xl text-xl font-bold leading-snug tracking-tight">{paper.title}</h3>
                  {(paper.coauthors || paper.venue) && (
                    <p className="mt-1 text-sm text-muted">
                      {paper.coauthors && `${t.research.with} ${paper.coauthors}`}
                      {paper.coauthors && paper.venue && " · "}
                      {paper.venue && <span className="italic">{paper.venue}</span>}
                    </p>
                  )}
                  <p className="mt-3 max-w-2xl leading-relaxed text-muted">{paper.summary[lang]}</p>
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {paper.methods.map((m) => {
                      const label = typeof m === "string" ? m : m[lang];
                      return <Tag key={label}>{label}</Tag>;
                    })}
                  </ul>
                  {paper.url && (
                    <p className="mt-4 text-sm">
                      <TextLink href={paper.url} target="_blank" rel="noreferrer">
                        {t.research.read} ↗
                      </TextLink>
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </Section>
      )}

      {experience.length > 0 && (
        <Section id="experience" title={t.experience.title}>
          <ol className="flex flex-col">
            {experience.map((job) => (
              <li
                key={`${job.organization}-${job.period.en}`}
                className="grid gap-2 border-t border-line py-8 first:border-t-0 first:pt-0 md:grid-cols-[220px_minmax(0,1fr)] md:gap-10"
              >
                <div className="text-sm text-muted">
                  <p className="font-semibold text-ink">{job.period[lang]}</p>
                  <p className="mt-1">{job.location[lang]}</p>
                </div>
                <div>
                  <h3 className="text-xl font-bold tracking-tight">
                    {job.role[lang]} <span className="font-normal text-muted">· {job.organization}</span>
                  </h3>
                  <ul className="mt-3 flex max-w-2xl list-disc flex-col gap-2 pl-5 leading-relaxed text-muted marker:text-accent">
                    {job.points.map((point) => (
                      <li key={point.en}>{point[lang]}</li>
                    ))}
                  </ul>
                  {job.certificate && (
                    <p className="mt-4 text-sm">
                      <TextLink href={job.certificate} target="_blank" rel="noreferrer">
                        {t.certifications.view} ↗
                      </TextLink>
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </Section>
      )}

      {certifications.length > 0 && (
        <Section id="certifications" title={t.certifications.title}>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {certifications.map((cert) => (
              <li
                key={`${cert.title}-${cert.year}`}
                className="flex flex-col gap-2 rounded-2xl border border-line bg-cream-light p-6"
              >
                <h3 className="text-lg font-bold leading-snug tracking-tight">{cert.title}</h3>
                <p className="text-sm text-muted">
                  {cert.issuer} · {cert.year}
                </p>
                {cert.url && (
                  <p className="mt-auto pt-2 text-sm">
                    <TextLink href={cert.url} target="_blank" rel="noreferrer">
                      {t.certifications.view} ↗
                    </TextLink>
                  </p>
                )}
              </li>
            ))}
          </ul>
        </Section>
      )}

      <Section id="about" title={t.about.title}>
        <div className="grid gap-12 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <div className="flex max-w-2xl flex-col gap-4 text-lg leading-relaxed">
            {profile.about.map((paragraph) => (
              <p key={paragraph.en}>{paragraph[lang]}</p>
            ))}
          </div>
          <dl className="flex flex-col gap-6">
            <div>
              <dt className="text-xs uppercase tracking-[0.08em] text-muted">{t.about.education}</dt>
              {profile.education.map((e) => (
                <dd key={e.school} className="mt-1">
                  <span className="font-semibold">{e.degree[lang]}</span>
                  <br />
                  <span className="text-muted">{e.school}</span>
                  <br />
                  <span className="text-muted">
                    {e.years}
                    {e.detail && ` · ${e.detail[lang]}`}
                  </span>
                </dd>
              ))}
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.08em] text-muted">{t.about.location}</dt>
              <dd className="mt-1">{profile.location[lang]}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.08em] text-muted">{t.about.languages}</dt>
              {profile.languages.map((l) => (
                <dd key={l.name.en} className="mt-1">
                  {l.name[lang]} <span className="text-muted">· {l.level[lang]}</span>
                </dd>
              ))}
            </div>
          </dl>
        </div>

        <h3 className="mt-16 text-xl font-bold tracking-tight">{t.about.skills}</h3>
        <div className="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {profile.skills.map((s) => (
            <div key={s.group.en}>
              <p className="mb-3 font-semibold">{s.group[lang]}</p>
              <ul className="flex flex-wrap gap-1.5">
                {s.items.map((item) => {
                  const label = typeof item === "string" ? item : item[lang];
                  return <Tag key={label}>{label}</Tag>;
                })}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section id="contact" title={t.contact.title} intro={t.contact.body}>
        <div className="flex flex-wrap gap-3">
          <ButtonLink href={`mailto:${profile.email}`}>{t.contact.email}</ButtonLink>
          <ButtonLink variant="secondary" href={profile.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </ButtonLink>
          <ButtonLink variant="secondary" href={profile.github} target="_blank" rel="noreferrer">
            GitHub
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
