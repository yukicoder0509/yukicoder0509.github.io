import { Helmet } from "react-helmet";
import { Link, Navigate, useParams } from "react-router";
import { talks } from "../data/loadTalks";
import MarkdownContent from "../components/MarkdownContent";

export default function TalkDetail() {
    const { talkId } = useParams();
    const entry = talks.find((t) => t.id === talkId);

    if (!entry) {
        return <Navigate to="/talks" replace />;
    }

    return (
        <>
            <Helmet>
                <title>{entry.meta.title}</title>
            </Helmet>
            <div className="mx-auto mt-2.5 flex h-full w-full max-w-5xl flex-col gap-4 px-5">
                <Link to="/talks" className="hover:font-semibold">
                    ← Back to Talks
                </Link>
                {entry.cover ? (
                    <div className="relative aspect-[21/9] w-full overflow-hidden rounded-lg bg-gray-100">
                        <img
                            src={entry.cover}
                            alt={entry.meta.title}
                            className="absolute inset-0 h-full w-full object-contain"
                        />
                    </div>
                ) : (
                    <div
                        className="flex aspect-[21/9] w-full items-center justify-center rounded-lg font-mono text-sm text-gray-500"
                        style={{
                            backgroundImage:
                                "repeating-linear-gradient(135deg, #e5e7eb, #e5e7eb 10px, #f3f4f6 10px, #f3f4f6 20px)",
                        }}
                    >
                        talk photo / slide cover
                    </div>
                )}
                <h1 className="text-3xl font-bold">{entry.meta.title}</h1>
                <p className="italic">
                    {entry.meta.event} — {entry.meta.date}
                </p>
                <MarkdownContent
                    markdown={entry.rawMarkdown}
                    resolveImage={entry.resolveImage}
                />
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
            </div>
        </>
    );
}
