import { redirect } from "next/navigation";
import { siteConfig } from "@/constants/Site";

export function GET() {
    redirect(siteConfig.resumePath);
}
