import { Audience } from "@/components/audience";
import { Closing } from "@/components/closing";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { HowItWorks } from "@/components/how-it-works";
import { Intro } from "@/components/intro";
import { Motion } from "@/components/motion-config";
import { Nav } from "@/components/nav";
import { Story } from "@/components/story";
import { stories } from "@/content/home";

/*
  Site da Rede Integra Cuidado: hero, para quem é, como funciona, as duas histórias e contato.
  Ainda faltam, na ordem combinada: a plataforma (mosaico de telas, entre as duas histórias),
  medir a rede (IGI e MMGI) e perguntas da gestão. Os blocos do template estão em pessoal/projetos/ritmere-clone.
*/
export default function Home() {
  return (
    <Motion>
      <Intro />
      <Nav />
      <main>
        <Hero />
        <Audience />
        <HowItWorks />
        <Story data={stories[0]} />
        <Story data={stories[1]} />
        <Closing />
      </main>
      <Footer />
    </Motion>
  );
}
