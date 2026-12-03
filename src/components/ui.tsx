import { Fragment, type ReactNode } from "react";
import { brand } from "@/content/home";
import { Icon, type IconName } from "./icons";

/*
  Botão do template: no hover uma faixa azul-clara sobe de baixo e cobre o botão,
  e o ícone rola para baixo (sai uma cópia, entra a outra).
*/
const buttonVariants = {
  light: "bg-snow text-ink",
  dark: "bg-ink text-snow hover:text-ink",
} as const;

export function Button({
  href = "#download",
  children,
  icon = "download",
  variant = "light",
  className = "",
  type,
}: {
  href?: string;
  children: string;
  icon?: IconName;
  variant?: keyof typeof buttonVariants;
  className?: string;
  type?: "submit";
}) {
  const inner = (
    <>
      <span
        aria-hidden
        className="absolute inset-x-0 top-[70px] h-[70px] rounded-[12px] bg-sky transition-transform duration-500 ease-[var(--ease-framer)] group-hover:-translate-y-[70px]"
      />
      <span className="t-button relative whitespace-nowrap">{children}</span>
      <span aria-hidden className="relative block size-[18px] overflow-hidden">
        <span className="absolute left-px top-px transition-transform duration-500 ease-[var(--ease-framer)] group-hover:translate-y-6">
          <Icon name={icon} size={16} />
        </span>
        <span className="absolute left-px -top-[25px] transition-transform duration-500 ease-[var(--ease-framer)] group-hover:translate-y-6">
          <Icon name={icon} size={16} />
        </span>
      </span>
    </>
  );
  const cls = `group relative isolate inline-flex h-[52px] items-center justify-center gap-3 overflow-hidden rounded-[12px] px-[22px] transition-colors duration-500 ${buttonVariants[variant]} ${className}`;
  if (type) {
    return (
      <button type={type} className={cls}>
        {inner}
      </button>
    );
  }
  return (
    <a href={href} className={cls}>
      {inner}
    </a>
  );
}

/* Pílula de rótulo acima dos títulos. Três fundos: sobre claro, sobre escuro e o cartão escuro do FAQ. */
const pillVariants = {
  light: "bg-[rgb(22_22_22/0.05)] text-muted",
  dark: "bg-[rgb(250_250_250/0.07)] text-fog",
  deep: "bg-deep text-fog",
} as const;

export function Pill({
  children,
  variant = "light",
  className = "",
}: {
  children: ReactNode;
  variant?: keyof typeof pillVariants;
  className?: string;
}) {
  return (
    <span className={`inline-flex w-fit shrink-0 rounded-[5px] px-2.5 py-[7px] ${pillVariants[variant]} ${className}`}>
      <span className="t-label whitespace-nowrap">{children}</span>
    </span>
  );
}

/* Texto com quebras de linha explícitas (o original usa <br> em alguns títulos). */
export function Lines({ lines }: { lines: string | readonly string[] }) {
  if (typeof lines === "string") return <>{lines}</>;
  return (
    <>
      {lines.map((l, i) => (
        <Fragment key={i}>
          {i > 0 && <br />}
          {l}
        </Fragment>
      ))}
    </>
  );
}

/* Os três recortes do símbolo (o mesmo desenho de public/brand/simbolo-*-pequeno.svg). */
const SYMBOL_PATHS = [
  "M0 13.7478C0 12.6776 0.567818 11.6886 1.48956 11.1535L6.2813 8.37171C8.26738 7.2187 10.75 8.65996 10.75 10.966V16.5296C10.75 17.5999 10.1822 18.5888 9.26042 19.1239L4.46869 21.9057C2.4826 23.0587 0 21.6175 0 19.3114V13.7478Z",
  "M16.125 4.38652C16.125 3.31629 16.6929 2.32736 17.6146 1.79224L20.0105 0.401337C20.9322 -0.133778 22.0678 -0.133779 22.9896 0.401336L41.5104 11.1535C42.4322 11.6886 43 12.6776 43 13.7478V17.3144C43 19.6204 40.5174 21.0617 38.5313 19.9086L31.3437 15.7359C29.3576 14.5829 26.875 16.0242 26.875 18.3302V19.6501C26.875 20.7203 27.4428 21.7092 28.3646 22.2443L41.5104 29.8761C42.4322 30.4112 43 31.4001 43 32.4704V35.2522C43 36.3224 42.4322 37.3114 41.5104 37.8465L39.1146 39.2374C38.1928 39.7725 37.0572 39.7725 36.1354 39.2374L17.6146 28.4852C16.6929 27.9501 16.125 26.9611 16.125 25.8909V4.38652Z",
  "M0 32.4704C0 31.4001 0.567818 30.4112 1.48956 29.8761L6.71874 26.8403C8.51041 25.8002 10.75 27.1004 10.75 29.1806C10.75 30.1461 11.2622 31.0382 12.0937 31.521L27.7813 40.6283C29.7674 41.7813 29.7674 44.6638 27.7813 45.8168L22.9896 48.5987C22.0678 49.1338 20.9322 49.1338 20.0105 48.5987L1.48957 37.8465C0.56782 37.3114 0 36.3224 0 35.2522V32.4704Z",
];

/*
  Logo horizontal da Rede Integra Cuidado, com as medidas da prancha do Figma (símbolo de 43 x 49,
  8 px até o texto, "REDE" em Nova Mono 16 e "INTEGRA CUIDADO" em Nova Square 28).
  `height` é a altura do símbolo; o resto escala junto. O símbolo vem em ciano ou branco (arquivo), ou "atual": desenhado na página com a cor do texto
  (`symbolClassName`), para o menu trocar a cor com transição.
*/
export function Logo({
  height = 49,
  symbol = "ciano",
  symbolClassName = "",
  className = "",
}: {
  height?: number;
  symbol?: "ciano" | "branco" | "atual";
  symbolClassName?: string;
  className?: string;
}) {
  const k = height / 49;
  return (
    <span role="img" aria-label={brand.name} className={`inline-flex items-start whitespace-nowrap ${className}`} style={{ gap: 8 * k }}>
      {symbol === "atual" ? (
        <svg
          aria-hidden
          viewBox="0 0 43 49"
          width={Math.round(43 * k * 10) / 10}
          height={Math.round(49 * k * 10) / 10}
          fill="currentColor"
          className={`block shrink-0 ${symbolClassName}`}
          style={{ marginTop: 1 * k }}
        >
          {SYMBOL_PATHS.map((d) => (
            <path key={d.slice(0, 16)} d={d} />
          ))}
        </svg>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={`/brand/simbolo-${symbol}-pequeno.svg`}
          alt=""
          width={Math.round(43 * k * 10) / 10}
          height={Math.round(49 * k * 10) / 10}
          className="block shrink-0"
          style={{ marginTop: 1 * k }}
        />
      )}
      <span aria-hidden className="flex flex-col" style={{ lineHeight: 1.204 }}>
        <span className="font-[family-name:var(--font-brand-mono)]" style={{ fontSize: 16 * k, marginLeft: 2 * k }}>
          REDE
        </span>
        <span className="font-[family-name:var(--font-brand)]" style={{ fontSize: 28 * k, marginTop: -3.3 * k }}>
          INTEGRA CUIDADO
        </span>
      </span>
    </span>
  );
}
