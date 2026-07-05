import { Helmet } from "react-helmet";
import { Link } from "react-router";
import { projects } from "../data/loadProjects";

export default function Projects() {
    return (
        <>
            <Helmet>
                <title>Projects</title>
            </Helmet>
            <div className="mx-auto mt-2.5 flex h-full max-w-5xl flex-col gap-4 px-5">
                <h1 className="mb-5 text-3xl font-bold">Projects</h1>
                <ul className="flex flex-col gap-4">
                    {projects.map((entry) => (
                        <li
                            key={entry.id}
                            className="rounded-xl bg-white/55 p-5"
                        >
                            <h2 className="text-xl font-semibold">
                                {entry.meta.title}
                            </h2>
                            <p className="italic">{entry.meta.role}</p>
                            <ul>
                                <li className="mb-2">{entry.meta.desc}</li>
                                {entry.meta.links.map((link) => (
                                    <li key={link.url}>
                                        <GitHubLink
                                            url={link.url}
                                            display={link.label}
                                        />
                                    </li>
                                ))}
                            </ul>
                            <Link
                                to={`/projects/${entry.id}`}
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
