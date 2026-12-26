"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";

type ScrollRevealProps = {
  children: ReactNode;
  className?: string;
};

export default function ScrollReveal({ children, className = "" }: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        element.classList.remove("scroll-reveal-pending");
        element.classList.add("scroll-reveal-visible");
        observer.unobserve(element);
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    if (element.getBoundingClientRect().top > window.innerHeight) {
      element.classList.add("scroll-reveal-pending");
    }

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`scroll-reveal ${className}`}>
      {children}
    </div>
  );
}
