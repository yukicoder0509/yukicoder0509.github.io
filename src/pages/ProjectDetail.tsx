import { Helmet } from "react-helmet";
import { Link, Navigate, useParams } from "react-router";
import { projects } from "../data/projects";

export default function ProjectDetail() {
    const { projectId } = useParams();
    const project = projects.find((p) => p.id === projectId);

    if (!project) {
        return <Navigate to="/projects" replace />;
    }

    return (
        <>
            <Helmet>
                <title>{project.title}</title>
            </Helmet>
            <div className="mx-auto mt-2.5 flex h-full max-w-5xl flex-col gap-4 px-5">
                <Link to="/projects" className="hover:font-semibold">
                    ← Back to Projects
                </Link>
                <div
                    className="flex aspect-[21/9] w-full items-center justify-center rounded-lg font-mono text-sm text-gray-500"
                    style={{
                        backgroundImage:
                            "repeating-linear-gradient(135deg, #e5e7eb, #e5e7eb 10px, #f3f4f6 10px, #f3f4f6 20px)",
                    }}
                >
                    project screenshot
                </div>
                <h1 className="text-3xl font-bold">{project.title}</h1>
                <p className="italic">{project.role}</p>
                <p>{project.desc}</p>
                <div className="rounded-lg border border-dashed border-gray-400 p-4 font-mono text-sm text-gray-500">
                    {project.details}
                </div>
                <ul>
                    {project.links.map((link) => (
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
