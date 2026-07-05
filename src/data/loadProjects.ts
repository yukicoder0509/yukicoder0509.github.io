import { buildContentEntries, type ProjectMeta } from "./contentTypes";

const metaModules = import.meta.glob<{ default: ProjectMeta }>(
    "/src/content/projects/*/meta.ts",
    { eager: true },
);
const mdModules = import.meta.glob("/src/content/projects/*/details.md", {
    eager: true,
    query: "?raw",
    import: "default",
}) as Record<string, string>;
const imageModules = import.meta.glob(
    "/src/content/projects/*/*.{png,jpg,jpeg,gif,webp,svg}",
    { eager: true, query: "?url", import: "default" },
) as Record<string, string>;

export const projects = buildContentEntries(
    metaModules,
    mdModules,
    imageModules,
    "/src/content/projects/",
);
