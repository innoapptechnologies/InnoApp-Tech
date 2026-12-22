import { type ReactNode, useEffect, useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ErrorBoundary } from '@/components/error-boundary';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import { Route, Switch, useLocation, Router as WouterRouter } from 'wouter';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { FloatingSocial } from '@/components/FloatingSocial';
import HomePage from '@/pages/HomePage';
import { AboutPage } from '@/pages/AboutPage';
import { ServicesPage } from '@/pages/ServicesPage';
import { WorkPage } from '@/pages/WorkPage';
import { PackagesPage } from '@/pages/PackagesPage';
import { InternshipsPage } from '@/pages/InternshipsPage';
import { ContactPage } from '@/pages/ContactPage';
import NotFound from '@/pages/not-found';

const queryClient = new QueryClient();

function ScrollToTop() {
  const [location] = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location]);

  return null;
}

function ScrollProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      setProgress(pct);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px] bg-transparent"
      aria-hidden="true"
    >
      <div
        className="h-full origin-left bg-gradient-to-r from-[#ff6d53] via-[#d9f47b] to-[#ff6d53] transition-[width] duration-150 ease-out"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}

function AnimatedPage({ children }: { children: ReactNode }) {
  const [displayedChildren, setDisplayedChildren] = useState(children);
  const [stage, setStage] = useState<'visible' | 'fading'>('visible');

  useEffect(() => {
    if (children !== displayedChildren) {
      setStage('fading');
      const timer = setTimeout(() => {
        setDisplayedChildren(children);
        setStage('visible');
      }, 180);
      return () => clearTimeout(timer);
    }
  }, [children, displayedChildren]);

  return (
    <div
      className={`transform-gpu will-change-transform transition-all duration-[420ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
        stage === 'visible'
          ? 'translate-y-0 scale-100 blur-0 opacity-100'
          : 'translate-y-3 scale-[0.985] blur-[2px] opacity-0'
      }`}
    >
      {displayedChildren}
    </div>
  );
}

function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="page-shell noise relative min-h-[100dvh] w-full overflow-x-hidden">
      {/* Ambient Liquid UI morphing blobs across all pages */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div className="liquid-blob absolute -right-24 top-20 h-[280px] w-[280px] bg-[#d9f47b]/25 blur-3xl sm:h-[420px] sm:w-[420px]" />
        <div
          className="liquid-blob absolute -left-24 bottom-24 h-[260px] w-[260px] bg-[#ff6d53]/14 blur-3xl sm:h-[380px] sm:w-[380px]"
          style={{ animationDelay: '-6s' }}
        />
      </div>
      <ScrollProgressBar />
      <Header />
      <main className="relative z-10 w-full min-h-[calc(100dvh-68px)] overflow-x-hidden">
        <AnimatedPage>{children}</AnimatedPage>
      </main>
      <Footer />
      <FloatingSocial />
    </div>
  );
}

function Home() {
  return (
    <Layout>
      <HomePage />
    </Layout>
  );
}

function About() {
  return (
    <Layout>
      <AboutPage />
    </Layout>
  );
}

function Services() {
  return (
    <Layout>
      <ServicesPage />
    </Layout>
  );
}

function Work() {
  return (
    <Layout>
      <WorkPage />
    </Layout>
  );
}

function Packages() {
  return (
    <Layout>
      <PackagesPage />
    </Layout>
  );
}

function Internships() {
  return (
    <Layout>
      <InternshipsPage />
    </Layout>
  );
}

function Contact() {
  return (
    <Layout>
      <ContactPage />
    </Layout>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/about" component={About} />
      <Route path="/services" component={Services} />
      <Route path="/services/:serviceId" component={Services} />
      <Route path="/work" component={Work} />
      <Route path="/work/:projectId" component={Work} />
      <Route path="/packages" component={Packages} />
      <Route path="/internships" component={Internships} />
      <Route path="/internships/:internshipId" component={Internships} />
      <Route path="/contact" component={Contact} />
      <Route component={NotFound} />
    </Switch>
  );
}

function RoutedErrorBoundary({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  return <ErrorBoundary resetKey={location}>{children}</ErrorBoundary>;
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <ScrollToTop />
          <RoutedErrorBoundary>
            <Router />
          </RoutedErrorBoundary>
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
