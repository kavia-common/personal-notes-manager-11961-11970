"use client";

/**
 * Lightweight markdown renderer:
 * - Bold: **text**
 * - Italic: *text*
 * - Inline code: `code`
 * - Headings: #, ##, ### at line start
 * - Links: [text](url)
 * This is minimal and safe for a demo. For full MD support you can swap to remark/rehype.
 */

type Props = {
  markdown: string;
};

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]!));
}

function renderInline(md: string) {
  // links
  md = md.replace(/\[([^\]]+)\]\(([^)]+)\)/g, `<a href="$2" class="text-sky-600 underline" target="_blank" rel="noreferrer">$1</a>`);
  // bold
  md = md.replace(/\*\*([^*]+)\*\*/g, `<strong>$1</strong>`);
  // italics
  md = md.replace(/\*([^*]+)\*/g, `<em>$1</em>`);
  // code
  md = md.replace(/`([^`]+)`/g, `<code class="px-1 rounded bg-gray-100">$1</code>`);
  return md;
}

function render(md: string) {
  const lines = md.split(/\r?\n/);
  const out: string[] = [];
  for (const line of lines) {
    if (line.startsWith("### ")) out.push(`<h3 class="text-base font-semibold mt-4 mb-2">${escapeHtml(line.slice(4))}</h3>`);
    else if (line.startsWith("## ")) out.push(`<h2 class="text-lg font-semibold mt-5 mb-2">${escapeHtml(line.slice(3))}</h2>`);
    else if (line.startsWith("# ")) out.push(`<h1 class="text-xl font-bold mt-6 mb-3">${escapeHtml(line.slice(2))}</h1>`);
    else if (line.trim().startsWith("- ")) out.push(`<li class="ml-5 list-disc">${renderInline(escapeHtml(line.trim().slice(2)))}</li>`);
    else if (line.trim() === "") out.push("<br/>");
    else out.push(`<p>${renderInline(escapeHtml(line))}</p>`);
  }
  // Wrap consecutive li into ul
  const joined = out.join("\n");
  return joined.replace(/(<li[\s\S]*?<\/li>)(\n(?!<li))/g, `<ul class="my-2">$1</ul>\n`);
}

export default function MarkdownRenderer({ markdown }: Props) {
  return (
    <div className="prose" dangerouslySetInnerHTML={{ __html: render(markdown || "") }} />
  );
}
