"use client";

import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { hero } from "@/content/home";
import { Icon } from "./icons";
import { Button } from "./ui";
import { VideoModal } from "./video-modal";

/* Os quatro blocos do texto entram em sequência quando a cortina da abertura sobe. */
const enter = (i: number) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay: 1.95 + i * 0.09, ease: [0.22, 1, 0.36, 1] as const },
});

/*
  Fundo do hero: enquanto o loop de vídeo não existe, as cenas do storyboard se revezam
  a cada 4,5 s, com esmaecimento e uma aproximação lenta, como cortes de um vídeo.
*/
function Scenes() {
  const [i, setI] = useState(0);
  const [still, setStill] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      const t = setTimeout(() => setStill(true), 0);
      return () => clearTimeout(t);
    }
    const t = setInterval(() => setI((v) => (v + 1) % hero.scenes.length), 4500);
    return () => clearInterval(t);
  }, []);

  if (hero.loop) {
    return <video className="size-full object-cover" src={hero.loop} poster={hero.scenes[0].src} autoPlay muted loop playsInline />;
  }

  const s = hero.scenes[i];
  return (
    <AnimatePresence initial={false}>
      <motion.img
        key={i}
        src={s.src}
        alt=""
        className="absolute inset-0 size-full object-cover"
        style={{ objectPosition: s.focus }}
        initial={{ opacity: 0, scale: still ? 1 : 1.08 }}
        animate={{ opacity: 1, scale: 1, transition: { opacity: { duration: 1.2 }, scale: { duration: 6, ease: "linear" } } }}
        exit={{ opacity: 0, transition: { duration: 1.2 } }}
        fetchPriority={i === 0 ? "high" : "auto"}
      />
    </AnimatePresence>
  );
}

/*
  Hero de tela cheia do template: quadro de cantos 32 com 10 px de respiro, em parallax
  (o fundo desce 176 px enquanto o hero sai da tela). Na barra de vidro, o play da apresentação
  e o botão que leva a "Como funciona".
*/
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const [video, setVideo] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 176]);

  return (
    <section
      id="home"
      data-nav="dark"
      ref={ref}
      className="relative flex h-screen min-h-[640px] flex-col items-center justify-end gap-8 overflow-clip px-5 pb-5 pt-[120px] md:px-8 md:pb-8 md:pt-[130px] xl:px-0 xl:pb-[60px] xl:pt-0"
    >
      <div className="absolute inset-[10px] overflow-hidden rounded-[32px] bg-night">
        <motion.div className="absolute inset-x-0 -top-[24%] h-[148%]" style={{ y }}>
          <Scenes />
        </motion.div>
        {/* escurece o pé e puxa as cenas para o azul da marca, para o texto branco ler bem */}
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(0deg, rgb(5 15 23 / 0.92) 0%, rgb(5 15 23 / 0.55) 42%, rgb(5 15 23 / 0.15) 75%, rgb(5 15 23 / 0.35) 100%)",
          }}
        />
        <div aria-hidden className="absolute inset-0 bg-ocean opacity-25 mix-blend-color" />
      </div>

      <div className="relative flex w-full flex-col items-center gap-6 text-snow md:max-w-[600px] xl:max-w-[840px]">
        <motion.span {...enter(0)} className="inline-flex rounded-[5px] bg-[rgb(250_250_250/0.07)] px-2.5 py-[7px]">
          <span className="t-label whitespace-nowrap text-center opacity-80">{hero.eyebrow}</span>
        </motion.span>

        <motion.h1 {...enter(1)} className="flex flex-col items-center font-normal">
          <span className="t-hero block whitespace-nowrap text-center">{hero.line1}</span>
          <span className="flex items-center justify-center gap-3 md:gap-[18px] xl:gap-6">
            <span className="t-hero whitespace-nowrap">{hero.line2}</span>
            <span className="t-hero-accent whitespace-nowrap text-sky">{hero.accent}</span>
          </span>
        </motion.h1>

        <motion.p {...enter(2)} className="t-body max-w-[342px] text-center md:max-w-[592px] xl:max-w-[600px]">
          {hero.description}
        </motion.p>

        <motion.div
          {...enter(3)}
          className="flex w-full flex-col items-center gap-4 rounded-[18px] bg-glass px-2.5 pb-2.5 pt-4 backdrop-blur-[15px] md:w-[600px] md:flex-row md:justify-between md:py-2.5 md:pl-3 md:pr-2.5 xl:w-auto xl:justify-start xl:gap-[22px]"
        >
          <button type="button" onClick={() => setVideo(true)} className="group flex items-center gap-3 rounded-full pr-2 text-snow">
            <span className="flex size-11 items-center justify-center rounded-full bg-snow text-ink transition-colors duration-300 group-hover:bg-sky">
              <Icon name="play" size={16} className="translate-x-px fill-current" />
            </span>
            <span className="t-body whitespace-nowrap">{hero.play}</span>
          </button>
          <Button href="#como-funciona" icon="arrow-down" className="w-full md:w-auto">
            {hero.cta}
          </Button>
        </motion.div>
      </div>

      <VideoModal open={video} onClose={() => setVideo(false)} src={hero.video.src} poster={hero.video.poster} title={hero.play} />
    </section>
  );
}
