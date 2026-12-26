"use client";

import { GridScan } from "../ui/gridscan";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

export function AnimatedHero() {
    const { resolvedTheme } = useTheme();
    const mounted = useSyncExternalStore(subscribe, () => true, () => false);

    if (!mounted) return null;

    const light = resolvedTheme === "light" || resolvedTheme === "retro" || resolvedTheme === "paper";
    const warm = resolvedTheme === "retro" || resolvedTheme === "paper";
    return (
        <GridScan
            sensitivity={0.55}
            lineThickness={1}
            linesColor={warm ? "#B88757" : light ? "#7194CF" : "#2F293A"}
            gridScale={0.1}
            scanColor={warm ? "#FF792B" : light ? "#526DFF" : "#FF9FFC"}
            scanOpacity={light ? 0.85 : 0.4}
            className={light ? "max-md:[--hero-mask:linear-gradient(transparent,black_22%,black_34%,#0002_45%,#0002_66%,black_80%,transparent)]" : undefined}
            style={light ? {
                opacity: 0.24,
                maskImage: "var(--hero-mask, radial-gradient(ellipse at 50% 55%, transparent 15%, #0003 38%, black 68%, #0006 100%))",
            } : undefined}
            enablePost={!light}
            bloomIntensity={light ? 0 : 0.6}
            chromaticAberration={0.002}
            noiseIntensity={light ? 0 : 0.01}
            lineJitter={light ? 0 : 0.1}
            scanGlow={0.5}
            scanSoftness={2}
            enableWebcam={false}
            showPreview={false}
        />
    );
}
