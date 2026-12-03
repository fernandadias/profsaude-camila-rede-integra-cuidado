"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { Icon } from "./icons";

/*
  Janela do vídeo. Fecha com Esc, com o "x" ou clicando fora.
  Na proporção dos vídeos (2,35:1, a mesma dos quadros do storyboard), para não cortar as laterais,
  onde entram as notificações da plataforma. Sem `src` (vídeo ainda em produção), mostra o pôster com o aviso.
*/
export function VideoModal({
  open,
  onClose,
  src,
  poster,
  title,
}: {
  open: boolean;
  onClose: () => void;
  src: string;
  poster: string;
  title: string;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  // o portal só existe no navegador (no servidor não há document.body)
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
      prev?.focus();
    };
  }, [open, onClose]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={title}
          className="fixed inset-0 z-[150] flex items-center justify-center bg-[rgb(5_15_23/0.88)] p-5 backdrop-blur-md md:p-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={onClose}
        >
          <motion.div
            className="relative aspect-[47/20] w-full max-w-[1280px] overflow-hidden rounded-[24px] bg-night"
            initial={{ scale: 0.96, y: 12 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.96, y: 12 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            {src ? (
              <video className="size-full object-contain" src={src} poster={poster} controls autoPlay playsInline />
            ) : (
              <>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={poster} alt="" className="size-full object-cover opacity-60" />
                <span className="t-label absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-[5px] bg-[rgb(250_250_250/0.12)] px-3 py-2 text-snow backdrop-blur-[15px]">
                  Vídeo em produção
                </span>
              </>
            )}
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Fechar vídeo"
              className="absolute right-3 top-3 flex size-11 items-center justify-center rounded-full bg-snow text-ink transition-colors duration-300 hover:bg-sky"
            >
              <Icon name="x" size={20} />
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
