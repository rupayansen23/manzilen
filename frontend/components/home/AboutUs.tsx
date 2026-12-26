// components/home/AboutUs.tsx
import Link from "next/link";

const highlights = [
    {
        title: "Local first",
        text: "We work with hosts and guides who live in the mountains, so your money stays in the communities you visit.",
    },
    {
        title: "Small groups",
        text: "Short, well-planned departures with people who like the same pace as you.",
    },
    {
        title: "Clear and honest",
        text: "Transparent plans and prices, with real people to reach if something changes.",
    },
];

export default function AboutUs() {
    return (
        <section id="about" className="bg-white py-16 md:py-24">
            <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 md:grid-cols-2 md:px-6">
                {/* Text */}
                <div>
                    <p className="text-sm font-semibold uppercase tracking-wider text-emerald-700">
                        About us
                    </p>
                    <h2 className="mt-2 text-3xl font-bold text-gray-900 md:text-4xl">
                        Travel the hills the way locals know them
                    </h2>
                    <p className="mt-4 text-base leading-relaxed text-gray-600">
                        Manzilen started with a simple idea: the best trips in the
                        mountains are not the busiest ones. We bring together quick group
                        getaways and verified homestays so you can plan a weekend or a
                        longer stay without the usual guesswork.
                    </p>
                    <p className="mt-3 text-base leading-relaxed text-gray-600">
                        Every plan and every stay is listed with the details you need up
                        front, so you can book with confidence and spend your time
                        actually enjoying the trip.
                    </p>

                    <Link
                        href="/about"
                        className="mt-6 inline-flex items-center rounded-full bg-emerald-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800"
                    >
                        Learn more about us
                    </Link>
                </div>

                {/* Highlights */}
                <ul className="grid gap-4">
                    {highlights.map((item) => (
                        <li
                            key={item.title}
                            className="rounded-2xl border border-gray-200 bg-gray-50 p-5 motion-safe:transition-transform motion-safe:duration-300 motion-safe:hover:-translate-y-1"
                        >
                            <h3 className="text-lg font-semibold text-gray-900">
                                {item.title}
                            </h3>
                            <p className="mt-1 text-sm leading-relaxed text-gray-600">
                                {item.text}
                            </p>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}