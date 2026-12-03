"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef, type CSSProperties, type ReactNode } from "react";

const EASE = [0.22, 1, 0.36, 1] as const;

/*
  Entrada ao aparecer na tela, uma vez só.
  `fade` liga a opacidade (os cartões do mosaico e os passos do app); sem ela, só desliza
  (os cartões de benefício entram 40, 50 e 60 px abaixo; as perguntas do FAQ, 50 px à direita).
*/
export function Reveal({
  children,
  className,
  style,
  y = 0,
  x = 0,
  fade = false,
  delay = 0,
  duration = 0.9,
  amount = 0.2,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  y?: number;
  x?: number;
  fade?: boolean;
  delay?: number;
  duration?: number;
  amount?: number;
}) {
  return (
    <motion.div
      className={className}
      style={style}
      initial={{ opacity: fade ? 0 : 1, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/* Barra de gráfico que cresce de baixo para cima quando o gráfico aparece. */
export function GrowBar({ className, style, delay = 0 }: { className?: string; style?: CSSProperties; delay?: number }) {
  return (
    <motion.span
      className={className}
      style={{ ...style, originY: 1 }}
      initial={{ scaleY: 0 }}
      whileInView={{ scaleY: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.8, delay, ease: EASE }}
    />
  );
}

/*
  Foto em parallax: a caixa da imagem tem 124% da altura do quadro e anda 8% da própria altura
  para cima e para baixo enquanto o quadro atravessa a tela (49 px no cartão da caminhada,
  90 px na foto grande do desktop).
*/
export function ParallaxImage({
  src,
  alt = "",
  className = "",
  imgClassName = "",
  position = "50% 50%",
}: {
  src: string;
  alt?: string;
  className?: string;
  imgClassName?: string;
  position?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  return (
    <div ref={ref} className={`absolute inset-0 overflow-hidden ${className}`}>
      <motion.div className="absolute inset-x-0 -top-[12%] h-[124%]" style={{ y }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} className={`size-full object-cover ${imgClassName}`} style={{ objectPosition: position }} />
      </motion.div>
    </div>
  );
}
