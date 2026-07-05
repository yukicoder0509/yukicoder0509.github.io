import { Helmet } from "react-helmet";
import { Link, Navigate, useParams } from "react-router";
import { projects } from "../data/loadProjects";
import MarkdownContent from "../components/MarkdownContent";

export default function ProjectDetail() {
    const { projectId } = useParams();
    const entry = projects.find((p) => p.id === projectId);

    if (!entry) {
        return <Navigate to="/projects" replace />;
    }

    return (
        <>
            <Helmet>
                <title>{entry.meta.title}</title>
            </Helmet>
            <div className="mx-auto mt-2.5 flex h-full max-w-5xl flex-col gap-4 px-5">
                <Link to="/projects" className="hover:font-semibold">
                    ← Back to Projects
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
                        project screenshot
                    </div>
                )}
                <h1 className="text-3xl font-bold">{entry.meta.title}</h1>
                <p className="italic">{entry.meta.role}</p>
                <p>{entry.meta.desc}</p>
                <MarkdownContent
                    markdown={entry.rawMarkdown}
                    resolveImage={entry.resolveImage}
                />
                <ul>
                    {entry.meta.links.map((link) => (
                        <li key={link.url}>
                            <GitHubLink url={link.url} display={link.label} />
                        </li>
                    ))}
                </ul>
            </div>
        </>
    );
}

function GitHubLink({ url, display }: { url: string; display: string }) {
    return (
        <div className="flex">
            <div className="flex scale-none items-center gap-1 transition-all duration-75 hover:font-semibold">
                <img
                    src="/github-mark.svg"
                    alt="GitHub Logo"
                    className="size-4"
                />
                <a href={url} target="_blank" rel="noopener noreferrer">
                    {display}
                </a>
            </div>
        </div>
    );
}
