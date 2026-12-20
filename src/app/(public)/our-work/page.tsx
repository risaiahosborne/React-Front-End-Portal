import Link from "next/link";
import ProjectSlideshow, {
    type ProjectSlide,
} from "@/components/gallery/ProjectSlideshow";
import { getProjects } from "@/sanity/queries";

const fallbackSlides: ProjectSlide[] = [
    {
        id: "kitchen-01",
        title: "Timeless White Kitchen",
        description:
            "Classic cabinetry, elegant surfaces, and refined details.",
        image: "/images/projects/work7.jpg",
        alt: "White kitchen with traditional cabinetry and stainless steel appliances",
        category: "kitchen",
    },
    {
        id: "kitchen-02",
        title: "Modern Kitchen Living",
        description:
            "Dark cabinetry, warm wood flooring, and inviting finishes.",
        image: "/images/projects/work4.jpg",
        alt: "Kitchen with dark cabinets, wood flooring, and pendant lighting",
        category: "kitchen",
    },
    {
        id: "kitchen-03",
        title: "Contemporary Kitchen",
        description:
            "Minimalist cabinetry, clean lines, and statement lighting.",
        image: "/images/projects/work3.jpg",
        alt: "Contemporary kitchen with white cabinetry and a large island",
        category: "kitchen",
    },
    {
        id: "kitchen-04",
        title: "Designed for Gathering",
        description: "A spacious kitchen balancing function and style.",
        image: "/images/projects/work2.jpg",
        alt: "Open kitchen with a central island and seating",
        category: "kitchen",
    },
    {
        id: "bathroom-01",
        title: "Modern Bathroom Retreat",
        description:
            "Marble-inspired surfaces and a freestanding soaking tub.",
        image: "/images/projects/work1.jpg",
        alt: "Bathroom with a glass shower and freestanding bathtub",
        category: "bathroom",
    },
];

export const metadata = {
    title: "Our Work | Roomscape Studios",
    description:
        "Explore completed interior design projects and inspiration from Roomscape Studios.",
};

export const revalidate = 60;

export default async function OurWorkPage() {
    const projects = await getProjects();
    const slides: ProjectSlide[] = projects.length
        ? projects.map((project) => ({
              id: project._id,
              title: project.title,
              description: project.summary,
              image: project.imageUrl,
              alt: project.imageAlt,
              category: project.category,
              designStory: project.designStory,
              materials: project.materials,
              finishes: project.finishes,
          }))
        : fallbackSlides;

    return (
        <main className="min-h-screen bg-[#F7F5F0] text-stone-900">
            <div className="mx-auto max-w-7xl px-6 py-16">
                <div className="mb-12 max-w-3xl">
                    <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#A38B70]">
                        Our Portfolio
                    </p>

                    <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
                        Spaces That Tell a Story
                    </h1>

                    <p className="mt-6 text-lg leading-8 text-stone-600">
                        Explore thoughtfully designed spaces where
                        materials, finishes, and craftsmanship come
                        together.
                    </p>
                </div>

                <ProjectSlideshow slides={slides} />

                <div className="mt-16 text-center">
                    <h2 className="text-3xl font-semibold">
                        Inspired by What You See?
                    </h2>

                    <p className="mx-auto mt-4 max-w-xl text-stone-600">
                        Our team can help you explore design possibilities
                        tailored to your space.
                    </p>

                    <Link
                        href="/contact"
                        className="mt-8 inline-flex bg-stone-900 px-8 py-4 text-sm font-medium text-white transition hover:bg-stone-700"
                    >
                        Work With Our Designers
                    </Link>
                </div>
            </div>
        </main>
    );
}
