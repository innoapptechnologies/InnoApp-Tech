import { ArrowRight, ArrowUpRight, Sparkles, Play, ExternalLink } from 'lucide-react';
import { Link } from 'wouter';
import { Reveal } from '@/components/Reveal';
import { services, clients } from '@/data/siteData';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutPreview />
      <ServicesPreview />
      <ClientsSection />
      <PackagesPreview />
      <InternshipsPreview />
      <ContactCTA />
    </>
  );
}

export function HeroSection() {
  return (
    <section id="top" className="relative flex min-h-[100svh] flex-col overflow-hidden pt-[72px] pb-0 sm:pt-20 sm:pb-5 lg:pt-[88px] lg:pb-8">
      <div className="hero-grid pointer-events-none absolute inset-x-0 top-0 h-[350px] opacity-60 sm:h-[450px] lg:h-[550px]" />
      <div className="mx-auto grid w-full max-w-[1240px] flex-1 content-center items-center gap-6 px-4 py-4 sm:gap-6 sm:px-6 sm:py-0 sm:grid-cols-[1.05fr_.95fr] md:gap-8 lg:gap-8 lg:px-8 xl:gap-14">
        <div className="relative z-10 min-w-0 text-center sm:text-left sm:pl-6 md:pl-8 lg:translate-x-12 lg:pl-0 xl:translate-x-20">
          <Reveal>
            <div className="hero-eyebrow mb-3 flex items-center justify-center gap-2.5 font-mono-ui text-xs sm:mb-5 sm:justify-start sm:text-sm font-semibold uppercase tracking-[.16em] text-[#ff6d53]">
              <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#ff6d53]" /> Independent software studio
            </div>
          </Reveal>
          <Reveal delay={1}>
            <h1 className="relative mx-auto w-full max-w-[480px] font-display text-[clamp(1.85rem,8.5vw,2.65rem)] font-extrabold leading-[.96] tracking-[-.05em] text-[#182039] sm:mx-0 sm:max-w-[560px] sm:text-[clamp(2.1rem,4.4vw,2.85rem)] md:text-[clamp(2.5rem,4.8vw,3.35rem)] lg:text-[clamp(3.25rem,5vw,5.625rem)] animate-ultra-fade-in-up">
              WHEN YOUR<br /><span className="text-[#ff6d53]">APPLICATION</span><br />MEETS OUR<br />
              <span className="relative inline-block pr-6 sm:pr-7">
                INNOVATION
                <Sparkles size={20} strokeWidth={2.3} className="absolute right-0 -top-1 text-[#ff6d53] animate-pulse sm:-top-1.5" />
              </span>
            </h1>
          </Reveal>
          <Reveal delay={2}>
            <div className="mx-auto mt-4 flex max-w-[360px] items-start justify-center gap-3 sm:mx-0 sm:mt-7 sm:max-w-[460px] sm:justify-start lg:mt-8 lg:max-w-[520px]">
              <div className="mt-2.5 hidden h-px w-8 shrink-0 bg-[#182039]/50 animate-ultra-gradient-flow sm:block" />
              <p className="hero-copy text-base leading-6 text-[#182039]/85 sm:text-xl sm:leading-7 lg:text-[1.40625rem] lg:leading-8 font-medium">
                High-performance, visually stunning, and affordable web solutions for businesses and students.
              </p>
            </div>
          </Reveal>
          <Reveal delay={3}>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5 sm:mt-9 sm:justify-start sm:gap-4">
              <Link href="/contact">
                <span className="hero-action group flex cursor-pointer items-center gap-2 rounded-full bg-[#ff6d53] px-4 py-3 text-xs sm:gap-3 sm:px-6 sm:py-3.5 sm:text-sm font-extrabold uppercase tracking-[.1em] sm:tracking-[.13em] text-[#182039] shadow-[0_4px_20px_rgba(255,109,83,.35)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[5px_5px_0_#182039]" data-testid="link-hero-start">
                  Let&apos;s build <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </Link>
              <Link href="/work">
                <span className="hero-action flex cursor-pointer items-center gap-2 rounded-full border border-[#182039]/30 px-4 py-3 text-xs sm:gap-3 sm:px-6 sm:py-3.5 sm:text-sm font-extrabold uppercase tracking-[.1em] sm:tracking-[.13em] text-[#182039] transition-all duration-300 hover:border-[#182039] hover:bg-[#182039]/5 hover:-translate-y-1" data-testid="link-hero-work">
                  See our work <Play size={12} fill="currentColor" />
                </span>
              </Link>
            </div>
          </Reveal>
        </div>

        <Reveal className="hero-art relative mx-auto w-full max-w-[260px] sm:mt-0 sm:max-w-[280px] md:max-w-[310px] lg:max-w-[360px] xl:max-w-[420px]" delay={2} direction="scale">
          <div className="relative aspect-square w-full">
            <div className="absolute inset-0">
              {/* Stationary Music Equalizer Wave Ring around the model */}
              <svg
                viewBox="0 0 200 200"
                className="pointer-events-none absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                {Array.from({ length: 72 }).map((_, i) => {
                  const angle = i * 5;
                  const barHeight = 6 + ((i * 11) % 13);
                  const color = i % 3 === 0 ? '#ff6d53' : i % 3 === 1 ? '#182039' : '#9fc22f';
                  return (
                    <g key={i} transform={`rotate(${angle} 100 100)`}>
                      <rect
                        x="99.1"
                        y={15 - barHeight * 0.5}
                        width="1.8"
                        height={barHeight}
                        rx="0.9"
                        fill={color}
                        opacity={i % 2 === 0 ? 0.8 : 0.45}
                        className="animate-wave-bar"
                        style={{
                          transformOrigin: '100px 20px',
                          animationDelay: `${(i % 12) * 80}ms`,
                          animationDuration: `${0.65 + (i % 5) * 0.14}s`,
                        }}
                      />
                    </g>
                  );
                })}
              </svg>
              <div className="hero-ring absolute left-[8%] top-[8%] h-[77%] w-[77%] rounded-[42%] border border-[#182039]/20 animate-ultra-swing" />
              <div className="hero-ring absolute left-[15%] top-[15%] h-[63%] w-[63%] rounded-[42%] border border-[#ff6d53]/30 [animation-delay:-3s] animate-ultra-rotate-in" />
              <div className="hero-orb animate-float-slow absolute left-[18%] top-[20%] grid h-[52%] w-[52%] place-items-center rounded-[38%] bg-[#d9f47b] shadow-[12px_16px_0_#ff6d53] sm:shadow-[18px_22px_0_#ff6d53]">
                <div className="h-[48%] w-[48%] rounded-full border-[10px] border-[#20243f] bg-[#f4f1eb] shadow-[inset_8px_8px_0_#d9f47b] sm:border-[14px] sm:shadow-[inset_11px_11px_0_#d9f47b] lg:border-[18px]" />
              </div>
            </div>
            
            {/* Animated Graph Box */}
            <div className="absolute right-[2%] top-[6%] z-10 flex w-[124px] flex-col gap-1 rounded-[14px] border border-white/80 bg-white/85 p-2.5 shadow-xl backdrop-blur-xl sm:top-[8%] sm:w-[140px] sm:gap-1.5 sm:rounded-[18px] sm:p-3.5 lg:w-[150px]">
              <div className="flex items-center justify-between">
                <span className="font-mono-ui text-[8px] font-bold uppercase tracking-[.1em] text-[#182039]/80 sm:text-[10px] sm:tracking-[.13em]">signal / 01</span>
                <span className="h-2 w-2 rounded-full bg-[#ff6d53] animate-pulse" />
              </div>
              {/* Wave graph animation strictly on the bars */}
              <div className="flex h-6 items-end gap-1 overflow-hidden sm:h-8 lg:h-9">
                {[40, 75, 48, 92, 65, 88, 70].map((height, i) => (
                  <span
                    key={i}
                    className="w-full rounded-t bg-[#182039] animate-wave-bar"
                    style={{
                      height: `${height}%`,
                      opacity: 0.6 + i * 0.06,
                      animationDelay: `${i * 90}ms`,
                      animationDuration: `${0.85 + (i % 3) * 0.15}s`,
                    }}
                  />
                ))}
              </div>
              <span className="font-display text-xs font-extrabold tracking-[-.04em] text-[#182039] sm:text-base">build / better</span>
            </div>

            <div className="absolute bottom-[6%] left-[2%] z-10 w-fit max-w-full rounded-[14px] bg-[#20243f] px-3 py-2 text-[#f4f1eb] shadow-[6px_6px_0_#ff6d53] sm:rounded-[18px] sm:px-3.5 sm:py-2.5 sm:shadow-[8px_8px_0_#ff6d53]">
              <span className="block font-mono-ui text-[8px] font-bold uppercase tracking-[.1em] text-[#d9f47b] sm:text-[9px] sm:tracking-[.18em]">innoapp technologies</span>
              <span className="mt-0.5 block font-display text-xs font-bold tracking-[-.04em] sm:text-base lg:text-lg">ideas → impact</span>
            </div>
          </div>
        </Reveal>
      </div>
      
      {/* Marquee Banner */}
      <div className="mt-4 w-full overflow-hidden border-y border-[#182039]/10 bg-[#d9f47b]/35 sm:mt-6">
        <div className="marquee-track flex w-max items-center gap-8 py-2 font-mono-ui text-xs font-bold uppercase tracking-[.18em] text-[#182039]/90 sm:gap-10 sm:py-2.5 sm:text-base">
          {Array.from({ length: 2 }).flatMap((_, group) => ['Design with intent', 'Build for momentum', 'Ship what matters', 'Future Ready'].map((item, i) => (
            <span key={`${group}-${i}`} className="flex items-center gap-8 sm:gap-10">{item}<Sparkles size={10} className="text-[#ff6d53]" /></span>
          )))}
        </div>
      </div>
    </section>
  );
}

export function ServicesPreview() {
  return (
    <section id="services" className="mx-auto max-w-[1240px] px-4 py-14 sm:px-6 sm:py-18 lg:px-8 lg:py-24">
      <Reveal>
        <div className="mb-8 flex flex-col justify-between gap-4 text-center sm:mb-10 sm:text-left md:flex-row md:items-end md:gap-6">
          <div>
            <div className="mb-2.5 flex items-center justify-center gap-2 font-mono-ui text-xs sm:justify-start sm:text-sm font-semibold uppercase tracking-[.2em] text-[#ff6d53]">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff6d53]" /> What we do
            </div>
            <h2 className="font-display text-[clamp(2.25rem,6.25vw,4.5rem)] font-extrabold leading-[.95] tracking-[-.06em] text-[#182039]">
              Software that<br /><span className="text-[#ff6d53]">pulls its weight.</span>
            </h2>
          </div>
          <p className="mx-auto max-w-[320px] text-sm leading-6 text-[#182039]/80 sm:mx-0 sm:text-base sm:leading-7">
            From one brave idea to the system that runs your business.
          </p>
        </div>
      </Reveal>
      <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4 lg:gap-6">
        {services.map((service, index) => (
          <Reveal key={service.id} delay={(index % 4) + 1} className="h-full">
            <Link href={`/services/${service.id}`} className="block h-full">
              <article
                className={`soft-card soft-card-hover group relative flex h-full min-h-[225px] w-full cursor-pointer flex-col justify-between overflow-hidden rounded-[18px] p-2.5 sm:min-h-[255px] sm:rounded-[22px] sm:p-5 ${index === 3 ? 'bg-[#d9f47b]/50' : ''}`}
                style={{
                  backgroundImage: `linear-gradient(180deg, rgba(24, 32, 57, 0.12), rgba(24, 32, 57, 0.58)), url('${service.image}')`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
                data-testid={`card-service-${service.number}`}
              >
                <div className="relative z-10 flex h-full flex-col justify-between gap-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-[#182039]/90 text-[#d9f47b] backdrop-blur-sm sm:h-10 sm:w-10">
                      <span className="font-mono-ui text-[10px] font-bold sm:text-xs">{service.number}</span>
                    </div>
                    <span className="shrink-0 rounded-full bg-[#182039]/60 px-2 py-0.5 font-mono-ui text-[10px] font-semibold text-white/95 backdrop-blur-sm sm:text-xs">
                      {service.number}
                    </span>
                  </div>
                  <div className="mt-auto w-full min-w-0 overflow-hidden rounded-[12px] border border-white/15 bg-[#182039]/60 p-2.5 backdrop-blur-md sm:rounded-[16px] sm:p-3.5">
                    <div className="flex items-start justify-between gap-1.5 min-w-0">
                      <h3 className="min-w-0 flex-1 font-display text-[13px] font-extrabold leading-snug tracking-[-.02em] text-white break-words sm:text-lg">
                        {service.title}
                      </h3>
                      <ArrowUpRight size={14} className="mt-0.5 shrink-0 text-[#d9f47b] opacity-85 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100 sm:h-4 sm:w-4" />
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
      <Reveal delay={3}>
        <div className="mt-6 flex justify-center sm:mt-8">
          <Link href="/services">
            <span className="group flex cursor-pointer items-center gap-2.5 text-xs sm:text-sm font-bold text-[#ff6d53] hover:text-[#182039]">
              View all services <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        </div>
      </Reveal>
    </section>
  );
}

export function ClientsSection() {
  return (
    <section id="clients" className="mx-auto max-w-[1240px] px-4 py-10 sm:px-6 sm:py-18 lg:px-8 lg:py-24">
      <Reveal>
        <div className="mb-6 flex flex-col justify-between gap-4 text-center sm:mb-10 sm:text-left md:flex-row md:items-end md:gap-6">
          <div>
            <div className="mb-2 flex items-center justify-center gap-2 font-mono-ui text-xs sm:justify-start sm:text-sm font-semibold uppercase tracking-[.2em] text-[#ff6d53]">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff6d53]" /> Our Clients & Portfolio
            </div>
            <h2 className="font-display text-[clamp(2.25rem,6.25vw,4.5rem)] font-extrabold leading-[.95] tracking-[-.06em] text-[#182039]">
              Trusted by <br /><span className="text-[#ff6d53]">growing brands.</span>
            </h2>
          </div>
          <p className="mx-auto max-w-[340px] text-xs leading-5 text-[#182039]/80 sm:mx-0 sm:text-base sm:leading-7">
            We partner with innovative businesses to craft high-impact digital experiences and custom platforms.
          </p>
        </div>
      </Reveal>

      {/* Big Client Logo Slideshow — 2 per view on small screens */}
      <div className="relative overflow-hidden py-3 [mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)]">
        <div className="marquee-track flex w-max gap-3 sm:gap-5 hover:[animation-play-state:paused]">
          {[...clients, ...clients].map((client, index) => (
            <Link key={`${client.id}-${index}`} href={`/work/${client.id}`}>
              <div className="soft-card card-depth group relative flex w-[calc(50vw-1.35rem)] sm:w-[300px] lg:w-[340px] shrink-0 cursor-pointer flex-col overflow-hidden rounded-[22px] border border-[#182039]/10 bg-white/95 p-3 sm:p-4 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl">
                {/* Big Logo Container */}
                <div className="relative flex h-[130px] w-full items-center justify-center overflow-hidden rounded-[16px] border border-[#182039]/8 bg-[#f7f8f2] p-3 sm:h-[190px] sm:p-5 lg:h-[210px]">
                  {client.logo ? (
                    <img
                      src={client.logo}
                      alt={`${client.name} logo`}
                      className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <span className="font-display text-3xl sm:text-5xl font-extrabold text-[#182039]">
                      {client.name.split(' ').map((w) => w[0]).slice(0, 2).join('')}
                    </span>
                  )}
                </div>

                {/* Client Info Footer */}
                <div className="mt-3 flex items-center justify-between gap-2 px-1">
                  <div className="min-w-0">
                    <h3 className="font-display text-sm sm:text-lg lg:text-xl font-extrabold tracking-[-.04em] text-[#182039] truncate">
                      {client.name}
                    </h3>
                    <span className="font-mono-ui text-[9px] sm:text-xs font-semibold uppercase tracking-[.1em] text-[#ff6d53] block truncate">
                      {client.category}
                    </span>
                  </div>
                  <div className="grid h-7 w-7 sm:h-9 sm:w-9 shrink-0 place-items-center rounded-full border border-[#182039]/15 bg-[#182039] text-[#d9f47b] transition-all duration-300 group-hover:bg-[#ff6d53] group-hover:text-[#182039] group-hover:rotate-45">
                    <ArrowUpRight size={14} className="sm:h-4 sm:w-4" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AboutPreview() {
  return (
    <section id="studio" className="border-y border-[#182039]/10 bg-[#e8e4ef]/45">
      <div className="mx-auto grid max-w-[1240px] gap-8 px-4 py-14 sm:px-6 sm:py-18 lg:px-8 lg:py-24 lg:grid-cols-[.85fr_1.15fr] lg:gap-14">
        <Reveal>
          <div className="text-center sm:text-left lg:sticky lg:top-24">
            <div className="mb-4 flex items-center justify-center gap-3 sm:justify-start">
              <img src="/assets/logo.png" alt="InnoApp Technologies" className="h-[70px] w-[70px] rounded-2xl object-contain sm:h-20 sm:w-20 lg:h-22 lg:w-22" />
            </div>
            <div className="mb-2.5 flex items-center justify-center gap-2 font-mono-ui text-xs sm:justify-start sm:text-sm font-semibold uppercase tracking-[.2em] text-[#ff6d53]">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff6d53]" /> The studio
            </div>
            <h2 className="font-display text-[clamp(2.25rem,6.25vw,4.5rem)] font-extrabold leading-[.95] tracking-[-.06em] text-[#182039]">
              About <span className="text-[#ff6d53]">Our Team.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-[340px] text-sm leading-6 text-[#182039]/85 sm:mx-0 sm:text-base sm:leading-7">
              InnoApp Technologies was founded by two people who believe the best digital work sits where precision meets possibility.
            </p>
            <Link href="/about">
              <span className="mt-4 inline-flex cursor-pointer items-center gap-2.5 text-xs sm:text-sm font-bold text-[#ff6d53] transition-all duration-300 hover:text-[#182039]">
                Learn more <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </div>
        </Reveal>
        <div className="space-y-4">
          <Reveal delay={1} direction="left">
            <div className="clay-dark rounded-[26px] p-6 text-[#f4f1eb] transition-transform duration-300 hover:scale-[1.01] sm:p-7">
              <div className="flex justify-between items-center">
                <span className="font-mono-ui text-xs sm:text-sm font-semibold uppercase tracking-[.17em] text-[#d9f47b]">Our north star</span>
                <Sparkles size={18} className="text-[#ff6d53] animate-pulse" />
              </div>
              <p className="mt-6 max-w-[460px] font-display text-[clamp(1.625rem,4.375vw,2.75rem)] font-bold leading-[1.05] tracking-[-.05em] sm:mt-8">
                &ldquo;Make the complicated feel <span className="text-[#d9f47b]">obvious.</span>&rdquo;
              </p>
            </div>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2">
            <Reveal delay={2} direction="left">
              <div className="soft-card card-depth rounded-[24px] p-6">
                <span className="font-mono-ui text-xs sm:text-sm font-semibold uppercase tracking-[.17em] text-[#ff6d53]">Founder / CEO</span>
                <h3 className="mt-3 font-display text-lg font-extrabold tracking-[-.04em] text-[#182039] sm:text-xl">Syed Afrid M</h3>
                <p className="mt-2 text-xs sm:text-sm leading-6 text-[#182039]/80">Vision, product, and the questions that make the work better.</p>
              </div>
            </Reveal>
            <Reveal delay={3} direction="left">
              <div className="soft-card card-depth rounded-[24px] bg-[#d9f47b]/60 p-6">
                <span className="font-mono-ui text-xs sm:text-sm font-semibold uppercase tracking-[.17em] text-[#ff6d53]">Founder / MD</span>
                <h3 className="mt-3 font-display text-lg font-extrabold tracking-[-.04em] text-[#182039] sm:text-xl">Aafrin Fathima S</h3>
                <p className="mt-2 text-xs sm:text-sm leading-6 text-[#182039]/80">Operations, momentum, and making ambitious ideas real.</p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

export function PackagesPreview() {
  const packages = [
    { name: 'Starter', detail: 'For a sharp first launch', price: 'A clear beginning', items: ['Responsive website', 'Core UI direction', 'Launch-ready handover'] },
    { name: 'Business', detail: 'For teams ready to move', price: 'Built around your workflow', items: ['Strategy + product design', 'Custom web application', 'Priority collaboration'], featured: true },
    { name: 'Premium', detail: 'For ambitious systems', price: 'A deeper technical partnership', items: ['End-to-end product build', 'Automation and integrations', 'Ongoing product thinking'] },
  ];

  return (
    <section id="packages" className="mx-auto max-w-[1240px] px-4 py-14 sm:px-6 sm:py-18 lg:px-8 lg:py-24">
      <Reveal>
        <div className="mb-8 flex flex-col justify-between gap-4 text-center sm:mb-10 sm:text-left md:flex-row md:items-end md:gap-6">
          <div>
            <div className="mb-2.5 flex items-center justify-center gap-2 font-mono-ui text-xs sm:justify-start sm:text-sm font-semibold uppercase tracking-[.2em] text-[#ff6d53]">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff6d53]" /> A place to start
            </div>
            <h2 className="font-display text-[clamp(2.25rem,6.25vw,4.5rem)] font-extrabold leading-[.95] tracking-[-.06em] text-[#182039]">
              Pick your<br /><span className="text-[#ff6d53]">starting point.</span>
            </h2>
          </div>
          <p className="mx-auto max-w-[320px] text-sm leading-6 text-[#182039]/80 sm:mx-0 sm:text-base sm:leading-7">
            No mystery tiers. Choose the shape of support that fits where you are right now.
          </p>
        </div>
      </Reveal>
      <div className="grid gap-6 lg:grid-cols-3">
        {packages.map((pack, index) => (
          <Reveal key={pack.name} delay={index + 1} direction="scale">
            <article className={`group relative flex flex-col justify-between rounded-[24px] p-6 sm:p-7 transition-all duration-500 hover:-translate-y-2 ${pack.featured ? 'price-featured shadow-xl' : 'soft-card card-depth'}`} data-testid={`card-package-${pack.name.toLowerCase()}`}>
              <div>
                {pack.featured && (
                  <span className="absolute right-5 top-5 rounded-full bg-[#d9f47b] px-3 py-1 font-mono-ui text-xs font-bold uppercase tracking-[.13em] text-[#182039]">
                    Best value
                  </span>
                )}
                <span className={`font-mono-ui text-xs font-bold uppercase tracking-[.17em] ${pack.featured ? 'text-[#d9f47b]' : 'text-[#ff6d53]'}`}>
                  {pack.detail}
                </span>
                <h3 className="mt-3 font-display text-2xl font-extrabold tracking-[-.05em] sm:text-3xl">{pack.name}</h3>
                <p className={`mt-2 text-sm sm:text-base ${pack.featured ? 'price-muted' : 'text-[#182039]/80'}`}>{pack.price}</p>
                <ul className={`mt-6 space-y-2.5 border-t pt-4 text-xs sm:text-sm ${pack.featured ? 'border-white/20' : 'border-[#182039]/15'}`}>
                  {pack.items.map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <span className={`flex h-4 w-4 items-center justify-center rounded-full ${pack.featured ? 'bg-[#d9f47b]' : 'bg-[#ff6d53]'}`}>
                        <ArrowRight size={10} className={pack.featured ? 'text-[#182039]' : 'text-white'} />
                      </span>
                      <span className={pack.featured ? 'text-white/90' : 'text-[#182039]/85'}>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Link href="/packages" className="mt-6">
                <span className={`flex w-full cursor-pointer items-center justify-between rounded-full px-5 py-3 text-xs sm:text-sm font-extrabold uppercase tracking-[.14em] transition-all duration-300 hover:shadow-lg ${pack.featured ? 'border border-white/30 text-[#f4f1eb] hover:bg-white/10' : 'border border-[#182039]/25 text-[#182039] hover:bg-[#182039]/5'}`}>
                  Choose {pack.name} <ArrowRight size={14} />
                </span>
              </Link>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function InternshipsPreview() {
  const internships = [
    { name: 'AI / ML', category: 'AI' },
    { name: 'Generative AI', category: 'AI' },
    { name: 'MERN Stack', category: 'Web' },
    { name: 'Django', category: 'Web' },
    { name: 'Front-End', category: 'Web' },
    { name: 'Data Science', category: 'Data' },
    { name: 'Computer Vision', category: 'AI' },
    { name: 'Modern Web', category: 'Web' },
  ];

  return (
    <section id="internships" className="bg-[#ff6d53] text-[#182039]">
      <div className="mx-auto max-w-[1240px] px-4 py-14 sm:px-6 sm:py-18 lg:px-8 lg:py-24">
        <Reveal>
          <div className="mb-8 flex flex-col justify-between gap-4 text-center sm:mb-10 sm:text-left md:flex-row md:items-end md:gap-6">
            <div>
              <div className="mb-2.5 flex items-center justify-center gap-2 font-mono-ui text-xs sm:justify-start sm:text-sm font-bold uppercase tracking-[.2em] text-[#182039]">
                <span className="h-2.5 w-2.5 rounded-full bg-[#d9f47b]" /> Learn by shipping
              </div>
              <h2 className="mx-auto max-w-[460px] font-display text-[clamp(2.25rem,6.25vw,4.5rem)] font-extrabold leading-[.92] tracking-[-.06em] sm:mx-0">
                A real brief beats<br /><span className="text-[#f4f1eb]">a fake exercise.</span>
              </h2>
            </div>
            <p className="mx-auto max-w-[320px] text-sm leading-6 text-[#182039]/85 sm:mx-0 sm:text-base sm:leading-7">
              Our internship tracks are for curious builders who want to learn inside the work.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {internships.map((item, index) => (
            <Reveal key={item.name} delay={(index % 3) + 1} direction="scale" className="h-full">
              <Link href="/internships" className="block h-full">
                <div className="group relative flex h-full min-h-[140px] sm:aspect-[1.05/1] w-full cursor-pointer flex-col justify-between overflow-hidden rounded-[18px] sm:rounded-[22px] border border-[#182039]/20 bg-[#f4f1eb]/15 p-3.5 sm:p-5 text-[#182039] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                  <div className="relative z-10 flex items-center justify-between gap-2">
                    <span className="rounded-md bg-[#182039]/15 px-2 py-1 font-mono-ui text-[10px] sm:text-xs font-bold uppercase tracking-[.12em] text-[#182039]">
                      {item.category}
                    </span>
                    <ArrowUpRight size={15} className="shrink-0 text-[#182039] transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </div>

                  <div className="relative z-10 mt-4 sm:mt-auto">
                    <h3 className="font-display text-sm font-extrabold leading-tight tracking-[-.03em] text-[#182039] sm:text-lg lg:text-xl break-words">
                      {item.name}
                    </h3>
                    <p className="mt-1.5 text-[11px] sm:text-sm leading-4 sm:leading-5 text-[#182039]/85 font-medium">
                      Real projects & mentorship.
                    </p>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal delay={2}>
          <div className="mt-8 flex flex-wrap justify-center gap-4 sm:justify-start">
            <Link href="/internships">
              <span className="inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#182039] px-6 py-3.5 text-xs sm:text-sm font-extrabold uppercase tracking-[.14em] text-[#f4f1eb] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                View all internships <ArrowRight size={14} />
              </span>
            </Link>
            <a
              href="https://forms.gle/WMWeDqXKv1XoFEwQ8"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full border-2 border-[#182039] px-6 py-3.5 text-xs sm:text-sm font-extrabold uppercase tracking-[.14em] transition-all duration-300 hover:-translate-y-1 hover:bg-[#182039] hover:text-[#f4f1eb]"
            >
              Apply now <ArrowUpRight size={14} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function ContactCTA() {
  return (
    <section id="contact" className="bg-[#182039] text-[#f4f1eb]">
      <div className="mx-auto max-w-[1240px] px-4 py-14 sm:px-6 sm:py-18 lg:px-8 lg:py-24">
        <Reveal>
          <div className="grid gap-8 text-center sm:text-left lg:grid-cols-[1.1fr_.9fr] lg:items-end">
            <div>
              <div className="mb-2.5 flex items-center justify-center gap-2 font-mono-ui text-xs sm:justify-start sm:text-sm font-semibold uppercase tracking-[.2em] text-[#d9f47b]">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff6d53]" /> Your next move
              </div>
              <h2 className="mx-auto max-w-[480px] font-display text-[clamp(2.5rem,6.25vw,5rem)] font-extrabold leading-[.9] tracking-[-.06em] sm:mx-0">
                Let&apos;s make<br /><span className="text-[#d9f47b]">something</span><br />useful.
              </h2>
            </div>
            <div>
              <p className="mx-auto max-w-[340px] text-sm leading-6 text-white/85 sm:mx-0 sm:text-base sm:leading-7">
                Tell us what you&apos;re trying to make, fix, or understand. We&apos;ll meet you there.
              </p>
              <div className="mt-6 flex justify-center sm:justify-start">
                <Link href="/contact">
                  <span className="inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#ff6d53] px-6 py-3.5 text-xs sm:text-sm font-extrabold uppercase tracking-[.14em] text-[#182039] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_25px_rgba(255,109,83,.5)]">
                    Get in touch <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
