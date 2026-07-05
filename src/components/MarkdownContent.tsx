import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export default function MarkdownContent({
    markdown,
    resolveImage,
}: {
    markdown: string;
    resolveImage: (relPath: string) => string | undefined;
}) {
    return (
        <div className="flex flex-col gap-4 font-serif">
            <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                    h1: (props) => (
                        <h2
                            className="font-sans text-2xl font-bold"
                            {...props}
                        />
                    ),
                    h2: (props) => (
                        <h3
                            className="font-sans text-xl font-semibold"
                            {...props}
                        />
                    ),
                    h3: (props) => (
                        <h4
                            className="font-sans text-lg font-semibold"
                            {...props}
                        />
                    ),
                    ul: (props) => <ul className="list-disc pl-5" {...props} />,
                    ol: (props) => (
                        <ol className="list-decimal pl-5" {...props} />
                    ),
                    a: (props) => (
                        <a
                            className="text-blue-700 hover:font-semibold"
                            target="_blank"
                            rel="noopener noreferrer"
                            {...props}
                        />
                    ),
                    img: ({ src, alt }) => (
                        <img
                            src={
                                typeof src === "string"
                                    ? (resolveImage(src) ?? src)
                                    : src
                            }
                            alt={alt ?? ""}
                            className="w-full rounded-lg object-cover"
                        />
                    ),
                }}
            >
                {markdown}
            </ReactMarkdown>
        </div>
    );
}
