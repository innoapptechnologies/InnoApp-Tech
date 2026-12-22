import { ArrowRight, ArrowUpRight, ExternalLink, Globe } from 'lucide-react';
import { useParams, Link } from 'wouter';
import { Reveal } from '@/components/Reveal';
import { projects, clients } from '@/data/siteData';

function getMonogram(name: string) {
  return name
    .split(' ')
    .map((word) => word[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

export function WorkPage() {
  const params = useParams();
  const activeProjectId = params?.projectId;

  if (activeProjectId) {
    const project = projects.find((p) => p.id === activeProjectId);
    const client = clients.find((c) => c.id === activeProjectId);

    if (!project) {
      return (
        <div className="pt-[68px] text-center py-20 font-display text-2xl">
          Project not found
        </div>
      );
    }

    return (
      <div className="min-h-screen bg-[#f7f8f2] pt-[68px]">
        <div className="mx-auto max-w-[1240px] px-5 py-10 sm:px-8 sm:py-14">
          <Reveal>
            <Link href="/work">
              <span className="mb-6 inline-flex cursor-pointer items-center gap-2 text-sm font-bold text-[#182039]/60 transition-colors hover:text-[#ff6d53]">
                ← Back to Work
              </span>
            </Link>
          </Reveal>

          {/* Hero Banner with Company Name & Service Provided */}
          <Reveal delay={1}>
            <div className="group relative mb-8 h-[240px] w-full overflow-hidden rounded-[24px] border border-[#182039]/10 shadow-[0_24px_48px_rgba(24,32,57,0.14)] sm:h-[320px] sm:rounded-[30px] lg:h-[380px]">
              <img
                src={project.image}
                alt={project.name}
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 animate-ultra-scale-in"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#182039]/85 via-[#182039]/55 to-[#182039]/35" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,109,83,0.18),transparent_65%)]" />
              <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
                <div className="mb-3 flex items-center gap-2.5 rounded-full border border-white/20 bg-[#182039]/60 px-4 py-1.5 font-mono-ui text-xs font-medium uppercase tracking-[.2em] text-[#d9f47b] backdrop-blur-md animate-ultra-fade-in">
                  <span className="h-2 w-2 rounded-full bg-[#ff6d53] animate-pulse" />
                  {project.number} — {project.serviceProvided}
                </div>
                <h1 className="font-display text-[clamp(2.3125rem,6vw,5.3125rem)] font-extrabold leading-[1.05] tracking-[-.05em] text-white drop-shadow-[0_6px_24px_rgba(0,0,0,0.45)] animate-ultra-fade-in-up">
                  {project.name}
                </h1>
              </div>
            </div>
          </Reveal>

          {/* Client & Domain Header Bar */}
          <Reveal delay={2}>
            <div className="flex flex-col justify-between gap-4 rounded-[22px] border border-[#182039]/10 bg-white/80 p-6 backdrop-blur-sm sm:flex-row sm:items-center">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-[#182039]/10 bg-white p-2 shadow-sm">
                  {project.logo ? (
                    <img
                      src={project.logo}
                      alt={`${project.name} Logo`}
                      className="max-h-full max-w-full object-contain"
                    />
                  ) : (
                    <span className="font-display text-xl font-extrabold text-[#182039]">
                      {getMonogram(project.name)}
                    </span>
                  )}
                </div>
                <div>
                  <span className="font-mono-ui text-xs font-semibold uppercase tracking-[.16em] text-[#ff6d53]">
                    Service Provided
                  </span>
                  <h2 className="font-display text-xl font-extrabold tracking-[-.04em] text-[#182039] sm:text-2xl">
                    {project.serviceProvided}
                  </h2>
                </div>
              </div>

              {project.link ? (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#182039] px-5 py-3 font-mono-ui text-xs font-bold uppercase tracking-[.12em] text-[#d9f47b] transition-all hover:bg-[#ff6d53] hover:text-[#182039]"
                >
                  <Globe size={14} />
                  {project.link.replace('https://', '')}
                  <ExternalLink size={14} />
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 rounded-full bg-[#182039]/10 px-4 py-2.5 font-mono-ui text-xs font-bold uppercase tracking-[.12em] text-[#182039]/70">
                  <Globe size={14} />
                  Client Delivery
                </span>
              )}
            </div>
          </Reveal>

          {/* Project Overview & Client Information */}
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <Reveal delay={3}>
              <div className="h-full rounded-[22px] border border-[#182039]/10 bg-white/80 p-6 backdrop-blur-sm sm:p-8">
                <span className="font-mono-ui text-xs font-semibold uppercase tracking-[.18em] text-[#ff6d53]">
                  Project Details
                </span>
                <h3 className="mt-2 font-display text-xl font-extrabold tracking-[-.04em] text-[#182039] sm:text-2xl">
                  What We Delivered
                </h3>
                <p className="mt-4 text-base leading-7 text-[#182039]/75 sm:text-lg sm:leading-8">
                  {project.description}
                </p>
              </div>
            </Reveal>

            <Reveal delay={4}>
              <div className="h-full rounded-[22px] border border-[#182039]/10 bg-white/80 p-6 backdrop-blur-sm sm:p-8">
                <span className="font-mono-ui text-xs font-semibold uppercase tracking-[.18em] text-[#ff6d53]">
                  Client Info
                </span>
                <h3 className="mt-2 font-display text-xl font-extrabold tracking-[-.04em] text-[#182039] sm:text-2xl">
                  About {project.name}
                </h3>
                <p className="mt-4 text-base leading-7 text-[#182039]/75 sm:text-lg sm:leading-8">
                  {project.clientInfo || client?.description}
                </p>
                {project.link && (
                  <div className="mt-5 border-t border-[#182039]/10 pt-4">
                    <span className="font-mono-ui text-xs uppercase tracking-[.14em] text-[#182039]/55">
                      Domain Link
                    </span>
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 flex items-center gap-2 font-display text-base font-bold text-[#ff6d53] hover:underline sm:text-lg"
                    >
                      {project.link} <ExternalLink size={16} />
                    </a>
                  </div>
                )}
              </div>
            </Reveal>
          </div>

          {/* Technologies / Stack */}
          <Reveal delay={5}>
            <div className="mt-6 rounded-[22px] border border-[#182039]/10 bg-white/80 p-6 shadow-sm backdrop-blur-sm sm:p-8">
              <h3 className="font-display text-xl font-extrabold tracking-[-.04em] text-[#182039] sm:text-2xl">
                Technologies & Stack Used
              </h3>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[#182039]/10 bg-[#182039]/5 px-4 py-2 text-xs font-semibold text-[#182039]/80 sm:text-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Actions */}
          <Reveal delay={6}>
            <div className="mt-8 flex flex-wrap gap-4">
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#ff6d53] px-6 py-3.5 text-xs font-extrabold uppercase tracking-[.14em] text-[#182039] transition-all hover:-translate-y-1 hover:shadow-lg sm:text-sm"
                >
                  Visit Live Website ({project.link.replace('https://', '')}) <ExternalLink size={15} />
                </a>
              )}
              <a
                href={`mailto:innoapptechnologies@gmail.com?subject=${encodeURIComponent(`Project Enquiry - Similar to ${project.name}`)}`}
                className="inline-flex items-center gap-2 rounded-full border-2 border-[#182039] px-6 py-3.5 text-xs font-extrabold uppercase tracking-[.14em] text-[#182039] transition-all hover:-translate-y-1 hover:bg-[#182039] hover:text-[#f4f1eb] sm:text-sm"
              >
                Start a similar project <ArrowRight size={15} />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    );
  }

  // Work listing page
  return (
    <div className="min-h-screen bg-[#f7f8f2] pt-[68px]">
      {/* Header Section */}
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-[1240px] px-5 py-8 sm:px-8 sm:py-12">
          <Reveal>
            <div className="flex items-center gap-4 sm:gap-6">
              <img
                src="/assets/logo.png"
                alt="InnoApp Technologies"
                className="h-20 w-20 rounded-3xl object-contain sm:h-28 sm:w-28 lg:h-32 lg:w-32"
              />
              <div>
                <h1 className="font-display text-[clamp(2.5rem,5.625vw,4rem)] font-extrabold leading-tight tracking-[-.06em] text-[#182039]">
                  Our Work & Clients
                </h1>
                <p className="mt-2 text-xs font-semibold uppercase tracking-[.15em] text-[#ff6d53] sm:text-sm">
                  Projects & brand identities that define us
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Work Containers Grid (styled like Services containers) */}
      <section className="mx-auto max-w-[1240px] px-5 pb-10 sm:px-8 sm:pb-14">
        <Reveal>
          <div className="mb-8 sm:mb-10">
            <div className="mb-2 flex items-center gap-2 font-mono-ui text-xs font-semibold uppercase tracking-[.2em] text-[#ff6d53] sm:text-sm">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff6d53]" /> Client Portfolio
            </div>
            <h2 className="font-display text-[clamp(1.5625rem,3.375vw,2.9375rem)] font-extrabold leading-[1.05] tracking-[-.05em] text-[#182039]">
              Click any project to explore client details & links
            </h2>
          </div>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {projects.map((project, index) => (
            <Reveal key={project.id} delay={(index % 4) + 1} direction="scale">
              <Link href={`/work/${project.id}`}>
                <article className="card-depth group relative flex min-h-[240px] cursor-pointer flex-col overflow-hidden rounded-[22px] bg-[#182039] p-5 transition-all duration-500 sm:min-h-[260px] sm:p-6">
                  {project.logo && (
                    <img
                      src={project.logo}
                      alt={`${project.name} logo`}
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#182039]/90 via-[#182039]/45 to-[#182039]/25" />
                  <div className="relative z-10 flex h-full flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <div className="grid h-10 w-10 place-items-center rounded-xl bg-[#182039] text-[#d9f47b] transition-all duration-300 group-hover:rotate-12 group-hover:scale-110">
                        <span className="font-mono-ui text-xs font-bold">{project.number}</span>
                      </div>
                      {project.link && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#182039]/75 px-2.5 py-1 font-mono-ui text-[10px] font-semibold text-[#d9f47b] backdrop-blur-sm">
                          <Globe size={10} />
                          {project.link.replace('https://www.', '').replace('https://', '')}
                        </span>
                      )}
                    </div>

                    <div className="mt-auto">
                      <span className="font-mono-ui text-[11px] font-semibold uppercase tracking-[.14em] text-[#d9f47b]">
                        {project.serviceProvided}
                      </span>
                      <div className="mt-1 flex items-end justify-between gap-2">
                        <h3 className="font-display text-xl font-extrabold tracking-[-.04em] text-white sm:text-2xl">
                          {project.name}
                        </h3>
                        <ArrowUpRight
                          size={18}
                          className="shrink-0 text-white opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100"
                        />
                      </div>
                      <p className="mt-2 line-clamp-2 text-xs leading-5 text-white/90 sm:text-sm">
                        {project.description}
                      </p>
                    </div>
                  </div>
                </article>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Featured Clients Directory */}
      <section className="mx-auto max-w-[1240px] px-5 pb-14 sm:px-8">
        <Reveal>
          <div className="rounded-[22px] border border-[#182039]/10 bg-white/90 p-6 shadow-sm sm:p-8">
            <div className="mb-5 flex items-center justify-between">
              <span className="font-mono-ui text-xs font-semibold uppercase tracking-[.18em] text-[#ff6d53]">
                Featured Clients
              </span>
              <span className="font-mono-ui text-xs text-[#182039]/55">
                Official Clients & Services
              </span>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {clients.map((client) => (
                <Link key={client.id} href={`/work/${client.id}`}>
                  <div className="group flex cursor-pointer items-center justify-between rounded-xl border border-[#182039]/10 p-4 transition-all hover:border-[#ff6d53]/40 hover:bg-[#182039]/5">
                    <div className="flex items-center gap-3.5">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-[#182039]/10 bg-white p-1.5 shadow-sm">
                        {client.logo ? (
                          <img
                            src={client.logo}
                            alt={`${client.name} logo`}
                            className="max-h-full max-w-full object-contain"
                          />
                        ) : (
                          <span className="font-display text-base font-extrabold text-[#182039]">
                            {getMonogram(client.name)}
                          </span>
                        )}
                      </div>
                      <div>
                        <h4 className="font-display text-base font-bold text-[#182039]">
                          {client.name}
                        </h4>
                        <span className="block text-xs font-medium text-[#ff6d53]">
                          {client.category}
                        </span>
                        {client.website && (
                          <span className="text-xs text-[#182039]/60">
                            {client.website.replace('https://', '')}
                          </span>
                        )}
                      </div>
                    </div>
                    <ArrowUpRight
                      size={18}
                      className="text-[#ff6d53] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
