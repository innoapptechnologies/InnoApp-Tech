import { type ReactNode, useEffect, useRef, useState } from 'react';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'scale' | 'blur' | 'rotate' | 'flip' | 'bounce';
}

export function Reveal({ children, className = '', delay = 0, direction = 'up' }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.06, rootMargin: '0px 0px -32px 0px' },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const getTransform = () => {
    if (visible) {
      return 'translate-y-0 translate-x-0 scale-100 rotate-0 blur-0 opacity-100';
    }
    switch (direction) {
      case 'down':
        return '-translate-y-10 scale-[0.96] blur-[2px] opacity-0';
      case 'left':
        return 'translate-x-10 scale-[0.96] blur-[2px] opacity-0';
      case 'right':
        return '-translate-x-10 scale-[0.96] blur-[2px] opacity-0';
      case 'scale':
        return 'translate-y-6 scale-[0.9] blur-[3px] opacity-0';
      case 'blur':
        return 'translate-y-4 scale-[0.98] blur-md opacity-0';
      case 'rotate':
        return 'translate-y-6 rotate-[-6deg] scale-[0.92] blur-[2px] opacity-0';
      case 'flip':
        return 'translate-y-6 scale-90 rotate-1 blur-[3px] opacity-0';
      case 'bounce':
        return 'translate-y-14 scale-[0.94] opacity-0';
      default:
        return 'translate-y-10 scale-[0.96] blur-[2px] opacity-0';
    }
  };

  return (
    <div
      ref={ref}
      className={`transform-gpu will-change-transform transition-all duration-[850ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${getTransform()} ${className}`}
      style={{ transitionDelay: `${Math.min(delay, 8) * 75}ms` }}
    >
      {children}
    </div>
  );
}
