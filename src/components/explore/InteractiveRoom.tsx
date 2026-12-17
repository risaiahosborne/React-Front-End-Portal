"use client";

import { useState } from "react";
import Image from "next/image";
import RoomHotspot from "./RoomHotspot";
import FixturePanel, { type Fixture } from "./FixturePanel";

// Demo data: adjust x/y to match your actual photo.
interface InteractiveRoomProps {
    imageUrl: string;
    imageAlt: string;
    fixtures: Fixture[];
}

export default function InteractiveRoom({
    imageUrl,
    imageAlt,
    fixtures,
}: InteractiveRoomProps) {
    const [selectedId, setSelectedId] = useState<string | null>(null);
    const selected = fixtures.find((f) => f.id === selectedId) ?? null;

    return (
        <div className="grid gap-8 lg:grid-cols-[2fr_1fr]">
            <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-stone-200">
                <Image
                    src={imageUrl}
                    alt={imageAlt}
                    fill
                    priority
                    sizes="(min-width: 1024px) 66vw, 100vw"
                    className="object-cover"
                />
                {fixtures.map((f) => (
                    <RoomHotspot
                        key={f.id}
                        label={f.name}
                        x={f.x}
                        y={f.y}
                        active={f.id === selectedId}
                        onClick={() =>
                            setSelectedId(
                                f.id === selectedId ? null : f.id,
                            )
                        }
                    />
                ))}
            </div>

            <FixturePanel fixture={selected} />
        </div>
    );
}
