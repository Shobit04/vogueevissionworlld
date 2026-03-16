"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import { useReducedMotion } from "framer-motion";
import { PortfolioShowcase } from "@/sections/portfolio-showcase";

const Portfolio3D = dynamic(() => import("./portfolio-3d").then((m) => m.Portfolio3D), {
  ssr: false,
  loading: () => <PortfolioShowcase />,
});

function useCoarsePointer() {
  const [coarse, setCoarse] = React.useState(false);
  React.useEffect(() => {
    const mqCoarse = window.matchMedia?.("(pointer: coarse)");
    if (!mqCoarse) return;
    const mqAnyFine = window.matchMedia?.("(any-pointer: fine)");
    const mqAnyHover = window.matchMedia?.("(any-hover: hover)");

    const compute = () => {
      const coarsePointer = Boolean(mqCoarse.matches);
      const anyFine = Boolean(mqAnyFine?.matches);
      const anyHover = Boolean(mqAnyHover?.matches);
      setCoarse(coarsePointer && !anyFine && !anyHover);
    };

    compute();
    mqCoarse.addEventListener?.("change", compute);
    mqAnyFine?.addEventListener?.("change", compute);
    mqAnyHover?.addEventListener?.("change", compute);
    return () => {
      mqCoarse.removeEventListener?.("change", compute);
      mqAnyFine?.removeEventListener?.("change", compute);
      mqAnyHover?.removeEventListener?.("change", compute);
    };
  }, []);
  return coarse;
}

function useLowEndDevice() {
  const [lowEnd, setLowEnd] = React.useState(false);
  React.useEffect(() => {
    const cores = navigator.hardwareConcurrency ?? 8;
    const mem = (navigator as any).deviceMemory ?? 8;
    setLowEnd(cores <= 2 || mem <= 2);
  }, []);
  return lowEnd;
}

export function PortfolioExperience() {
  const reducedMotion = useReducedMotion();
  const coarsePointer = useCoarsePointer();
  const lowEnd = useLowEndDevice();

  const disable3D = Boolean(reducedMotion) || coarsePointer || lowEnd;
  return disable3D ? <PortfolioShowcase /> : <Portfolio3D />;
}
