import { Helmet } from "react-helmet";

export default function Experience() {
    return (
        <>
            <Helmet>
                <title>Experience</title>
            </Helmet>
            <div className="mx-auto mt-2.5 flex h-full max-w-5xl flex-col gap-4 px-5">
                <h1 className="mb-5 text-3xl font-bold">Experience</h1>
                <h2 className="text-2xl font-semibold">Education</h2>
                <ul>
                    <li>
                        Bachelor, Department of Computer Science, National Yang
                        Ming Chiao Tung University (NYCU), Hsinchu, Taiwan
                    </li>
                </ul>
                <hr />
                <h2 className="text-2xl font-semibold">Skills</h2>
                <ul>
                    <li className="flex flex-col justify-between sm:flex-row">
                        <span className="font-semibold">
                            Programming Languages:{" "}
                        </span>
                        <span>Python, TypeScript / JavaScript, C++, C, Go</span>
                    </li>
                    <li className="flex flex-col justify-between sm:flex-row">
                        <span className="font-semibold">
                            Techniques and Frameworks:{" "}
                        </span>
                        <span>
                            React, Vite, React Router, React Query, TailwindCSS
                        </span>
                    </li>
                    <li className="flex flex-col justify-between sm:flex-row">
                        <span className="font-semibold">Tools: </span>
                        <span>
                            Docker, Git, PostgreSQL, Traefik, CI/CD (GitHub
                            Actions), Jira, Linux
                        </span>
                    </li>
                </ul>
                <hr />
                <h2 className="text-2xl font-semibold">Other Experience</h2>
                <ul className="flex flex-col gap-3">
                    <li>
                        <span className="font-semibold">
                            COSCUP Conference —{" "}
                        </span>
                        <span className="italic">Volunteer. </span>
                        <span>
                            Helped run Taiwan&apos;s largest annual open-source
                            software conference.
                        </span>
                    </li>
                    <li>
                        <span className="font-semibold">
                            NYCU Software Development Club —{" "}
                        </span>
                        <span className="italic">
                            Vice President of Engineering.{" "}
                        </span>
                        <span>
                            Oversee engineering initiatives and mentor members
                            across club projects.
                        </span>
                    </li>
                </ul>
                <hr />
                <h2 className="text-2xl font-semibold">Awards</h2>
                <ul>
                    <li>
                        2025 3rd place out of 7 teams in the Meichu Hackathon
                        (TSMC group)
                    </li>
                    <li>
                        2024 Scholarship for Core Foundational Course
                        Enrollment: Linear Algebra
                    </li>
                </ul>
            </div>
        </>
    );
}
