"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { ProjectCategory } from "@/sanity/queries";

export interface ProjectSlide {
    id: string;
    title: string;
    description: string;
    image: string;
    alt: string;
    category: ProjectCategory;
    designStory?: string | null;
    materials?: (string | null)[] | null;
    finishes?: (string | null)[] | null;
}

interface ProjectSlideshowProps {
    slides: ProjectSlide[];
}

const categories: { value: ProjectCategory | "all"; label: string }[] = [
    { value: "all", label: "All Projects" },
    { value: "kitchen", label: "Kitchens" },
    { value: "bathroom", label: "Bathrooms" },
    { value: "living", label: "Living Spaces" },
    { value: "other", label: "Other Projects" },
];

const categoryLabels: Record<ProjectCategory, string> = {
    kitchen: "Kitchen",
    bathroom: "Bathroom",
    living: "Living space",
    other: "Other project",
};

export default function ProjectSlideshow({
    slides,
}: ProjectSlideshowProps) {
    const [category, setCategory] = useState<ProjectCategory | "all">("all");
    const [activeIndex, setActiveIndex] = useState(0);
    const [selectedProject, setSelectedProject] =
        useState<ProjectSlide | null>(null);
    const dialogRef = useRef<HTMLDialogElement>(null);
    const visibleSlides =
        category === "all"
            ? slides
            : slides.filter((slide) => slide.category === category);
    const activeSlide = visibleSlides[activeIndex];

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        if (selectedProject && !dialog.open) {
            dialog.showModal();
        } else if (!selectedProject && dialog.open) {
            dialog.close();
        }
    }, [selectedProject]);

    const changeCategory = (nextCategory: ProjectCategory | "all") => {
        setCategory(nextCategory);
        setActiveIndex(0);
    };

    const moveSlide = (direction: -1 | 1) => {
        setActiveIndex(
            (current) =>
                (current + direction + visibleSlides.length) %
                visibleSlides.length,
        );
    };

    return (
        <>
            <section aria-label="Roomscape Studios project gallery">
                <div
                    className="mb-6 flex flex-wrap gap-2"
                    role="group"
                    aria-label="Filter projects by category"
                >
                    {categories.map((item) => (
                        <button
                            key={item.value}
                            type="button"
                            onClick={() => changeCategory(item.value)}
                            aria-pressed={category === item.value}
                            className={`rounded-full border px-4 py-2 text-sm transition ${
                                category === item.value
                                    ? "border-stone-900 bg-stone-900 text-white"
                                    : "border-stone-300 bg-white text-stone-700 hover:border-stone-500"
                            }`}
                        >
                            {item.label}
                        </button>
                    ))}
                </div>

                {activeSlide ? (
                    <div className="relative overflow-hidden rounded-lg bg-stone-900">
                        <div className="relative aspect-[4/3] sm:aspect-[16/9]">
                            <Image
                                src={activeSlide.image}
                                alt={activeSlide.alt}
                                fill
                                priority={activeIndex === 0}
                                sizes="(max-width: 1280px) 100vw, 1280px"
                                className="object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                            <div className="absolute bottom-0 left-0 right-0 p-8 text-white sm:p-12">
                                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-stone-200">
                                    {categoryLabels[activeSlide.category]}
                                </p>
                                <h2 className="text-3xl font-semibold sm:text-5xl">
                                    {activeSlide.title}
                                </h2>
                                <p className="mt-4 max-w-2xl text-sm leading-7 text-stone-200 sm:text-lg">
                                    {activeSlide.description}
                                </p>
                                <button
                                    type="button"
                                    onClick={() =>
                                        setSelectedProject(activeSlide)
                                    }
                                    className="mt-5 border-b border-white pb-1 text-sm font-medium hover:text-stone-200"
                                >
                                    Read the project story
                                </button>
                            </div>
                        </div>

                        {visibleSlides.length > 1 && (
                            <>
                                <button
                                    type="button"
                                    onClick={() => moveSlide(-1)}
                                    aria-label="Previous project"
                                    className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-3 text-stone-900 transition hover:bg-white"
                                >
                                    <ChevronLeft size={22} />
                                </button>
                                <button
                                    type="button"
                                    onClick={() => moveSlide(1)}
                                    aria-label="Next project"
                                    className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-3 text-stone-900 transition hover:bg-white"
                                >
                                    <ChevronRight size={22} />
                                </button>
                                <div className="absolute bottom-3 right-4 flex gap-2 sm:bottom-5 sm:right-6">
                                    {visibleSlides.map((slide, index) => (
                                        <button
                                            key={slide.id}
                                            type="button"
                                            onClick={() =>
                                                setActiveIndex(index)
                                            }
                                            aria-label={`View project ${index + 1}`}
                                            aria-current={
                                                index === activeIndex
                                                    ? "true"
                                                    : undefined
                                            }
                                            className={`h-2.5 w-2.5 rounded-full transition ${
                                                index === activeIndex
                                                    ? "bg-white"
                                                    : "bg-white/40 hover:bg-white/70"
                                            }`}
                                        />
                                    ))}
                                </div>
                            </>
                        )}
                    </div>
                ) : (
                    <div className="rounded-lg bg-white p-12 text-center">
                        <p className="text-stone-600">
                            No projects have been published in this category
                            yet.
                        </p>
                    </div>
                )}
            </section>

            <dialog
                ref={dialogRef}
                aria-labelledby="project-story-title"
                onClose={() => setSelectedProject(null)}
                onCancel={(event) => {
                    event.preventDefault();
                    setSelectedProject(null);
                }}
                onClick={(event) => {
                    if (event.target === event.currentTarget) {
                        setSelectedProject(null);
                    }
                }}
                className="fixed inset-0 m-auto max-h-[90vh] w-[min(48rem,calc(100%-2rem))] overflow-y-auto rounded-xl bg-white p-0 text-stone-900 shadow-2xl backdrop:bg-black/70"
            >
                {selectedProject && (
                    <article>
                        <div className="relative aspect-[16/9] bg-stone-200">
                            <Image
                                src={selectedProject.image}
                                alt={selectedProject.alt}
                                fill
                                sizes="(max-width: 768px) 100vw, 768px"
                                className="object-cover"
                            />
                        </div>
                        <div className="p-6 sm:p-10">
                            <div className="flex items-start justify-between gap-6">
                                <div>
                                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A38B70]">
                                        {categoryLabels[
                                            selectedProject.category
                                        ]}
                                    </p>
                                    <h2
                                        id="project-story-title"
                                        className="mt-2 text-3xl font-semibold"
                                    >
                                        {selectedProject.title}
                                    </h2>
                                </div>
                                <button
                                    type="button"
                                    onClick={() =>
                                        setSelectedProject(null)
                                    }
                                    aria-label="Close project story"
                                    className="rounded-full p-2 text-stone-600 hover:bg-stone-100 hover:text-stone-900"
                                >
                                    <X size={22} />
                                </button>
                            </div>
                            <section className="mt-6">
                                <h3 className="text-sm font-semibold uppercase tracking-wider">
                                    Design Story
                                </h3>
                                <p className="mt-3 leading-7 text-stone-600">
                                    {selectedProject.designStory ||
                                        selectedProject.description}
                                </p>
                            </section>

                            <div className="mt-8 grid gap-6 sm:grid-cols-2">
                                <ProjectDetailsList
                                    title="Materials"
                                    items={selectedProject.materials}
                                />
                                <ProjectDetailsList
                                    title="Finishes"
                                    items={selectedProject.finishes}
                                />
                            </div>
                        </div>
                    </article>
                )}
            </dialog>
        </>
    );
}

function ProjectDetailsList({
    title,
    items,
}: {
    title: string;
    items?: (string | null)[] | null;
}) {
    const listedItems = items?.filter(
        (item): item is string => Boolean(item),
    );

    return (
        <section>
            <h3 className="text-sm font-semibold uppercase tracking-wider">
                {title}
            </h3>
            {listedItems?.length ? (
                <ul className="mt-3 space-y-2 text-sm text-stone-600">
                    {listedItems.map((item, index) => (
                        <li key={`${item}-${index}`}>{item}</li>
                    ))}
                </ul>
            ) : (
                <p className="mt-3 text-sm text-stone-500">
                    Details coming soon.
                </p>
            )}
        </section>
    );
}
