export type ProjectLink = {
    label: string;
    url: string;
};

export type Project = {
    id: string;
    title: string;
    role: string;
    desc: string;
    details: string;
    links: ProjectLink[];
};

const detailPlaceholder =
    "Add a longer write-up here — motivation, technical decisions, challenges, and outcomes.";

export const projects: Project[] = [
    {
        id: "clustron",
        title: "Clustron - A Heterogeneous Cluster Management Platform",
        role: "Product manager, Full-stack developer",
        desc: "Leading a team of 7 to develop a heterogeneous cluster management system used by students and professors.",
        details: detailPlaceholder,
        links: [
            {
                label: "Clustron Frontend",
                url: "https://github.com/NYCU-SDC/clustron-frontend",
            },
            {
                label: "Clustron Backend",
                url: "https://github.com/NYCU-SDC/clustron-backend",
            },
        ],
    },
    {
        id: "summer",
        title: "Summer - An Opensourced Go RESTful API Library",
        role: "Backend, Library Co-architect",
        desc: "Co-architected a shared Go RESTful API library utilized by 4 internal club projects. Accelerate setup time by 80%.",
        details: detailPlaceholder,
        links: [{ label: "Summer", url: "https://github.com/NYCU-SDC/summer" }],
    },
    {
        id: "commonground",
        title: "CommonGround - An Experimental Social Platform",
        role: "Frontend Developer",
        desc: "Developer friendly front-end architecture for a social platform using React/TypeScript, enhancing user interaction and component reusability.",
        details: detailPlaceholder,
        links: [
            {
                label: "CommonGround Frontend",
                url: "https://github.com/commonground-project/frontend",
            },
            {
                label: "CommonGround Backend",
                url: "https://github.com/commonground-project/backend",
            },
        ],
    },
];
