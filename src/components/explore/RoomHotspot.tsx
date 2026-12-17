interface RoomHotspotProps {
    label: string;
    x: number;
    y: number;
    active: boolean;
    onClick: () => void;
}

export default function RoomHotspot({
    label,
    x,
    y,
    active,
    onClick,
}: RoomHotspotProps) {
    return (
        <button
            type="button"
            onClick={onClick}
            aria-label={`Explore ${label}`}
            aria-pressed={active}
            className={`
        absolute flex h-10 w-10 -translate-x-1/2
        -translate-y-1/2 items-center justify-center
        rounded-full border-2 border-white
        shadow-lg transition-all duration-200
        focus-visible:outline focus-visible:outline-4 
        focus-visible:outline-offset-2 focus-visible:outline-stone-900
        ${
            active
                ? "scale-110 bg-stone-900 text-white"
                : "bg-white text-stone-900 hover:scale-110"
        }
      `}
            style={{
                left: `${x}%`,
                top: `${y}%`,
            }}
        >
            <span aria-hidden="true" className="text-xl font-medium">
                {active ? "−" : "+"}
            </span>
        </button>
    );
}
