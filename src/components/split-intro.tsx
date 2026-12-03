import type { ReactNode } from "react";
import { Pill } from "./ui";

/*
  Abertura de seção com título à esquerda e texto de 400 px à direita (desktop),
  texto alinhado à direita embaixo do título (tablet) e tudo empilhado (celular).
*/
export function SplitIntro({
  label,
  title,
  body,
  dark = false,
  pillGapMd = 24,
  className = "",
}: {
  label: ReactNode;
  title: ReactNode;
  body: ReactNode;
  dark?: boolean;
  pillGapMd?: 24 | 40;
  className?: string;
}) {
  return (
    <div className={`flex flex-col items-start gap-6 ${pillGapMd === 40 ? "md:gap-10 xl:gap-6" : ""} ${className}`}>
      <Pill variant={dark ? "dark" : "light"}>{label}</Pill>
      <div className="flex w-full flex-col items-start gap-6 md:items-end md:gap-10 xl:flex-row xl:items-end xl:gap-20">
        <h2 className={`t-h2 w-full font-normal xl:flex-1 ${dark ? "text-snow" : "text-ink"}`}>{title}</h2>
        <p className={`t-body w-full md:w-[400px] xl:shrink-0 ${dark ? "text-fog" : "text-muted"}`}>{body}</p>
      </div>
    </div>
  );
}
