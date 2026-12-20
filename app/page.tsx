import { Suspense } from "react";
import { SectionLoading } from "@/components/common/page-loading";
import { FeaturedProjects, ServiceHighlights, FeaturedExperience } from "@/components/home/database-sections";
import { EngineeringApproach } from "@/components/home/engineering-approach";
import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/utils";

import { featuredSkills } from "@/constants/Skills";
import { AnimatedSection } from "@/components/common/animated-section";
import { buttonVariants } from "@/components/ui/button";
import { AnimatedText } from "@/components/common/animated-text";
import { ClientPageWrapper } from "@/components/common/client-page-wrapper";
import { pagesConfig } from "@/constants/Pages";
import { siteConfig } from "@/constants/Site";
import { Icons } from "@/components/common/icons";

import SkillsCard from "@/components/skill/skills-card";
import profileImg from "@/public/profile-img.png";
import { AnimatedHero } from "@/components/common/animated-hero";

export const metadata: Metadata = {
    alternates: { canonical: "/" },
  title: `${pagesConfig.home.metadata.title}`,
  description:
    "Aaron James R. Mission builds backend systems, full-stack web applications, and C# gameplay systems.",
};

export default function Home() {
  return (
    <ClientPageWrapper>
      <section className="relative w-screen min-h-[calc(100svh-5rem)] py-6 md:min-h-screen md:py-24 overflow-hidden flex items-center -ml-[calc(50vw-50%)]">
        {/* Background */}
        <div className="absolute inset-0 z-0">
          <AnimatedHero />
        </div>
        <div className="relative z-10 mx-auto w-full max-w-[64rem] px-5 md:px-8">
          <div className="flex flex-col items-center gap-3 text-center md:-mt-20 md:gap-4 md:px-8">
            <Image
              src={profileImg}
              height={100}
              width={100}
              sizes="(max-width: 480px) 60vw, 256px"
              className="h-auto w-[clamp(7rem,19svh,10rem)] rounded-full border-4 border-primary bg-primary md:mb-2 md:w-[60%] md:max-w-[16rem] md:border-8"
              alt="Aaron James R. Mission - Software Engineer"
              priority
            />
            <AnimatedText
              as="h1"
              delay={0.2}
              className="text-balance font-heading text-3xl sm:text-5xl md:text-6xl lg:text-7xl"
            >
              Aaron James R. Mission
            </AnimatedText>
            <AnimatedText
              as="p"
              delay={0.4}
              className="font-heading text-base sm:text-xl md:text-xl lg:text-2xl"
            >
              Software Engineer
            </AnimatedText>
            <div className="max-w-[42rem] text-center md:mt-4">
              <p className="text-sm leading-normal text-foreground/85 sm:text-base md:text-muted-foreground">
                I build backend systems and full-stack web applications, and develop gameplay systems in C# and Unity. My work spans enterprise workflows, seller tools with PostgreSQL, and quest progression for a commercial game.
              </p>
            </div>

            <div className="mt-2 flex flex-col items-center justify-center gap-3 max-sm:[&_a]:w-48 sm:flex-row sm:space-x-4 md:mt-10">
              <AnimatedText delay={0.6}>
                <a
                  href={siteConfig.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(buttonVariants({ size: "lg" }))}
                >
                  <Icons.post className="w-4 h-4 mr-2" /> Resume
                </a>
              </AnimatedText>
              <AnimatedText delay={0.8}>
                <Link
                  href="#projects"
                  rel="noreferrer"
                  className={cn(
                    buttonVariants({
                      variant: "outline",
                      size: "lg",
                    })
                  )}
                >
                  <Icons.chevronDown aria-hidden="true" className="w-4 h-4 mr-2" /> Flagship projects
                </Link>
              </AnimatedText>
            </div>
            <AnimatedText delay={1.2}>
              <Icons.chevronDown className="hidden h-6 w-6 md:mt-10 md:block" />
            </AnimatedText>
          </div>
        </div>
      </section>

      <AnimatedSection
        direction="up"
        className="container space-y-6 bg-muted py-10 my-14"
        id="projects"
      >
        <div className="mx-auto flex max-w-[58rem] flex-col items-center space-y-4 text-center">
          <AnimatedText
            as="h2"
            className="font-heading text-3xl leading-[1.1] sm:text-3xl md:text-6xl"
          >
            Flagship Projects
          </AnimatedText>
          <AnimatedText
            as="p"
            delay={0.2}
            className="max-w-[85%] leading-normal text-muted-foreground sm:text-lg sm:leading-7"
          >
            {pagesConfig.projects.description}
          </AnimatedText>
        </div>
        <div className="w-full">
          <Suspense fallback={<SectionLoading label="Loading projects" />}><FeaturedProjects /></Suspense>
        </div>
        <AnimatedText delay={0.4} className="flex justify-center">
          <Link href="/projects" className={cn(buttonVariants({ variant: "outline" }), "rounded-xl")}>
            <Icons.arrowRight aria-hidden="true" className="mr-2 h-4 w-4" /> View all projects
          </Link>
        </AnimatedText>
      </AnimatedSection>

      <AnimatedSection
        direction="up"
        className="container space-y-6 py-10 my-14"
        id="experience"
      >
        <div className="mx-auto flex max-w-[58rem] flex-col items-center space-y-4 text-center">
          <AnimatedText
            as="h2"
            className="font-heading text-3xl leading-[1.1] sm:text-3xl md:text-6xl"
          >
            {pagesConfig.experience.title}
          </AnimatedText>
          <AnimatedText
            as="p"
            delay={0.2}
            className="max-w-[85%] leading-normal text-muted-foreground sm:text-lg sm:leading-7"
          >
            {pagesConfig.experience.description}
          </AnimatedText>
        </div>
        <Suspense fallback={<SectionLoading label="Loading experience" variant="timeline" />}><FeaturedExperience /></Suspense>
        <AnimatedText delay={0.4} className="flex justify-center">
          <Link href="/experience" className={cn(buttonVariants({ variant: "outline" }), "rounded-xl")}>
            <Icons.arrowRight aria-hidden="true" className="mr-2 h-4 w-4" /> View all experience
          </Link>
        </AnimatedText>
      </AnimatedSection>

      <EngineeringApproach />

      <AnimatedSection
        direction="up"
        className="container space-y-6 bg-muted py-10 my-14"
        id="services"
      >
        <div className="mx-auto flex max-w-[58rem] flex-col items-center space-y-4 text-center">
          <AnimatedText as="h2" className="font-heading text-3xl leading-[1.1] sm:text-3xl md:text-6xl">
            Websites, games &amp; apps made for you
          </AnimatedText>
          <AnimatedText as="p" delay={0.2} className="max-w-[85%] leading-normal text-muted-foreground sm:text-lg sm:leading-7">
            From a thoughtful digital gift to your next online business, game, or mobile app. Find a starting point and let&apos;s bring your idea to life.
          </AnimatedText>
        </div>
        <Suspense fallback={<SectionLoading label="Loading service packages" />}><ServiceHighlights /></Suspense>
        <div className="flex justify-center">
          <Link href="/services#project-brief" className={cn(buttonVariants({ size: "lg" }))}>
            Let&apos;s discuss your project <Icons.arrowRight aria-hidden="true" className="ml-2 h-4 w-4" />
          </Link>
        </div>
      </AnimatedSection>

      <AnimatedSection
        direction="up"
        className="container space-y-6 bg-muted py-10 my-14"
        id="skills"
      >
        <div className="mx-auto flex max-w-[58rem] flex-col items-center space-y-4 text-center">
          <AnimatedText
            as="h2"
            className="font-heading text-3xl leading-[1.1] sm:text-3xl md:text-6xl"
          >
            {pagesConfig.skills.title}
          </AnimatedText>
          <AnimatedText
            as="p"
            delay={0.2}
            className="max-w-[85%] leading-normal text-muted-foreground sm:text-lg sm:leading-7"
          >
            {pagesConfig.skills.description}
          </AnimatedText>
        </div>
        <SkillsCard skills={featuredSkills} />
        <AnimatedText delay={0.4} className="flex justify-center">
          <Link href="/skills" className={cn(buttonVariants({ variant: "outline" }), "rounded-xl")}>
            <Icons.arrowRight aria-hidden="true" className="mr-2 h-4 w-4" /> View all skills
          </Link>
        </AnimatedText>
      </AnimatedSection>
    </ClientPageWrapper>
  );
}
