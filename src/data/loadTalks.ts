import { buildContentEntries, type TalkMeta } from "./contentTypes";

const metaModules = import.meta.glob<{ default: TalkMeta }>(
    "/src/content/talks/*/meta.ts",
    { eager: true },
);
const mdModules = import.meta.glob("/src/content/talks/*/details.md", {
    eager: true,
    query: "?raw",
    import: "default",
}) as Record<string, string>;
const imageModules = import.meta.glob(
    "/src/content/talks/*/*.{png,jpg,jpeg,gif,webp,svg}",
    { eager: true, query: "?url", import: "default" },
) as Record<string, string>;

export const talks = buildContentEntries(
    metaModules,
    mdModules,
    imageModules,
    "/src/content/talks/",
);
