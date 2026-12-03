import { brand, closing } from "@/content/home";
import { Reveal } from "./reveal";
import { Button, Lines } from "./ui";

/* Fechamento do template: frase grande e um botão. Aqui é o contato com quem quer levar a rede para o município. */
export function Closing() {
  return (
    <section id="contato" className="sec-y wrap flex flex-col items-center gap-6 md:gap-12">
      <Reveal fade y={18} className="w-full">
        <p className="t-closing w-full text-balance text-center text-ink">
          <Lines lines={closing.title} />
        </p>
      </Reveal>
      <Reveal fade y={10} delay={0.1} className="w-full md:w-auto">
        <Button href={brand.email ? `mailto:${brand.email}` : "#contato"} variant="dark" icon="arrow-right" className="w-full md:w-auto">
          {closing.cta}
        </Button>
      </Reveal>
    </section>
  );
}
