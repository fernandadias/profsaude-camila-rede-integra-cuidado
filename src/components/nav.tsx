"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { nav } from "@/content/home";
import { Icon } from "./icons";
import { Logo } from "./ui";

/* Link com o texto que rola para cima no hover e o sublinhado que cresce (dos links do menu do template). */
function NavLink({ label, href, onClick, big = false }: { label: string; href: string; onClick?: () => void; big?: boolean }) {
  // barra: 16/22.4; painel do celular: 18/27, como no template
  const text = big ? "t-body-lg" : "t-16";
  const box = big ? "h-[27px]" : "h-[22px]";
  const roll = big ? "group-hover:-translate-y-[30px]" : "group-hover:-translate-y-[26px]";
  const second = big ? "top-[30px]" : "top-[26px]";
  return (
    <a href={href} onClick={onClick} className="group flex items-center">
      <span className="relative block">
        <span className={`relative block overflow-hidden ${box}`}>
          <span className={`${text} block whitespace-nowrap transition-transform duration-300 ease-[var(--ease-framer)] ${roll}`}>{label}</span>
          <span aria-hidden className={`${text} absolute left-0 block whitespace-nowrap transition-transform duration-300 ease-[var(--ease-framer)] ${second} ${roll}`}>
            {label}
          </span>
        </span>
        <span aria-hidden className="absolute -bottom-0.5 left-0 h-px w-0 bg-current transition-all duration-300 ease-[var(--ease-framer)] group-hover:w-full" />
      </span>
    </a>
  );
}

/*
  Menu fixo no topo, na largura do conteúdo: logo à esquerda e as seções à direita.
  A cor acompanha o que passa por baixo do meio da barra: sobre as áreas marcadas com data-nav="dark"
  (hero, Como funciona, a foto das histórias, História 2, rodapé) a barra é clara, com o símbolo
  azul-chumbo e o nome em preto; sobre o fundo claro ela vira azul-escura, com o símbolo ciano e o texto branco.
  O link da logo é flex: como elemento de linha, ele reservava a perna das letras embaixo e
  empurrava a logo 3 px para cima do centro da barra.
  No celular as seções não cabem, então ficam atrás do "+" (o painel do template), na mesma cor da barra.
*/
const THEME = "transition-colors duration-500 ease-[var(--ease-framer)]";
export function Nav() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  // o site abre no hero, que é escuro
  const [overDark, setOverDark] = useState(true);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      if (!bar.current) return;
      const r = bar.current.getBoundingClientRect();
      const y = r.top + r.height / 2;
      const dark = Array.from(document.querySelectorAll<HTMLElement>('[data-nav="dark"]')).some((el) => {
        const b = el.getBoundingClientRect();
        return b.top <= y && b.bottom >= y;
      });
      setOverDark(dark);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const tone = overDark ? "bg-snow text-ink" : "bg-navbar text-snow";

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  return (
    <div ref={ref} className="pointer-events-none fixed inset-x-0 top-5 z-50">
      <div className="wrap">
        <div ref={bar} className={`pointer-events-auto flex h-[52px] items-center justify-between gap-6 rounded-2xl pl-5 pr-2 md:pr-6 ${THEME} ${tone}`}>
          <a href="#home" aria-label="Rede Integra Cuidado, início" className="flex">
            <Logo height={28} symbol="atual" symbolClassName={`${THEME} ${overDark ? "text-lead" : "text-sky"}`} />
          </a>

          <nav aria-label="Principal" className="hidden items-center gap-8 md:flex">
            {nav.links.map((l) => (
              <NavLink key={l.label} label={l.label} href={l.href} />
            ))}
          </nav>

          <button
            type="button"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            aria-controls="nav-panel"
            onClick={() => setOpen((v) => !v)}
            className="relative flex size-11 items-center justify-center rounded-full md:hidden"
          >
            <span
              aria-hidden
              className={`absolute inset-0 rounded-full border border-current transition-all duration-300 ease-[var(--ease-framer)] ${open ? "scale-100 opacity-100" : "scale-75 opacity-0"}`}
            />
            <span className={`transition-transform duration-300 ease-[var(--ease-framer)] ${open ? "rotate-45" : ""}`}>
              <Icon name="plus" size={26} stroke={1.5} />
            </span>
          </button>
        </div>

        <AnimatePresence>
          {open && (
            <motion.nav
              id="nav-panel"
              aria-label="Principal"
              className={`pointer-events-auto ml-auto mt-2.5 flex w-[210px] origin-top-right flex-col gap-4 rounded-2xl p-7 md:hidden ${THEME} ${tone}`}
              initial={{ opacity: 0, scale: 0.94, y: -6 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: -6 }}
              transition={{ duration: 0.3, ease: [0.44, 0, 0.2, 1] }}
            >
              {nav.links.map((l) => (
                <NavLink key={l.label} label={l.label} href={l.href} onClick={() => setOpen(false)} big />
              ))}
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
