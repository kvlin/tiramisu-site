type DecorProps = {
    className?: string;
};

/**
 * Minimal Christmas decorations: holly sprig (leaves + berries)
 * and a thin garland strip. Seasonal — remove after Christmas.
 */
export function HollySprig({ className = "h-8 w-auto" }: DecorProps) {
    return (
        <svg
            viewBox="0 0 64 48"
            className={className}
            role="img"
            aria-label="Holly"
        >
            {/* Leaves */}
            <path
                d="M32 26 C26 14 27 5 32 2 C37 5 38 14 32 26 Z"
                fill="#1E5631"
            />
            <path
                d="M30 28 C18 14 7 10 2 14 C7 26 19 31 30 30 Z"
                fill="#27713F"
            />
            <path
                d="M34 28 C46 14 57 10 62 14 C57 26 45 31 34 30 Z"
                fill="#1E5631"
            />
            {/* Leaf veins */}
            <path
                d="M32 24 L32 6 M29 28 C20 21 12 17 5 15 M35 28 C44 21 52 17 59 15"
                stroke="rgba(255,255,255,0.35)"
                strokeWidth="1.4"
                strokeLinecap="round"
                fill="none"
            />
            {/* Berries */}
            <circle cx="26" cy="34" r="5" fill="#C1272D" />
            <circle cx="38" cy="34" r="5" fill="#C1272D" />
            <circle cx="32" cy="40" r="5.5" fill="#A61E24" />
            <circle cx="24.4" cy="32.4" r="1.5" fill="rgba(255,255,255,0.75)" />
            <circle cx="36.4" cy="32.4" r="1.5" fill="rgba(255,255,255,0.75)" />
            <circle cx="30.2" cy="38.2" r="1.6" fill="rgba(255,255,255,0.75)" />
        </svg>
    );
}

export function GarlandStrip({ className = "" }: DecorProps) {
    return (
        <div
            aria-hidden="true"
            className={`h-2 w-full ${className}`}
            style={{
                backgroundColor: "#14532D",
                backgroundImage:
                    "radial-gradient(circle at 6px 50%, #C1272D 2.6px, transparent 3.1px), radial-gradient(circle at 18px 50%, #E9C46A 2.6px, transparent 3.1px)",
                backgroundSize: "24px 100%, 24px 100%",
                backgroundRepeat: "repeat-x",
            }}
        />
    );
}
