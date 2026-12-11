import Link from "next/link";
import * as React from "react";

import { buttonVariants } from "@/components/ui/button";
import CustomTooltip from "../ui/custom-tooltip";
import { SocialLinks } from "@/constants/Socials";
import { cn } from "@/lib/utils";

export function SiteFooter({ className }: React.HTMLAttributes<HTMLElement>) {
    return (
        <footer className={cn(className)}>
            <div className="container flex items-center justify-center gap-8 mt-10 py-10 md:h-24">
                {SocialLinks.map((item, ind) => (
                    <CustomTooltip icon={item.icon} text={item.username} key={ind}>
                        <Link
                            href={item.link}
                            aria-label={`${item.name} · ${item.username}`}
                            target="_blank"
                            className={cn(
                                buttonVariants({
                                    variant: "ghost",
                                    size: "sm",
                                }),
                                "h-10 w-10 p-2"
                            )}
                        >
                            <item.icon aria-hidden="true" className="h-5 w-5" />
                        </Link>
                    </CustomTooltip>
                ))}
            </div>
        </footer>
    );
}
