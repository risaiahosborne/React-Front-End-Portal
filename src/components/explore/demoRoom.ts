import type { Fixture } from "./FixturePanel";

export const demoRoom = {
    imageUrl: "/images/projects/kitchen-demo.jpg",
    imageAlt: "Demonstration kitchen",
    fixtures: [
        {
            id: "pendant",
            name: "Pendant Lighting",
            category: "Lighting",
            description:
                "Demonstration content: island pendants that define the space and set the mood.",
            x: 20,
            y: 30,
            href: "/products",
        },
        {
            id: "faucet",
            name: "Kitchen Faucet",
            category: "Plumbing",
            description:
                "Demonstration content: a pull-down faucet that balances everyday function with the finish of the room.",
            x: 60,
            y: 70,
            href: "/products",
        },
        {
            id: "hardware",
            name: "Cabinet Hardware",
            category: "Hardware",
            description:
                "Demonstration content: pulls and knobs that tie the cabinetry to the rest of the finishes.",
            x: 80,
            y: 50,
            href: "/products",
        },
    ] as Fixture[],
};