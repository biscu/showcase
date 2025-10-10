"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";

// Type declarations for global objects
declare global {
  interface Window {
    gsap: any;
    SplitText: any;
  }
}

export default function Home() {
  const paragraphRef = useRef<HTMLParagraphElement | null>(null);
  const paragraphRef2 = useRef<HTMLParagraphElement | null>(null);

  useEffect(() => {
    let split: any;
    let split2: any;
    let cancelled = false;

    const init = () => {
      const gsap = window.gsap;
      const SplitText = window.SplitText;
      const target = paragraphRef.current;
      const target2 = paragraphRef2.current;
      if (!gsap || !SplitText || !target || !target2) {
        if (!cancelled) setTimeout(init, 50);
        return;
      }

      try {
        gsap.registerPlugin(SplitText);
      } catch {}

      // Set up parent split for lines (outer wrappers)
      split = new SplitText(target, { type: "lines", linesClass: "split-parent" });
      const childSplit = new SplitText(target, { type: "lines", linesClass: "split-child" });
      
      split2 = new SplitText(target2, { type: "lines", linesClass: "split-parent" });
      const childSplit2 = new SplitText(target2, { type: "lines", linesClass: "split-child" });

      // Avoid initial flicker: reveal paragraphs just before animating
      target.style.visibility = 'visible';
      target2.style.visibility = 'visible';

      // Set overflow hidden on parent line wrappers (the outer divs that contain the text)
      const parentLines = split.lines as HTMLElement[];
      const parentLines2 = split2.lines as HTMLElement[];
      parentLines.forEach(line => line.style.overflow = 'hidden');
      parentLines2.forEach(line => line.style.overflow = 'hidden');

      // Animate the parent lines themselves (the outer divs) with stagger
      gsap.from(parentLines, {
        duration: 0.8,
        ease: "cubic-bezier(0.61, 0.02, 0.2, 1)",
        y: 50,
        stagger: 0.1,
        delay: 0.1,
      });

      gsap.from(parentLines2, {
        duration: 0.8,
        ease: "cubic-bezier(0.61, 0.02, 0.2, 1)",
        y: 50,
        stagger: 0.1,
        delay: 0.6,
      });
    };

    init();

    return () => {
      cancelled = true;
      try { split && split.revert(); } catch {}
      try { split2 && split2.revert(); } catch {}
    };
  }, []);
  return (
    <div className="font-sans min-h-screen flex flex-col items-center justify-center bg-[#F2F2F2]">
      <div className="max-w-lg">
      <p ref={paragraphRef} className="text-2xl" style={{ visibility: 'hidden' }}>Designed in Milano, designer in Stockholm. Davide design apps, sites and design system. Obsessed with branding and motion, always prototyping, usually in code. <br></br><br></br></p>
      <p ref={paragraphRef2} className="text-2xl pt-12" style={{ visibility: 'hidden' }}>Soon on a new adventure…</p>
      </div>
    </div>
  );
}
