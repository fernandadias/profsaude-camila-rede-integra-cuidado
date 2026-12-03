"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

/*
  Abertura (a mesma do template): tela escura, o símbolo e o nome entram,
  depois a cortina sobe revelando o hero enquanto a logo cresce e some. Cerca de 2,6 s.
*/
const EASE = [0.76, 0, 0.24, 1] as const;
const OUT = [0.22, 1, 0.36, 1] as const;

export function Intro() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduce) document.documentElement.style.overflow = "hidden";
    const t = setTimeout(() => setShow(false), reduce ? 0 : 1700);
    return () => {
      clearTimeout(t);
      document.documentElement.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    if (!show) document.documentElement.style.overflow = "";
  }, [show]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="intro"
          aria-hidden
          className="fixed inset-0 z-[100] flex items-center justify-center bg-night"
          initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
          exit={{ clipPath: "inset(0% 0% 100% 0%)", transition: { duration: 0.9, ease: EASE } }}
        >
          <motion.div
            className="flex items-start gap-2 text-snow"
            exit={{ scale: 2.4, opacity: 0, y: -60, transition: { duration: 0.9, ease: EASE } }}
          >
            <motion.img
              src="/brand/simbolo-ciano-pequeno.svg"
              alt=""
              width={43}
              height={49}
              className="mt-px block"
              initial={{ opacity: 0, scale: 0.6, rotate: -30 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: OUT }}
            />
            <span className="flex flex-col overflow-hidden" style={{ lineHeight: 1.204 }}>
              <motion.span
                className="ml-0.5 block font-[family-name:var(--font-brand-mono)] text-[16px]"
                initial={{ y: "110%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.3, ease: OUT }}
              >
                REDE
              </motion.span>
              <span className="-mt-[3.3px] flex overflow-hidden font-[family-name:var(--font-brand)] text-[28px]">
                {[..."INTEGRA CUIDADO"].map((ch, i) => (
                  <motion.span
                    key={i}
                    className="inline-block whitespace-pre"
                    initial={{ y: "110%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.6, delay: 0.35 + i * 0.035, ease: OUT }}
                  >
                    {ch}
                  </motion.span>
                ))}
              </span>
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
