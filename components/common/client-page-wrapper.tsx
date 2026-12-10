"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface ClientPageWrapperProps {
    children: ReactNode;
}

const pageVariants = {
    initial: {
        y: 8,
    },
    animate: {
        y: 0,
        transition: {
            duration: 0.5,
            ease: "easeInOut" as const,
        },
    },
};

export const ClientPageWrapper = ({ children }: ClientPageWrapperProps) => {
    return (
        <motion.div
            initial="initial"
            animate="animate"
            variants={pageVariants}
            className="w-full"
        >
            {children}
        </motion.div>
    );
};
