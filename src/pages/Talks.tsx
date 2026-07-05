import { Helmet } from "react-helmet";
import { Link } from "react-router";
import { talks } from "../data/talks";

export default function Talks() {
    return (
        <>
            <Helmet>
                <title>Talks</title>
            </Helmet>
            <div className="mx-auto mt-2.5 flex h-full w-full max-w-5xl flex-col gap-4 px-5">
                <h1 className="mb-5 text-3xl font-bold">Talks</h1>
                <ul className="flex flex-col gap-4">
                    {talks.map((talk) => (
                        <li
                            key={talk.id}
                            className="relative rounded-xl bg-white/55 p-5 transition-shadow hover:shadow-md"
                        >
                            <Link
                                to={`/talks/${talk.id}`}
                                className="absolute inset-0"
                                aria-label={talk.title}
                            />
                            <div
                                className="relative mb-4 flex aspect-video max-w-[480px] items-center justify-center rounded-lg p-2 text-center font-mono text-sm text-gray-500"
                                style={{
                                    backgroundImage:
                                        "repeating-linear-gradient(135deg, #e5e7eb, #e5e7eb 10px, #f3f4f6 10px, #f3f4f6 20px)",
                                }}
                            >
                                talk photo / slide cover
                            </div>
                            <h2 className="relative text-xl font-semibold">
                                {talk.title}
                            </h2>
                            <p className="relative italic">
                                {talk.event} — {talk.date}
                            </p>
                            <ul className="relative">
                                {talk.links.map((link) => (
                                    <li key={link.url} className="relative">
                                        <a
                                            href={link.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="relative hover:font-semibold"
                                        >
                                            {link.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                            <div className="relative mt-2 text-sm text-blue-700">
                                View details →
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </>
    );
}
