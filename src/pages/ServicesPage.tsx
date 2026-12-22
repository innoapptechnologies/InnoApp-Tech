import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { useState } from 'react';
import { useParams, Link } from 'wouter';
import { Reveal } from '@/components/Reveal';
import { services, packages } from '@/data/siteData';

export function ServicesPage() {
  const params = useParams();
  const [selectedStack, setSelectedStack] = useState<Record<string, number>>({});

  const activeServiceId = params?.serviceId;

  if (activeServiceId) {
    const service = services.find((s) => s.id === activeServiceId);
    if (!service) return <div className="pt-[68px]">Service not found</div>;

    const currentStack = selectedStack[activeServiceId] || 0;
    const servicePackages = packages[activeServiceId] || packages.default;

    return (
      <div className="min-h-screen bg-[#f7f8f2] pt-[68px]">
        <div className="mx-auto max-w-[1240px] px-5 py-10 sm:px-8 sm:py-14">
          <Reveal>
            <Link href="/services">
              <span className="mb-6 inline-flex cursor-pointer items-center gap-2 text-sm font-bold text-[#182039]/60 transition-colors hover:text-[#ff6d53]">
                ← Back to Services
              </span>
            </Link>
          </Reveal>

          <Reveal delay={1}>
            <div className="group relative mb-8 h-[240px] w-full overflow-hidden rounded-[24px] border border-[#182039]/10 shadow-[0_24px_48px_rgba(24,32,57,0.14)] sm:h-[320px] sm:rounded-[30px] lg:h-[380px]">
              <img
                src={service.image}
                alt={service.title}
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 animate-ultra-scale-in"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#182039]/85 via-[#182039]/55 to-[#182039]/35" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,109,83,0.18),transparent_65%)]" />
              <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
                <div className="mb-3 flex items-center gap-2.5 rounded-full border border-white/20 bg-[#182039]/60 px-4 py-1.5 font-mono-ui text-xs font-medium uppercase tracking-[.2em] text-[#d9f47b] backdrop-blur-md animate-ultra-fade-in">
                  <span className="h-2 w-2 rounded-full bg-[#ff6d53] animate-pulse" />
                  {service.number} — Service Details
                </div>
                <h1 className="font-display text-[clamp(2.1875rem,5.625vw,5.3125rem)] font-extrabold leading-[1.05] tracking-[-.05em] text-white drop-shadow-[0_6px_24px_rgba(0,0,0,0.45)] animate-ultra-fade-in-up">
                  {service.title}
                </h1>
              </div>
            </div>
          </Reveal>

          <Reveal delay={2} direction="blur">
            <p className="max-w-[760px] text-lg leading-8 text-[#182039]/75 sm:text-xl sm:leading-9 animate-ultra-blur-in">
              {service.description}
            </p>
          </Reveal>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <Reveal delay={4}>
              <div className="rounded-[20px] bg-white/70 p-6 backdrop-blur-sm sm:p-7">
                <h3 className="font-display text-xl font-extrabold tracking-[-.04em] text-[#182039] sm:text-2xl">Key Features</h3>
                <ul className="mt-5 space-y-3">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#d9f47b]">
                        <Check size={12} className="text-[#182039]" />
                      </span>
                      <span className="text-sm leading-6 text-[#182039]/75 sm:text-base">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={5}>
              <div className="rounded-[20px] bg-white/70 p-6 backdrop-blur-sm sm:p-7">
                <h3 className="font-display text-xl font-extrabold tracking-[-.04em] text-[#182039] sm:text-2xl">Benefits</h3>
                <ul className="mt-5 space-y-3">
                  {service.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#ff6d53]">
                        <ArrowRight size={12} className="text-white" />
                      </span>
                      <span className="text-sm leading-6 text-[#182039]/75 sm:text-base">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          <Reveal delay={6}>
            <div className="mt-6 rounded-[20px] bg-[#182039] p-6 text-[#f4f1eb] sm:p-7">
              <h3 className="font-display text-xl font-extrabold tracking-[-.04em] sm:text-2xl">Technology Stack</h3>
              <p className="mt-2 text-sm text-white/65 sm:text-base">Select your preferred technology stack to see tailored packages.</p>
              <div className="mt-5 flex flex-wrap gap-2.5">
                {service.stacks.map((stack, index) => (
                  <button
                    key={stack.name}
                    onClick={() => setSelectedStack((prev) => ({ ...prev, [activeServiceId]: index }))}
                    className={`rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[.1em] transition-all sm:text-sm ${
                      currentStack === index
                        ? 'bg-[#ff6d53] text-[#182039]'
                        : 'border border-white/20 text-white/75 hover:border-white/40'
                    }`}
                  >
                    {stack.name}
                  </button>
                ))}
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {service.stacks[currentStack].techs.map((tech) => (
                  <span key={tech} className="rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-medium uppercase tracking-[.1em]">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          <div className="mt-10">
            <Reveal delay={7}>
              <h2 className="font-display text-[clamp(2.1875rem,5vw,3.75rem)] font-extrabold tracking-[-.06em] text-[#182039]">
                Packages for {service.stacks[currentStack].name}
              </h2>
            </Reveal>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {servicePackages.map((pkg, index) => (
                <Reveal key={pkg.name} delay={8 + index}>
                  <article className={`relative flex min-h-[280px] flex-col rounded-[20px] p-6 sm:min-h-[300px] sm:p-7 ${
                    index === 1 ? 'price-featured' : 'soft-card'
                  }`}>
                    {index === 1 && (
                      <span className="absolute right-5 top-5 rounded-full bg-[#d9f47b] px-3 py-1 font-mono-ui text-[10px] font-bold uppercase tracking-[.13em] text-[#182039]">
                        Recommended
                      </span>
                    )}
                    <span className={`font-mono-ui text-xs uppercase tracking-[.17em] ${
                      index === 1 ? 'text-[#d9f47b]' : 'text-[#ff6d53]'
                    }`}>
                      {pkg.technologyStack}
                    </span>
                    <h3 className="mt-3 font-display text-2xl font-extrabold tracking-[-.05em] sm:text-3xl">{pkg.name}</h3>
                    <p className={`mt-2 text-sm leading-6 ${index === 1 ? 'price-muted' : 'text-[#182039]/60'}`}>
                      {pkg.description}
                    </p>
                    <div className={`mt-4 rounded-lg px-3 py-2 text-xs sm:text-sm ${
                      index === 1 ? 'bg-white/10 text-white/75' : 'bg-[#d9f47b]/30 text-[#182039]/75'
                    }`}>
                      <span className="font-bold">Scope:</span> {pkg.scope}
                    </div>
                    <ul className={`mt-4 space-y-2 border-t pt-4 text-xs sm:text-sm ${
                      index === 1 ? 'border-white/15' : 'border-[#182039]/12'
                    }`}>
                      {pkg.features.map((item) => (
                        <li key={item} className="flex items-center gap-2">
                          <Check size={12} className={index === 1 ? 'text-[#d9f47b]' : 'text-[#ff6d53]'} />
                          <span className={index === 1 ? 'text-white/85' : 'text-[#182039]/70'}>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto pt-5">
                      <a
                        href={`mailto:innoapptechnologies@gmail.com?subject=${encodeURIComponent(`${service.title} - ${pkg.name} Package`)}`}
                        className={`flex w-full items-center justify-between rounded-full px-4 py-3 text-xs font-extrabold uppercase tracking-[.12em] transition-transform hover:-translate-y-0.5 ${
                          index === 1
                            ? 'bg-[#ff6d53] text-[#182039]'
                            : 'border border-[#182039]/20 text-[#182039] hover:bg-[#182039]/5'
                        }`}
                      >
                        Get Started <ArrowUpRight size={14} />
                      </a>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Services listing
  return (
    <div className="min-h-screen bg-[#f7f8f2] pt-[68px]">
      {/* Logo Section */}
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-[1240px] px-5 py-6 sm:px-8 sm:py-8 lg:py-10">
          <Reveal>
            <div className="flex items-center gap-4 sm:gap-6">
              <img src="/assets/logo.png" alt="InnoApp Technologies" className="h-[88px] w-[88px] rounded-3xl object-contain sm:h-28 sm:w-28 lg:h-32 lg:w-32" />
              <div>
                <h1 className="font-display text-[clamp(2.5rem,5.625vw,4rem)] font-extrabold leading-tight tracking-[-.06em] text-[#182039]">
                  Services
                </h1>
                <p className="mt-2 text-sm font-semibold text-[#ff6d53] uppercase tracking-[.15em]">What we build for you</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>


      <section className="mx-auto max-w-[1240px] px-5 pb-10 sm:px-8 sm:pb-14">
        {/* Services Grid */}
        <div className="mb-14 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
          {services.map((service, index) => (
            <Reveal key={service.id} delay={(index % 4) + 1} direction="scale" className="h-full">
              <Link href={`/services/${service.id}`} className="block h-full">
                <article
                  className="card-depth group relative flex h-full min-h-[225px] w-full cursor-pointer flex-col justify-between overflow-hidden rounded-[18px] p-2.5 transition-all duration-500 sm:min-h-[255px] sm:rounded-[20px] sm:p-5"
                  style={{
                    backgroundImage: `linear-gradient(180deg, rgba(24, 32, 57, 0.12), rgba(24, 32, 57, 0.58)), url('${service.image}')`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                  }}
                >
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.2),transparent_32%)]" />
                  <div className="relative z-10 flex h-full flex-col justify-between gap-4">
                    <div className="flex items-center justify-between gap-2">
                      <div className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-[#182039]/90 text-[#d9f47b] backdrop-blur-sm transition-all duration-300 group-hover:rotate-12 group-hover:scale-110 sm:h-10 sm:w-10">
                        <span className="font-mono-ui text-[10px] sm:text-xs font-bold">{service.number}</span>
                      </div>
                      <span className="shrink-0 rounded-full bg-[#182039]/60 px-2 py-0.5 font-mono-ui text-[10px] sm:text-xs font-semibold text-white/95 backdrop-blur-sm">
                        {service.number}
                      </span>
                    </div>
                    <div className="mt-auto w-full min-w-0 overflow-hidden rounded-[12px] border border-white/15 bg-[#182039]/60 p-2.5 backdrop-blur-md sm:rounded-[16px] sm:p-3.5">
                      <div className="flex items-start justify-between gap-1.5 min-w-0">
                        <h3 className="min-w-0 flex-1 font-display text-[13px] font-extrabold leading-snug tracking-[-.02em] text-white break-words sm:text-lg">
                          {service.title}
                        </h3>
                        <ArrowUpRight size={14} className="mt-0.5 shrink-0 text-[#d9f47b] opacity-85 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100 sm:h-4 sm:w-4" />
                      </div>
                      <p className="mt-1 text-[11px] leading-4 text-white/90 line-clamp-2 break-words sm:mt-1.5 sm:text-xs sm:leading-5">
                        {service.copy}
                      </p>
                    </div>
                  </div>
                </article>
              </Link>
            </Reveal>
          ))}
        </div>

        {/* Work Process */}
        <Reveal>
          <div className="mb-8 sm:mb-10">
            <div className="mb-2 flex items-center gap-2 font-mono-ui text-xs font-semibold uppercase tracking-[.2em] text-[#ff6d53] sm:text-sm">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff6d53]" /> Our Process
            </div>
            <h2 className="font-display text-[clamp(1.75rem,4vw,3.4375rem)] font-extrabold leading-[1.05] tracking-[-.05em] text-[#182039]">
              How we bring your ideas to life
            </h2>
          </div>
        </Reveal>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 sm:gap-5">
          {[
            { step: '01', title: 'Discovery & Research', desc: 'Understanding your vision, gathering requirements, and analyzing the market landscape' },
            { step: '02', title: 'Strategic Planning', desc: 'Crafting a roadmap with clear milestones, timelines, and resource allocation' },
            { step: '03', title: 'Creative Design', desc: 'Designing intuitive interfaces and experiences that captivate and engage users' },
            { step: '04', title: 'Development', desc: 'Building robust solutions with clean code and cutting-edge technologies' },
            { step: '05', title: 'Quality Testing', desc: 'Rigorous testing to ensure performance, security, and seamless functionality' },
            { step: '06', title: 'Launch & Beyond', desc: 'Deploying to production with ongoing support and continuous optimization' },
          ].map((process, index) => (
            <Reveal key={process.step} delay={(index % 3) + 1} className="h-full">
              <div className="soft-card flex h-full flex-col justify-start overflow-hidden rounded-[20px] p-5 sm:p-6">
                <span className="font-mono-ui text-xs font-bold tracking-[.12em] text-[#ff6d53]">
                  {process.step}
                </span>
                <h3 className="mt-2.5 font-display text-lg font-extrabold leading-snug tracking-[-.04em] text-[#182039] sm:text-xl break-words">
                  {process.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#182039]/65 break-words">
                  {process.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
