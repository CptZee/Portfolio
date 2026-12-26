"use client";

import ProjectImage from "@/components/projects/project-image";
import { useCallback, useId, useRef, useState } from "react";
import { Captions, ChevronLeft, ChevronRight, Expand, Play, X } from "lucide-react";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { getEmbedUrl } from "@/lib/project-media";
import type { ProjectMedia } from "@/types/portfolio";

const viewerButtonClass = "inline-flex min-h-8 min-w-8 items-center justify-center gap-1.5 rounded-md px-1.5 text-xs font-medium hover:bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-foreground aria-pressed:bg-muted aria-expanded:bg-muted";

export function ProjectGallery({ items, projectName }: { items: ProjectMedia[]; projectName: string }) {
    const [selected, setSelected] = useState(0);
    const [failed, setFailed] = useState<string | null>(null);
    const [enlarged, setEnlarged] = useState(false);
    const [showCaption, setShowCaption] = useState(true);
    const captionId = useId();
    const closeViewerRef = useRef<HTMLButtonElement>(null);

    const centerPreview = useCallback((preview: HTMLButtonElement | null) => {
        const strip = preview?.parentElement;
        if (!preview || !strip) return;
        strip.scrollTo({
            left: preview.offsetLeft - (strip.clientWidth - preview.offsetWidth) / 2,
        });
    }, []);

    if (!items.length) return null;
    const active = items[selected] ?? items[0];
    const embedUrl = active.kind === "embed" ? getEmbedUrl(active.source) : null;
    function select(index: number) {
        setSelected((index + items.length) % items.length);
        setFailed(null);
    }
    function renderViewer(inDialog: boolean) {
        const currentCaptionId = inDialog ? `${captionId}-dialog` : captionId;

        return (
            <div className="overflow-hidden rounded-xl border border-border bg-muted">
                <div>
                    <div className="relative min-w-0 overflow-hidden">
                        {active.kind === "image" ? (
                            <ProjectImage
                                src={active.source}
                                alt={active.alt}
                                width={inDialog ? 1920 : 1200}
                                height={inDialog ? 1080 : 675}
                                sizes={inDialog ? "95vw" : "(max-width: 768px) 100vw, 720px"}
                                className={`aspect-video w-full object-contain ${inDialog ? "max-h-[70dvh]" : ""}`}
                            />
                        ) : !inDialog && enlarged ? (
                            <div className="aspect-video w-full bg-black" />
                        ) : active.kind === "video" ? (
                            <video key={active.id} controls playsInline preload="none" poster={active.poster} aria-label={active.alt} className={`aspect-video w-full bg-black object-contain ${inDialog ? "max-h-[70dvh]" : ""}`} onError={() => setFailed(active.id)}>
                                <source src={active.source} />Your browser cannot play this video. <a href={active.source}>Open the video</a>.
                            </video>
                        ) : embedUrl ? (
                            <iframe key={active.id} title={active.alt} src={embedUrl} className={`aspect-video w-full ${inDialog ? "max-h-[70dvh]" : ""}`} loading="lazy" allow="fullscreen; encrypted-media; picture-in-picture" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
                        ) : <p role="status" className="p-6">This video provider cannot be embedded. <a href={active.source} target="_blank" rel="noopener noreferrer" className="underline">Open video</a></p>}
                        {!inDialog && active.kind === "image" && (
                            <button type="button" tabIndex={-1} aria-label="Open image in viewer" onClick={() => setEnlarged(true)} className="absolute inset-0 cursor-zoom-in" />
                        )}
                    </div>
                    <p
                        id={currentCaptionId}
                        hidden={!showCaption}
                        aria-live="polite"
                        className="border-t border-border bg-card px-3 py-2 text-sm leading-5 text-muted-foreground [overflow-wrap:anywhere]"
                    >
                        {active.caption || active.alt}
                    </p>
                    <div role="group" aria-roledescription="carousel" aria-label="Choose project media" className="relative flex min-w-0 snap-x snap-mandatory gap-2 overflow-x-auto overscroll-x-contain motion-safe:scroll-smooth [scrollbar-width:thin] border-t border-border bg-card p-2">
                        {items.map((item, index) => (
                            <button
                                key={item.id}
                                ref={selected === index ? centerPreview : undefined}
                                type="button"
                                onClick={() => select(index)}
                                aria-label={`Show ${item.kind === "image" ? "image" : "video"}: ${item.alt}`}
                                aria-pressed={selected === index}
                                className={`relative aspect-video w-24 shrink-0 snap-center overflow-hidden rounded-md border-2 sm:w-32 bg-muted ${selected === index ? "border-primary" : "border-transparent hover:border-border"}`}
                            >
                                {(item.kind === "image" || item.poster) && (
                                    <ProjectImage src={item.kind === "image" ? item.source : item.poster!} alt="" width={160} height={90} className="h-full w-full object-cover" sizes="(min-width: 640px) 128px, 96px" />
                                )}
                                {item.kind !== "image" && <span className="absolute inset-0 flex items-center justify-center bg-black/20"><Play aria-hidden="true" className="h-5 w-5 fill-white text-white" /></span>}
                            </button>
                        ))}
                    </div>
                </div>
                <div role="group" aria-label="Media viewer controls" className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 border-t border-border bg-card px-2 py-1.5">
                    <div className="flex items-center gap-0.5">
                        {items.length > 1 && (
                            <>
                                <button type="button" aria-label="Previous media" title="Previous media" onClick={() => select(selected - 1)} className={viewerButtonClass}>
                                    <ChevronLeft aria-hidden="true" className="h-4 w-4" />
                                </button>
                                <span aria-live="polite" className="whitespace-nowrap px-1 text-xs tabular-nums text-muted-foreground">{selected + 1} / {items.length}</span>
                                <button type="button" aria-label="Next media" title="Next media" onClick={() => select(selected + 1)} className={viewerButtonClass}>
                                    <ChevronRight aria-hidden="true" className="h-4 w-4" />
                                </button>
                            </>
                        )}
                    </div>
                    <div className="ml-auto flex items-center gap-0.5">
                        <button type="button" aria-label="Show caption" title={showCaption ? "Hide caption" : "Show caption"} aria-pressed={showCaption} aria-controls={currentCaptionId} onClick={() => setShowCaption(visible => !visible)} className={viewerButtonClass}>
                            <Captions aria-hidden="true" className="h-4 w-4" />
                            <span className="hidden sm:inline">Caption</span>
                        </button>
                        {inDialog ? (
                            <DialogClose ref={closeViewerRef} type="button" aria-label="Close viewer" title="Close viewer" className={viewerButtonClass}>
                                <X aria-hidden="true" className="h-4 w-4" />
                                <span className="hidden sm:inline">Close</span>
                            </DialogClose>
                        ) : (
                            <DialogTrigger asChild>
                                <button type="button" aria-label={`Expand ${active.kind === "image" ? "image" : "media"}: ${active.alt}`} title="Expand viewer" className={viewerButtonClass}>
                                    <Expand aria-hidden="true" className="h-4 w-4" />
                                    <span className="hidden sm:inline">Expand</span>
                                </button>
                            </DialogTrigger>
                        )}
                    </div>
                </div>
            </div>
        );
    }

    return (
        <section aria-label={`${projectName} media gallery`} className="my-8 space-y-4">
            <h2 className="font-heading text-3xl">Project showcase</h2>
            <Dialog open={enlarged} onOpenChange={setEnlarged}>
                {renderViewer(false)}
                <DialogContent
                    showCloseButton={false}
                    onOpenAutoFocus={event => {
                        event.preventDefault();
                        closeViewerRef.current?.focus();
                    }}
                    className="max-h-[calc(100dvh-1rem)] w-[calc(100%-1rem)] max-w-6xl gap-2 overflow-y-auto p-2 sm:p-4"
                >
                    <DialogTitle className="sr-only">{active.alt}</DialogTitle>
                    <DialogDescription className="sr-only">Enlarged media viewer for {projectName}.</DialogDescription>
                    {enlarged && renderViewer(true)}
                    {failed === active.id && (
                        <p role="status" className="text-sm">The video could not be played. <a href={active.source} target="_blank" rel="noopener noreferrer" className="underline">Open it directly</a>.</p>
                    )}
                </DialogContent>
            </Dialog>
            {failed === active.id && <p role="status" className="p-4 text-sm">The video could not be played. <a href={active.source} target="_blank" rel="noopener noreferrer" className="underline">Open it directly</a>.</p>}
            {active.kind !== "image" && <a href={active.source} target="_blank" rel="noopener noreferrer" className="inline-block text-sm underline underline-offset-4">Open video separately</a>}
        </section>
    );
}
