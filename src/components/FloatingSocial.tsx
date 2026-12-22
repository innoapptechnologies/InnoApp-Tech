import { companyInfo } from '@/data/siteData';

export function FloatingSocial() {
  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-3.5 sm:bottom-6 sm:right-6">
      <a
        href={companyInfo.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="clay-pill group relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white"
        aria-label="Contact us on WhatsApp"
        data-testid="floating-whatsapp"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 32 32"
          fill="currentColor"
          className="h-7 w-7 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12"
          aria-hidden="true"
        >
          <path d="M16.002 2.667C8.636 2.667 2.667 8.636 2.667 16c0 2.346.612 4.637 1.773 6.658L2.556 29.33l6.845-1.795A13.27 13.27 0 0 0 16.002 29.333c7.364 0 13.333-5.969 13.333-13.333S23.366 2.667 16.002 2.667zm0 24.43c-2.067 0-4.095-.556-5.862-1.607l-.42-.25-4.062 1.065 1.084-3.96-.273-.434a11.057 11.057 0 0 1-1.699-5.911c0-6.118 4.978-11.096 11.096-11.096 2.963 0 5.748 1.154 7.844 3.251a11.024 11.024 0 0 1 3.251 7.845c0 6.118-4.978 11.097-11.096 11.097zm6.085-8.308c-.334-.167-1.974-.974-2.28-1.085-.306-.111-.528-.167-.751.167-.222.334-.862 1.085-1.057 1.307-.195.223-.39.251-.723.084-.334-.167-1.409-.519-2.683-1.656-.991-.884-1.66-1.975-1.855-2.309-.195-.334-.021-.514.146-.681.15-.149.334-.39.501-.585.167-.195.222-.334.334-.557.111-.222.056-.417-.028-.584-.083-.167-.751-1.809-1.029-2.477-.271-.651-.546-.563-.751-.573l-.64-.011c-.222 0-.584.084-.89.417-.306.334-1.168 1.141-1.168 2.783s1.196 3.229 1.363 3.452c.167.222 2.353 3.593 5.701 5.039.797.344 1.419.55 1.904.703.8.254 1.528.218 2.104.132.642-.096 1.974-.807 2.252-1.586.278-.779.278-1.447.195-1.586-.084-.14-.306-.223-.64-.39z" />
        </svg>
        <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-xl bg-[#182039] px-3 py-2 text-xs font-bold text-white opacity-0 shadow-xl transition-all duration-300 group-hover:-translate-x-1 group-hover:opacity-100 sm:block">
          Chat on WhatsApp
        </span>
      </a>
      <a
        href={companyInfo.instagram}
        target="_blank"
        rel="noopener noreferrer"
        className="clay-pill group relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#833AB4] via-[#FD1D1D] to-[#F77737] text-white"
        aria-label="Follow us on Instagram"
        data-testid="floating-instagram"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-7 w-7 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12"
          aria-hidden="true"
        >
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
        <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-xl bg-[#182039] px-3 py-2 text-xs font-bold text-white opacity-0 shadow-xl transition-all duration-300 group-hover:-translate-x-1 group-hover:opacity-100 sm:block">
          Follow on Instagram
        </span>
      </a>
    </div>
  );
}
