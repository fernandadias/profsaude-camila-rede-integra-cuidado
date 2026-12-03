"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";

// respeita "reduzir movimento" do sistema
export function Motion({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
