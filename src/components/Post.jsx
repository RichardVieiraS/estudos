"use client";

import ReactMarkdown from "react-markdown";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import rehypeRaw from "rehype-raw"
import remarkGfm from "remark-gfm"
import "katex/dist/katex.min.css";

export default function Post({ content }) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm, remarkMath]}
      rehypePlugins={[rehypeKatex,rehypeRaw]}
      
    >
      {content}
    </ReactMarkdown>
  );
}
