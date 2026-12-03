import type { ReactNode } from "react";
import { how } from "@/content/home";
import { Icon } from "./icons";
import { Lines } from "./ui";

/*
  As três telas de "Como funciona", na moldura das telas do app do template:
  a escola registra, a plataforma conecta os registros, a rede acompanha o mesmo caso.
*/

function Shell({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`flex w-full flex-col gap-4 overflow-hidden rounded-[28px] bg-night p-6 ring-1 ring-[rgb(73_228_255/0.16)] ${className}`}>
      <div className="flex items-center gap-4">
        <p className="t-16 flex flex-1 items-center gap-2 text-snow">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/simbolo-ciano-pequeno.svg" alt="" width={14} height={16} className="block" />
          <span>
            Integra <span className="text-sky">Cuidado</span>
          </span>
        </p>
        <span className="text-fog">
          <Icon name="bell" size={20} />
        </span>
      </div>
      <div className="flex flex-col gap-3">{children}</div>
    </div>
  );
}

function Head({ label, title }: { label: string; title: ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <p className="t-12 text-fog">{label}</p>
      <p className="t-32 text-snow">{title}</p>
    </div>
  );
}

function SkyButton({ children }: { children: string }) {
  return <p className="t-16 rounded-xl bg-sky p-[14px] text-center text-night">{children}</p>;
}

/* 1 · a escola registra o sinal */
export function PhoneRecord({ className }: { className?: string }) {
  const t = how.record;
  return (
    <Shell className={className}>
      <Head label={t.label} title={t.title} />
      <div className="flex items-center gap-4">
        <p className="t-12 flex-1 text-fog">{t.progress}</p>
        <span className="h-1 w-24 overflow-hidden rounded-[9px] bg-glass">
          <span className="block h-full w-2/3 rounded-[9px] bg-sky" />
        </span>
      </div>
      <div className="flex flex-col gap-4 rounded-[20px] bg-sky p-[22px] text-night">
        <div className="flex items-center gap-3">
          <p className="t-12 flex-1">{t.next.label}</p>
          <Icon name="book" size={24} />
        </div>
        <p className="t-22">{t.next.name}</p>
        <div className="flex items-center gap-3">
          <p className="t-12 flex-1">{t.next.time}</p>
          <Icon name="arrow-right" size={20} />
        </div>
      </div>
      <div className="flex flex-col">
        {t.rows.map((r) => (
          <div key={r.name} className="flex items-center gap-3 border-b border-line-dark py-3">
            <span className="flex size-[22px] shrink-0 items-center justify-center rounded-full border border-sky-strong bg-[rgb(0_200_231/0.1)] text-sky">
              <Icon name="check" size={12} />
            </span>
            <div className="flex flex-col gap-[3px]">
              <p className="t-16 text-snow">{r.name}</p>
              <p className="t-12 text-fog">{r.meta}</p>
            </div>
          </div>
        ))}
      </div>
      <p className="t-12 whitespace-pre text-fog">{t.later}</p>
    </Shell>
  );
}

/* 2 · a plataforma encontra os outros registros da mesma criança e avisa o Conselho */
export function PhoneConnect({ className }: { className?: string }) {
  const c = how.connect;
  return (
    <Shell className={className}>
      <Head label={c.label} title={<Lines lines={c.title} />} />
      <div className="flex items-center gap-4 rounded-2xl bg-glass p-[18px]">
        <span className="text-sky">
          <Icon name="users" size={28} />
        </span>
        <div className="flex flex-col gap-1">
          <p className="t-16 text-snow">{c.child.name}</p>
          <p className="t-12 text-fog">{c.child.meta}</p>
        </div>
      </div>
      <div className="flex flex-col gap-3">
        <p className="t-12 text-fog">{c.servicesLabel}</p>
        <div className="flex gap-[7px]">
          {c.services.map((d) => (
            <span key={d.s} className={`t-12 flex h-[38px] flex-1 items-center justify-center rounded-full ${d.on ? "bg-sky text-night" : "bg-glass text-fog"}`}>
              {d.s}
            </span>
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-2.5 border-y border-line-dark py-[18px]">
        <p className="t-12 text-fog">{c.noticeLabel}</p>
        <div className="flex items-center gap-4">
          <p className="t-32 flex-1 text-snow">{c.notice}</p>
          <span className="text-sky">
            <Icon name="bell" size={24} />
          </span>
        </div>
      </div>
      <p className="t-16 text-fog">{c.help}</p>
      <SkyButton>{c.button}</SkyButton>
    </Shell>
  );
}

/* 3 · a rede acompanha o mesmo caso (no lugar do sol do template, o símbolo da marca) */
export function PhoneFollow({ className }: { className?: string }) {
  const f = how.follow;
  return (
    <Shell className={className}>
      <Head label={f.label} title={<Lines lines={f.title} />} />
      <div className="flex h-[72px] items-center justify-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/simbolo-gradiente.svg" alt="" width={62} height={72} className="block" />
      </div>
      <p className="t-16 text-fog">{f.body}</p>
      <div className="flex flex-col gap-2 rounded-[18px] bg-glass p-5">
        <p className="t-12 text-fog">{f.action.label}</p>
        <p className="t-22 text-snow">{f.action.title}</p>
        <p className="t-12 text-fog">{f.action.time}</p>
      </div>
      <SkyButton>{f.button}</SkyButton>
    </Shell>
  );
}

export const phones = [PhoneRecord, PhoneConnect, PhoneFollow];
