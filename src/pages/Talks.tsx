import { Helmet } from "react-helmet";
import { Link } from "react-router";
import { talks } from "../data/loadTalks";

export default function Talks() {
    return (
        <>
            <Helmet>
                <title>Talks</title>
            </Helmet>
            <div className="mx-auto mt-2.5 flex h-full w-full max-w-5xl flex-col gap-4 px-5">
                <h1 className="mb-5 text-3xl font-bold">Talks</h1>
                <ul className="flex flex-col gap-4">
                    {talks.map((entry) => (
                        <li
                            key={entry.id}
                            className="rounded-xl bg-white/55 p-5"
                        >
                            {entry.cover ? (
                                <div className="relative mb-4 aspect-video w-full max-w-[480px] overflow-hidden rounded-lg bg-gray-100">
                                    <img
                                        src={entry.cover}
                                        alt={entry.meta.title}
                                        className="absolute inset-0 h-full w-full object-contain"
                                    />
                                </div>
                            ) : (
                                <div
                                    className="mb-4 flex aspect-video max-w-[480px] items-center justify-center rounded-lg p-2 text-center font-mono text-sm text-gray-500"
                                    style={{
                                        backgroundImage:
                                            "repeating-linear-gradient(135deg, #e5e7eb, #e5e7eb 10px, #f3f4f6 10px, #f3f4f6 20px)",
                                    }}
                                >
                                    talk photo / slide cover
                                </div>
                            )}
                            <h2 className="text-xl font-semibold">
                                {entry.meta.title}
                            </h2>
                            <p className="italic">
                                {entry.meta.event} — {entry.meta.date}
                            </p>
                            <ul>
                                {entry.meta.links.map((link) => (
                                    <li key={link.url}>
                                        <a
                                            href={link.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="hover:font-semibold"
                                        >
                                            {link.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                            <Link
                                to={`/talks/${entry.id}`}
                                className="mt-2 inline-block text-sm text-blue-700 hover:font-semibold"
                            >
                                View details →
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </>
    );
}
