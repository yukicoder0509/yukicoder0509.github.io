import { Helmet } from "react-helmet";
import { Link } from "react-router";
import { projects } from "../data/projects";

export default function Projects() {
    return (
        <>
            <Helmet>
                <title>Projects</title>
            </Helmet>
            <div className="mx-auto mt-2.5 flex h-full max-w-5xl flex-col gap-4 px-5">
                <h1 className="mb-5 text-3xl font-bold">Projects</h1>
                <ul className="flex flex-col gap-4">
                    {projects.map((proj) => (
                        <li
                            key={proj.id}
                            className="relative rounded-xl bg-white/55 p-5 transition-shadow hover:shadow-md"
                        >
                            <Link
                                to={`/projects/${proj.id}`}
                                className="absolute inset-0"
                                aria-label={proj.title}
                            />
                            <h2 className="relative text-xl font-semibold">
                                {proj.title}
                            </h2>
                            <p className="relative italic">{proj.role}</p>
                            <ul className="relative">
                                <li className="mb-2">{proj.desc}</li>
                                {proj.links.map((link) => (
                                    <li key={link.url} className="relative">
                                        <GitHubLink
                                            url={link.url}
                                            display={link.label}
                                        />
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

function GitHubLink({ url, display }: { url: string; display: string }) {
    return (
        <div className="flex">
            <div className="relative flex scale-none items-center gap-1 transition-all duration-75 hover:font-semibold">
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
