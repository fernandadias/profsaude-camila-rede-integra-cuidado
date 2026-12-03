"use client";

import { useState } from "react";
import { stories } from "@/content/home";
import { Icon } from "./icons";
import { ParallaxImage, Reveal } from "./reveal";
import { IsoGrid } from "./iso-grid";
import { SplitIntro } from "./split-intro";
import { Lines } from "./ui";
import { VideoModal } from "./video-modal";

type StoryData = (typeof stories)[number];

/* Marcos da história, nos cartões de hábito de vidro do template. */
function Marks({ items, align }: { items: StoryData["marks"]; align: "start" | "end" }) {
  return (
    <div className={`flex w-full flex-col gap-1.5 ${align === "end" ? "items-end" : "items-start"}`}>
      {items.map((m) => (
        <div key={m.name} className="flex w-[230px] items-center gap-3 rounded-[18px] bg-glass p-4 backdrop-blur-[15px]">
          <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-sky text-ink">
            <Icon name="check" size={16} />
          </span>
          <div className="flex flex-col gap-[3px]">
            <p className="text-[13px] font-medium leading-[18.2px] tracking-[-0.1px] text-snow">{m.name}</p>
            <p className="text-[11px] leading-[15.4px] tracking-[-0.1px] text-fog">{m.meta}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

/* História 1: a linha do tempo da plataforma na web, no cartão de vidro do gráfico do template. */
function WebCard({ web }: { web: Extract<StoryData, { web: unknown }>["web"] }) {
  return (
    <div className="flex w-full flex-col gap-3 rounded-[24px] bg-glass p-6 backdrop-blur-[15px] md:w-[400px]">
      <div className="flex flex-col items-start gap-1.5 md:flex-row md:items-center md:gap-4">
        <p className="t-22 text-snow md:flex-1">{web.title}</p>
        <p className="t-12 whitespace-nowrap text-snow">{web.count}</p>
      </div>
      <div className="flex flex-col">
        {web.rows.map((r, i) => (
          <div key={i} className="grid grid-cols-[40px_1fr] items-baseline gap-3 border-t border-[rgb(247_250_252/0.12)] py-2.5">
            <p className="t-12 uppercase text-fog">{r.when}</p>
            <div className="flex flex-col gap-[3px]">
              <p className="t-16 flex items-center gap-2 text-snow">
                {r.when === "hoje" && <span aria-hidden className="size-1.5 rounded-full bg-sky" />}
                {r.who}
              </p>
              <p className="t-12 text-fog">{r.what}</p>
            </div>
          </div>
        ))}
      </div>
      <p className="t-12 text-center text-snow">{web.text}</p>
    </div>
  );
}

/* História 2: o alerta como ele chega no celular. */
function AppCard({ app }: { app: Extract<StoryData, { app: unknown }>["app"] }) {
  return (
    <div className="flex w-full flex-col gap-4 rounded-[24px] bg-glass p-6 backdrop-blur-[15px] md:w-[400px]">
      <div className="flex items-center gap-2">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/simbolo-ciano-pequeno.svg" alt="" width={14} height={16} className="block" />
        <p className="t-12 flex-1 text-snow">{app.label}</p>
        <p className="t-12 text-fog">{app.when}</p>
      </div>
      <div className="flex flex-col gap-1.5">
        <p className="t-22 text-snow">{app.name}</p>
        <p className="t-12 text-fog">{app.meta}</p>
      </div>
      <p className="t-16 rounded-xl bg-sky p-[14px] text-center text-night">{app.button}</p>
      <p className="t-12 text-center text-snow">{app.text}</p>
    </div>
  );
}

/*
  Seção de cada história, sobre o bloco da foto grande do template (Philosophy):
  pôster em parallax, play no centro, marcos num canto e um pedaço da plataforma no outro.
  A história 2 é espelhada (o Seu Antônio está à esquerda do quadro) e fica no fundo escuro.
*/
export function Story({ data }: { data: StoryData }) {
  const [open, setOpen] = useState(false);
  const dark = data.dark;

  return (
    <section id={data.id} data-nav={dark ? "dark" : undefined} className={`relative isolate scroll-mt-4 ${dark ? "overflow-clip bg-night" : ""}`}>
      {dark && (
        <div aria-hidden className="absolute inset-0 -z-10">
          <IsoGrid />
        </div>
      )}
      <div className="sec-y wrap flex flex-col gap-10 md:gap-14 xl:gap-[72px]">
        <Reveal fade y={18}>
          <SplitIntro dark={dark} label={data.label} title={<Lines lines={data.title} />} body={data.body} pillGapMd={40} />
        </Reveal>

        <div
          data-nav="dark"
          className={`relative isolate flex h-[930px] flex-col items-center justify-between overflow-hidden rounded-[24px] bg-night p-5 md:h-[600px] xl:h-[900px] xl:p-8 ${
            data.mirror ? "md:items-end" : "md:items-start"
          }`}
        >
          <ParallaxImage src={data.video.poster} position={data.focus} className="-z-10 rounded-[32px]" />
          {/* puxa o quadro para o azul da marca e dá contraste aos cartões de vidro */}
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[rgb(5_15_23/0.28)]" />
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-ocean opacity-25 mix-blend-color" />

          <Marks items={data.marks} align={data.mirror ? "start" : "end"} />

          {/* no tablet o quadro é baixo e o cartão ocupa a metade dele, então o play vai para o lado livre */}
          <button
            type="button"
            onClick={() => setOpen(true)}
            className={`group absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-3 xl:left-1/2 ${
              data.mirror ? "md:left-[30%]" : "md:left-[70%]"
            }`}
          >
            <span className="flex size-[76px] items-center justify-center rounded-full bg-snow text-ink transition-all duration-300 ease-[var(--ease-framer)] group-hover:scale-105 group-hover:bg-sky">
              <Icon name="play" size={26} className="translate-x-0.5 fill-current" />
            </span>
            <span className="t-label whitespace-nowrap rounded-[5px] bg-glass px-2.5 py-[7px] text-snow backdrop-blur-[15px]">{data.play}</span>
          </button>

          {"web" in data ? <WebCard web={data.web} /> : <AppCard app={data.app} />}
        </div>
      </div>

      <VideoModal open={open} onClose={() => setOpen(false)} src={data.video.src} poster={data.video.poster} title={data.play} />
    </section>
  );
}
