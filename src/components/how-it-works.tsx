"use client";

import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { how } from "@/content/home";
import { phones } from "./phone";
import { Reveal } from "./reveal";
import { IsoGrid } from "./iso-grid";
import { SplitIntro } from "./split-intro";
import { Button, Lines } from "./ui";

/*
  "Como funciona", sobre a seção do app do template.
  Tablet e desktop: os três passos e o celular lado a lado, num bloco só centralizado na página
  (no template o celular ficava na borda direita, longe do texto). O celular fica preso no meio da
  altura da tela, que é a mesma linha que troca o passo ativo: o texto de cada passo cruza o celular
  na metade do tempo em que ele está ativo.
  Quando um passo cruza o meio da tela, o celular gira 180° no eixo Y e mostra a tela daquele passo,
  e o indicador de três pontos estica o ponto ativo. No celular cada passo traz a própria tela.
*/
const FLIP_EASE = [0.44, 0, 0.2, 1] as const;

/*
  Brilho ciano que sai de baixo das telas: o cartão é azul-escuro sobre o fundo azul-escuro e a borda
  sumia. O centro fica na borda de baixo do cartão (opaco), então a luz aparece embaixo e no pé das laterais. No desktop é um só,
  atrás da pilha das três telas, e não gira junto com elas.
*/
function Glow() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-x-[-6%] top-[calc(100%-150px)] -bottom-[110px] -z-10 bg-[radial-gradient(closest-side,rgb(0_200_231/0.5),rgb(0_200_231/0.18)_55%,transparent)] blur-2xl"
    />
  );
}

export function HowItWorks() {
  const [active, setActive] = useState(0);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  // o passo ativo é o último cujo topo já passou do meio da tela (antes do primeiro, vale o primeiro)
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const mid = window.innerHeight / 2;
      let next = 0;
      stepRefs.current.forEach((el, i) => {
        if (el && el.getBoundingClientRect().top < mid) next = i;
      });
      setActive(next);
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

  return (
    <section id="como-funciona" data-nav="dark" className="relative isolate scroll-mt-4 bg-night">
      {/* grade isométrica que fica parada na tela enquanto a seção passa
          (overflow-clip, não hidden: hidden vira contêiner de rolagem e o sticky para de acompanhar a tela) */}
      <div aria-hidden className="absolute inset-0 -z-10 overflow-clip">
        <div className="sticky top-0 h-screen">
          <IsoGrid />
        </div>
      </div>

      <div className="sec-y-128 wrap flex flex-col gap-8 xl:gap-12">
        <Reveal fade y={18}>
          <SplitIntro dark label={how.label} title={<Lines lines={how.title} />} body={how.body} className="pb-2" />
        </Reveal>

        <div className="flex flex-col items-start md:flex-row md:justify-center md:gap-[60px] xl:gap-24">
          <div className="flex w-full flex-col items-start md:w-auto md:flex-1 xl:w-[440px] xl:flex-none">
            {how.steps.map((s, i) => {
              const Phone = phones[i];
              return (
                <div
                  key={s.num}
                  ref={(el) => {
                    stepRefs.current[i] = el;
                  }}
                  data-step={i}
                  className="w-full"
                >
                  <Reveal fade y={18} className="flex flex-col items-start justify-center gap-5 pb-10 pt-6 md:gap-6 md:py-[230px]">
                    <p className="t-label text-fog">{s.num}</p>
                    <p className="t-step-title text-snow">{s.title}</p>
                    <p className="t-body text-fog md:max-w-[340px]">{s.body}</p>
                    <div className="relative isolate w-full pt-6 md:hidden">
                      <Glow />
                      <Phone />
                    </div>
                  </Reveal>
                </div>
              );
            })}
            <div className="flex w-full flex-col items-start gap-4">
              <Button href="#contato" icon="arrow-right" className="w-full md:w-auto">
                {how.cta}
              </Button>
              <p className="t-12 text-fog">{how.note}</p>
            </div>
          </div>

          <div className="sticky top-[max(96px,calc(50vh-262px))] isolate hidden h-[525px] w-[400px] shrink-0 md:block">
            <Glow />
            <div aria-hidden className="absolute -left-5 top-1/2 flex w-1.5 -translate-y-1/2 flex-col gap-2.5">
              {how.steps.map((s, i) => (
                <motion.span
                  key={s.num}
                  className="block w-1.5 rounded-full bg-sky"
                  initial={false}
                  animate={{ height: i === active ? 40 : 6 }}
                  transition={{ duration: 0.5, ease: FLIP_EASE }}
                />
              ))}
            </div>
            <div className="relative size-full" style={{ perspective: 1400 }}>
              {phones.map((Phone, i) => (
                <motion.div
                  key={i}
                  aria-hidden={i !== active}
                  className="absolute inset-0"
                  style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden", transformStyle: "preserve-3d" }}
                  initial={false}
                  animate={{ rotateY: i < active ? -180 : i > active ? 180 : 0 }}
                  transition={{ duration: 0.8, ease: FLIP_EASE }}
                >
                  <Phone className="h-full" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
