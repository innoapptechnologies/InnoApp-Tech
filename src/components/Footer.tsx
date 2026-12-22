import { ArrowUpRight, Facebook, Globe, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';
import { Link, useLocation } from 'wouter';
import { companyInfo, services } from '@/data/siteData';
import { Reveal } from '@/components/Reveal';

const quickLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Work', href: '/work' },
  { label: 'Packages', href: '/packages' },
  { label: 'Internships', href: '/internships' },
  { label: 'Contact', href: '/contact' },
];

const serviceLinks = services.map((service) => ({
  label: service.title,
  href: `/services/${service.id}`,
}));

export function Footer() {
  const [location] = useLocation();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#182039] text-[#f4f1eb]">
      <div className="mx-auto max-w-[1240px] px-3 py-8 sm:px-4 sm:py-10 md:px-6 md:py-12 lg:px-8 lg:py-16">
        <div className="grid gap-6 sm:gap-8 lg:gap-12 lg:grid-cols-[1.2fr_.8fr_1fr]">
          {/* Company Info */}
          <Reveal>
            <div className="flex items-center gap-1.5 sm:gap-2">
              <img
                src="/assets/logo.png"
                alt="InnoApp Technologies"
                className="h-7 w-7 rounded-[12px] object-contain transition-transform duration-500 hover:rotate-12 sm:h-8 sm:w-8 md:h-9 md:w-9"
              />
              <span className="font-display text-[14px] font-extrabold tracking-[-.03em] text-[#f4f1eb] leading-tight sm:text-[15px] md:text-base md:text-[17px]">
                <div>InnoApp</div>
                <div className="text-[9px] text-[#d9f47b] sm:text-[10px] md:text-[11px] md:text-[13px]">Technologies</div>
              </span>
            </div>
            <p className="mt-2 max-w-[260px] text-[12px] leading-4 text-white/60 sm:mt-3 sm:max-w-[280px] sm:text-[13px] sm:leading-5 md:mt-4 md:max-w-[300px] md:text-sm md:leading-6">
              {companyInfo.description}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3 sm:gap-4 md:mt-6">
              {[
                { href: companyInfo.linkedin, label: 'LinkedIn', icon: <Linkedin key="l" size={18} /> },
                { href: companyInfo.instagram, label: 'Instagram', icon: <Instagram key="i" size={18} /> },
                { href: companyInfo.facebook, label: 'Facebook', icon: <Facebook key="f" size={18} /> },
                { href: `mailto:${companyInfo.email}`, label: 'Email', icon: <Mail key="m" size={18} /> },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith('mailto') ? undefined : '_blank'}
                  rel={social.href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-white/5 text-white transition-all duration-300 hover:border-[#d9f47b] hover:bg-[#d9f47b] hover:text-[#182039] hover:scale-110 hover:-translate-y-1 sm:h-11 sm:w-11"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </Reveal>

          {/* Quick Links */}
          <Reveal delay={1}>
            <h4 className="font-display text-[12px] font-bold uppercase tracking-[.15em] text-[#d9f47b] sm:text-[13px] md:text-sm">
              Quick Links
            </h4>
            <ul className="mt-2 space-y-1 sm:mt-3 sm:space-y-1.5 md:mt-4 md:space-y-2">
              {quickLinks.map((link, index) => (
                <li key={link.href} className="slide-in-left" style={{ animationDelay: `${index * 50}ms` }}>
                  <Link href={link.href}>
                    <span className={`flex items-center gap-2 text-[12px] text-white/70 transition-all duration-300 hover:text-[#d9f47b] hover:translate-x-1 sm:text-[13px] md:text-sm ${
                      location === link.href ? 'text-[#d9f47b]' : ''
                    }`}>
                      {link.label}
                      {location === link.href && <span className="h-1.5 w-1.5 rounded-full bg-[#ff6d53]" />}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Services */}
          <Reveal delay={2}>
            <h4 className="font-display text-[13px] font-bold uppercase tracking-[.15em] text-[#d9f47b] sm:text-sm">
              Services
            </h4>
            <ul className="mt-3 space-y-1.5 sm:mt-4 sm:space-y-2">
              {serviceLinks.map((link, index) => (
                <li key={link.label} className="slide-in-left" style={{ animationDelay: `${index * 50}ms` }}>
                  <Link href={link.href}>
                    <span className="flex items-center gap-2 text-[13px] text-white/70 transition-all duration-300 hover:text-[#d9f47b] hover:translate-x-1 sm:text-sm">
                      {link.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* Contact Info */}
        <Reveal delay={1}>
          <div className="mt-8 border-t border-white/15 pt-6 sm:mt-12 sm:pt-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-3 sm:gap-6">
                <a
                  href={companyInfo.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-[13px] text-white/75 transition-all duration-300 hover:text-[#d9f47b] hover:-translate-y-0.5 sm:text-sm"
                >
                  <Globe size={14} className="shrink-0 text-[#ff6d53]" />
                  <span>www.innoapptechnologies.in</span>
                </a>
                <a
                  href={`tel:${companyInfo.phone.replace(/\s/g, '')}`}
                  className="flex items-center gap-2 text-[13px] text-white/75 transition-all duration-300 hover:text-[#d9f47b] hover:-translate-y-0.5 sm:text-sm"
                >
                  <Phone size={14} className="shrink-0 text-[#ff6d53]" />
                  <span>{companyInfo.phone}</span>
                </a>
                <a
                  href={`mailto:${companyInfo.email}`}
                  className="flex items-center gap-2 text-[13px] text-white/75 transition-all duration-300 hover:text-[#d9f47b] hover:-translate-y-0.5 sm:text-sm break-all"
                >
                  <Mail size={14} className="shrink-0 text-[#ff6d53]" />
                  <span>{companyInfo.email}</span>
                </a>
                <a
                  href={companyInfo.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-[13px] text-white/75 transition-all duration-300 hover:text-[#d9f47b] hover:-translate-y-0.5 sm:text-sm"
                >
                  <Instagram size={14} className="shrink-0 text-[#ff6d53]" />
                  <span>{companyInfo.instagramHandle}</span>
                </a>
                <a
                  href={companyInfo.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-[13px] text-white/75 transition-all duration-300 hover:text-[#d9f47b] hover:-translate-y-0.5 sm:text-sm"
                >
                  <Facebook size={14} className="shrink-0 text-[#ff6d53]" />
                  <span>{companyInfo.facebookHandle}</span>
                </a>
                <span className="flex items-center gap-2 text-[13px] text-white/75 sm:text-sm">
                  <MapPin size={14} className="shrink-0 text-[#ff6d53]" />
                  {companyInfo.location}
                </span>
              </div>
              <button
                onClick={scrollToTop}
                className="flex shrink-0 items-center gap-2 self-start text-[13px] font-bold text-white/75 transition-all duration-300 hover:text-[#d9f47b] hover:-translate-y-1 sm:self-auto sm:text-sm"
                aria-label="Back to top"
              >
                <span>Back to top</span>
                <ArrowUpRight size={14} className="-rotate-45 transition-transform duration-300" />
              </button>
            </div>
          </div>
        </Reveal>

        {/* Copyright */}
        <div className="mt-6 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-4 sm:mt-8 sm:gap-4 sm:pt-6">
          <span className="font-mono-ui text-[9px] uppercase tracking-[.15em] text-white/40 sm:text-[10px]">
            © 2026 InnoApp Technologies. All rights reserved.
          </span>
          <span className="font-mono-ui text-[9px] uppercase tracking-[.15em] text-white/40 sm:text-[10px] flex items-center gap-1.5">
            Build with <span className="text-red-500 text-xs">❤️</span>
          </span>
        </div>
      </div>
    </footer>
  );
}
