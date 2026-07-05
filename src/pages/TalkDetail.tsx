import { Helmet } from "react-helmet";
import { Link, Navigate, useParams } from "react-router";
import { talks } from "../data/talks";

export default function TalkDetail() {
    const { talkId } = useParams();
    const talk = talks.find((t) => t.id === talkId);

    if (!talk) {
        return <Navigate to="/talks" replace />;
    }

    return (
        <>
            <Helmet>
                <title>{talk.title}</title>
            </Helmet>
            <div className="mx-auto mt-2.5 flex h-full w-full max-w-5xl flex-col gap-4 px-5">
                <Link to="/talks" className="hover:font-semibold">
                    ← Back to Talks
                </Link>
                <div
                    className="flex aspect-[21/9] w-full items-center justify-center rounded-lg font-mono text-sm text-gray-500"
                    style={{
                        backgroundImage:
                            "repeating-linear-gradient(135deg, #e5e7eb, #e5e7eb 10px, #f3f4f6 10px, #f3f4f6 20px)",
                    }}
                >
                    talk photo / slide cover
                </div>
                <h1 className="text-3xl font-bold">{talk.title}</h1>
                <p className="italic">
                    {talk.event} — {talk.date}
                </p>
                <div className="rounded-lg border border-dashed border-gray-400 p-4 font-mono text-sm text-gray-500">
                    {talk.details}
                </div>
                <ul>
                    {talk.links.map((link) => (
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
