import { audience } from "@/content/home";
import { Icon } from "./icons";
import { Reveal } from "./reveal";
import { Pill } from "./ui";

/*
  "Para quem é": os três cartões de benefício do template, com 290 px de altura mínima
  (no tablet o texto pede uma linha a mais). Entram subindo 40, 50 e 60 px.
*/
export function Audience() {
  return (
    <section id="para-quem" className="sec-y wrap flex scroll-mt-4 flex-col gap-8 xl:gap-10">
      <Reveal fade y={18} className="flex flex-col items-start gap-4 pb-2">
        <Pill>{audience.label}</Pill>
        <h2 className="t-h2 font-normal text-ink">{audience.title}</h2>
      </Reveal>
      <div className="flex flex-col gap-4 md:flex-row">
        {audience.cards.map((c, i) => (
          <Reveal key={c.title} y={40 + i * 10} className="flex-1">
            <article className="flex min-h-[290px] flex-col gap-[72px] rounded-[20px] bg-mist p-8 text-ink">
              <Icon name={c.icon} size={32} stroke={1.4} />
              <div className="flex flex-col gap-3">
                <h3 className="text-[22px] font-medium leading-[26.4px] tracking-[-0.6px]">{c.title}</h3>
                <p className="t-body text-muted">{c.text}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
