"use client";

import { ArrowUp } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 900);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function backToTop() {
    window.scrollTo({ top: 0 });
    // Keep keyboard focus at the top of the page too, not on a button that's about to vanish.
    document.getElementById("site-logo")?.focus({ preventScroll: true });
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={backToTop}
          aria-label="Back to top"
          title="Back to top"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 8 }}
          transition={{ duration: 0.2 }}
          className="fixed bottom-5 right-5 z-40 grid size-10 place-items-center border border-rule-strong bg-paper text-muted transition-colors hover:border-ink hover:text-ink sm:bottom-8 sm:right-8"
        >
          <ArrowUp aria-hidden className="size-4" strokeWidth={1.5} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
