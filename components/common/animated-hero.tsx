"use client";

import dynamic from "next/dynamic";
import { useReducedMotion } from "framer-motion";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";

const GridScan = dynamic(() => import("../ui/gridscan").then(module => module.GridScan), { ssr: false });

const subscribe = () => () => {};

export function AnimatedHero() {
    const { resolvedTheme } = useTheme();
    const mounted = useSyncExternalStore(subscribe, () => true, () => false);

    const reduceMotion = useReducedMotion();
    if (!mounted || reduceMotion) return null;

    if (resolvedTheme === "light" || resolvedTheme === "retro"
        || resolvedTheme === "paper"
    ) {
        return null;
    }

    return (
        <GridScan
            sensitivity={0.55}
            lineThickness={1}
            linesColor="#2F293A"
            gridScale={0.1}
            scanColor="#FF9FFC"
            scanOpacity={0.4}
            enablePost
            bloomIntensity={0.6}
            chromaticAberration={0.002}
            noiseIntensity={0.01}
            lineJitter={0.1}
            scanGlow={0.5}
            scanSoftness={2}
            enableWebcam={false}
            showPreview={false}
        />
    );
}
