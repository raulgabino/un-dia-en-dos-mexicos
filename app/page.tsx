"use client";

import React, { useState, useCallback, useRef, useEffect } from "react";
import { Scrollama, Step } from "react-scrollama";
import { motion, AnimatePresence } from "framer-motion";
import { SCENES } from "@/lib/constants";
import { useWindowSize } from "@/hooks/useWindowSize";
import ScrollProgress from "@/components/ScrollProgress";
import TimeIndicator from "@/components/TimeIndicator";
import NarrativeStep from "@/components/NarrativeStep";
import BarChart from "@/components/viz/BarChart";
import WaffleChart from "@/components/viz/WaffleChart";
import ButterflyChart from "@/components/viz/ButterflyChart";
import ScatterPlot from "@/components/viz/ScatterPlot";
import SmallMultiples from "@/components/viz/SmallMultiples";
import DualAxisTime from "@/components/viz/DualAxisTime";
import BumpChart from "@/components/viz/BumpChart";
import BoxPlot from "@/components/viz/BoxPlot";
import SummaryDash from "@/components/viz/SummaryDash";

interface StepData {
  sceneIndex: number;
  subStep: number;
}

const HeroSection = React.forwardRef<HTMLDivElement>(function HeroSection(_props, ref) {
  return (
    <div ref={ref} className="relative flex h-screen items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url(/images/hero.jpg)" }}
      />
      <div className="absolute inset-0 bg-[var(--bg)]/70" />
      <motion.div
        className="relative z-10 text-center px-4"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      >
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-4">
          Un D&iacute;a en{" "}
          <span className="text-[var(--accent-d1)]">Dos</span>{" "}
          <span className="text-[var(--accent-d10)]">M&eacute;xicos</span>
        </h1>
        <p className="text-base sm:text-lg text-[var(--text-muted)] max-w-xl mx-auto mb-8">
          Una experiencia interactiva basada en datos del libro{" "}
          <em>&quot;No Es Normal&quot;</em> de Viri R&iacute;os
        </p>
        <div className="flex justify-center gap-8 mb-12">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--accent-d1)] text-sm font-bold">
              S
            </span>
            <span className="text-sm text-[var(--text-muted)]">
              Sof&iacute;a &middot; Decil 1
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--accent-d10)] text-sm font-bold">
              R
            </span>
            <span className="text-sm text-[var(--text-muted)]">
              Rodrigo &middot; Decil 10
            </span>
          </div>
        </div>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="text-[var(--text-muted)] text-sm"
        >
          Scroll para comenzar &darr;
        </motion.div>
      </motion.div>
    </div>
  );
});

function Visualization({
  sceneId,
  subStep,
  width,
  height,
}: {
  sceneId: string;
  subStep: number;
  width: number;
  height: number;
}) {
  const isWide = width >= 1024;
  const panelW = isWide ? width * 0.56 - 80 : width - 32;
  const vizW = Math.min(panelW, 600);
  const vizH = Math.min(height * 0.7, 460);

  switch (sceneId) {
    case "desayuno":
      return <BarChart subStep={subStep} width={vizW} height={vizH} />;
    case "transporte":
      return <WaffleChart subStep={subStep} />;
    case "trabajo":
      return (
        <ButterflyChart subStep={subStep} width={vizW} height={vizH} />
      );
    case "jornada":
      return <ScatterPlot subStep={subStep} width={vizW} height={vizH} />;
    case "comida":
      return (
        <SmallMultiples subStep={subStep} width={vizW} height={vizH} />
      );
    case "banco":
      return <DualAxisTime subStep={subStep} width={vizW} height={vizH} />;
    case "empresa":
      return <BumpChart subStep={subStep} width={vizW} height={vizH} />;
    case "noche":
      return <BoxPlot subStep={subStep} width={vizW} height={vizH} />;
    case "epilogo":
      return <SummaryDash />;
    default:
      return null;
  }
}

export default function Home() {
  const [activeStep, setActiveStep] = useState<StepData>({
    sceneIndex: 0,
    subStep: 0,
  });
  const heroRef = useRef<HTMLDivElement>(null);
  const { width, height } = useWindowSize();
  const isDesktop = width >= 1024;

  // Reset to hero when scrolling back to top
  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActiveStep({ sceneIndex: 0, subStep: 0 });
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const onStepEnter = useCallback(
    ({ data }: { data: unknown }) => {
      setActiveStep(data as StepData);
    },
    []
  );

  const activeScene = SCENES[activeStep.sceneIndex];
  const activeTime = activeScene?.time ?? "";

  // Build all steps (skip hero, it's separate)
  const steps: { sceneIndex: number; subStep: number; scene: (typeof SCENES)[0] }[] =
    [];
  SCENES.forEach((scene, sceneIndex) => {
    if (scene.id === "hero") return;
    scene.steps.forEach((step) => {
      steps.push({ sceneIndex, subStep: step.subStep, scene });
    });
  });

  return (
    <main>
      <ScrollProgress />
      {activeStep.sceneIndex > 0 && <TimeIndicator time={activeTime} />}

      <HeroSection ref={heroRef} />

      <div className={`relative ${isDesktop ? "grid" : ""}`} style={isDesktop ? { gridTemplateColumns: "42% 58%" } : undefined}>
        {/* Narrative column (left on desktop) */}
        <div className="w-full">
          {/* Sticky visualization panel - desktop only (right column) */}
          {isDesktop && activeStep.sceneIndex > 0 && (
            <div className="fixed right-0 top-0 w-[58%] h-screen flex items-center justify-center pl-4 pr-12 py-8 pointer-events-none overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeScene?.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className="w-full flex items-center justify-center pointer-events-auto"
                >
                  <Visualization
                    sceneId={activeScene?.id ?? ""}
                    subStep={activeStep.subStep}
                    width={width}
                    height={height}
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          )}
          <Scrollama
            onStepEnter={onStepEnter}
            offset={0.5}
          >
            {steps.map((step) => {
              const stepData = step.scene.steps[step.subStep];
              const isActive =
                activeStep.sceneIndex === step.sceneIndex &&
                activeStep.subStep === step.subStep;

              return (
                <Step
                  key={`${step.sceneIndex}-${step.subStep}`}
                  data={{
                    sceneIndex: step.sceneIndex,
                    subStep: step.subStep,
                  }}
                >
                  <div>
                    {/* Scene title on first sub-step */}
                    {step.subStep === 0 && (
                      <div className="relative overflow-hidden">
                        {step.scene.image && (
                          <>
                            <div
                              className="absolute inset-0 bg-cover bg-center"
                              style={{ backgroundImage: `url(${step.scene.image})` }}
                            />
                            <div className="absolute inset-0 bg-gradient-to-b from-[var(--bg)]/30 via-[var(--bg)]/50 to-[var(--bg)]" />
                          </>
                        )}
                        <div className={`relative z-10 px-6 pb-4 ${step.scene.image ? "pt-40 sm:pt-56" : "pt-16"}`}>
                          <span className="text-xs font-mono text-[var(--gold)]">
                            {step.scene.time}
                          </span>
                          <h2 className="text-2xl font-bold mt-1">
                            {step.scene.title}
                          </h2>
                        </div>
                      </div>
                    )}

                    {/* Mobile: inline viz on first substep */}
                    {!isDesktop && step.subStep === 0 && (
                      <div className="px-4 py-4 flex justify-center">
                        <Visualization
                          sceneId={step.scene.id}
                          subStep={
                            activeStep.sceneIndex === step.sceneIndex
                              ? Math.max(activeStep.subStep, 1)
                              : 1
                          }
                          width={width - 32}
                          height={Math.min(height * 0.5, 400)}
                        />
                      </div>
                    )}

                    <NarrativeStep
                      sofia={stepData?.sofia}
                      rodrigo={stepData?.rodrigo}
                      dato={stepData?.dato}
                      active={isActive}
                    />
                  </div>
                </Step>
              );
            })}
          </Scrollama>

          {/* Footer */}
          <footer className="py-20 px-6 text-center text-sm text-[var(--text-muted)]">
            <p>
              Datos: <em>No Es Normal</em> de Viri R&iacute;os
            </p>
            <p className="mt-1">
              Fuentes: ENIGH, CNBV, INEGI Censos Econ&oacute;micos, ENOE
            </p>
            <p className="mt-3">
              <a
                href="https://github.com/Viri-Rios/NoEsNormal"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--accent-d10)] hover:underline"
              >
                Repositorio de datos
              </a>
            </p>
          </footer>
        </div>
      </div>
    </main>
  );
}
