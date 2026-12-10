import Link from "next/link";
import { ArrowRight, BookOpen, FlaskConical, Gauge, GitBranch, Layers, ShieldCheck } from "lucide-react";

const competencies = [
  {
    title: "Software Architecture",
    description: "Separate the interface, workflow rules, and data storage so each layer can evolve independently.",
    project: "CHED Document Tracking",
    href: "/projects/ched",
    icon: Layers,
  },
  {
    title: "Automated Testing",
    description: "Use regression tests to catch stale prices, invalid quantities, and inconsistent stock updates.",
    project: "Seller’s Notebook",
    href: "/projects/sellers-notebook",
    icon: FlaskConical,
  },
  {
    title: "Security & Reliability",
    description: "Validate public submissions and use a shared rate limiter to handle repeated requests across server instances.",
    project: "My Little Surprises",
    href: "/projects/surprises",
    icon: ShieldCheck,
  },
  {
    title: "Continuous Integration",
    description: "Run build, lint, and type checks through GitHub Actions to catch issues early.",
    project: "My Little Surprises",
    href: "/projects/surprises",
    icon: GitBranch,
  },
  {
    title: "Performance",
    description: "Monitor hosted game servers and automate resource allocation across containerized instances.",
    project: "Game Server Hosting",
    href: "/projects/hosting",
    icon: Gauge,
  },
  {
    title: "Technical Documentation",
    description: "Document how authentication, rooms, and match state fit together with architecture diagrams and decision notes.",
    project: "Heartfleet",
    href: "/projects/heartfleet",
    icon: BookOpen,
  },
] as const;

export function EngineeringApproach() {
  return (
    <section
      id="engineering"
      aria-labelledby="engineering-heading"
      className="container my-14 space-y-8 py-10"
    >
      <div className="mx-auto max-w-[48rem] space-y-3 text-center">
        <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground">My development approach</p>
        <h2 id="engineering-heading" className="font-heading text-3xl leading-tight md:text-5xl">
          Engineering Beyond Functionality
        </h2>
        <p className="leading-7 text-muted-foreground">
          I build software with maintainability, reliability, security, and long-term scalability in mind.
        </p>
      </div>
      <div className="mx-auto grid max-w-5xl gap-4 sm:grid-cols-2">
        {competencies.map(({ title, description, project, href, icon: Icon }) => (
          <article key={title} className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-5 text-card-foreground sm:p-6">
            <Icon aria-hidden="true" className="h-6 w-6 text-muted-foreground" strokeWidth={1.5} />
            <h3 className="font-heading text-xl">{title}</h3>
            <p className="flex-1 text-sm leading-6 text-muted-foreground">{description}</p>
            <Link href={href} aria-label={`See ${title.toLowerCase()} in ${project}`} className="inline-flex w-fit items-center gap-2 rounded-sm text-sm font-medium underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">
              {project} <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
