"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface AnimatedSectionProps {
    children: ReactNode;
    className?: string;
    delay?: number;
    direction?: "up" | "down" | "left" | "right";
    id?: string;
}

export const AnimatedSection = ({
    children,
    className = "",
    delay = 0,
    direction = "up",
    id,
}: AnimatedSectionProps) => {
    const directionOffset = {
        up: { y: 12 },
        down: { y: -12 },
        left: { x: 12 },
        right: { x: -12 },
    };

    const initialOffset = directionOffset[direction];

    return (
        <motion.div
            id={id}
            className={className}
            initial={initialOffset}
            whileInView={{
                x: 0,
                y: 0,
                transition: {
                    duration: 0.8,
                    delay,
                    ease: "easeOut" as const,
                },
            }}
            viewport={{ once: true, margin: "-100px" }}
        >
            {children}
        </motion.div>
    );
};
