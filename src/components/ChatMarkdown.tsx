import React from 'react';

interface ChatMarkdownProps {
  content: string;
}

const INLINE_TOKEN_REGEX =
  /(\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)|`([^`]+)`|\*\*([^*]+)\*\*|\*([^*\n]+)\*|(https?:\/\/[^\s<>()]+))/g;

function renderInline(text: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  INLINE_TOKEN_REGEX.lastIndex = 0;
  while ((match = INLINE_TOKEN_REGEX.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }

    const key = `${match.index}-${match[0].length}`;
    if (match[2] && match[3]) {
      // Markdown link [label](url)
      nodes.push(
        <a
          key={key}
          href={match[3]}
          target="_blank"
          rel="noopener noreferrer"
          className="underline decoration-2 underline-offset-2 font-bold text-blue-700 dark:text-brutal-yellow hover:opacity-80 break-all"
        >
          {match[2]}
        </a>
      );
    } else if (match[4]) {
      // Inline code
      nodes.push(
        <code
          key={key}
          className="px-1.5 py-0.5 mx-0.5 text-[0.9em] font-mono font-bold bg-black/10 dark:bg-white/15 border border-black/30 dark:border-brutal-green/40 rounded-none"
        >
          {match[4]}
        </code>
      );
    } else if (match[5]) {
      // Bold **text**
      nodes.push(
        <strong key={key} className="font-black text-black dark:text-white">
          {match[5]}
        </strong>
      );
    } else if (match[6]) {
      // Italic *text*
      nodes.push(
        <em key={key} className="italic">
          {match[6]}
        </em>
      );
    } else if (match[7]) {
      // Bare URL (trim trailing punctuation like . or ,)
      const rawUrl = match[7];
      const cleanUrl = rawUrl.replace(/[.,;:!?)]+$/, '');
      const trailing = rawUrl.slice(cleanUrl.length);
      nodes.push(
        <React.Fragment key={key}>
          <a
            href={cleanUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-2 underline-offset-2 font-bold text-blue-700 dark:text-brutal-yellow hover:opacity-80 break-all"
          >
            {cleanUrl}
          </a>
          {trailing}
        </React.Fragment>
      );
    }

    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return nodes;
}

/**
 * Lightweight, streaming-safe Neo-Brutalist Markdown renderer for TARS/CASE chat bubbles.
 */
export default function ChatMarkdown({ content }: ChatMarkdownProps) {
  const lines = content.replace(/\r\n/g, '\n').split('\n');
  const blocks: React.ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    // Skip blank lines
    if (!trimmed) {
      i++;
      continue;
    }

    // Fenced code block ```
    if (trimmed.startsWith('```')) {
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i]);
        i++;
      }
      if (i < lines.length) i++; // consume closing ```
      blocks.push(
        <pre
          key={`code-${i}`}
          className="my-2 p-3 bg-black text-brutal-green border-2 border-black overflow-x-auto text-xs sm:text-sm font-mono leading-relaxed"
        >
          <code>{codeLines.join('\n')}</code>
        </pre>
      );
      continue;
    }

    // Horizontal rule ---
    if (/^[-*_]{3,}$/.test(trimmed)) {
      blocks.push(<hr key={`hr-${i}`} className="my-3 border-t-2 border-black/30 dark:border-brutal-green/40" />);
      i++;
      continue;
    }

    // Headings (# .. ####)
    const headingMatch = trimmed.match(/^(#{1,4})\s+(.+)$/);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const headingText = headingMatch[2];
      const sizeClass =
        level === 1
          ? 'text-lg sm:text-xl font-black uppercase tracking-tight border-b-2 border-black dark:border-brutal-green pb-1 mt-2 mb-1.5'
          : level === 2
            ? 'text-base sm:text-lg font-black uppercase tracking-tight mt-2.5 mb-1'
            : 'text-sm sm:text-base font-black uppercase tracking-wide mt-2 mb-1';
      blocks.push(
        <div key={`h-${i}`} className={`${sizeClass} text-black dark:text-white`}>
          {renderInline(headingText)}
        </div>
      );
      i++;
      continue;
    }

    // Unordered list (* item or - item)
    if (/^[-*+]\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*+]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*+]\s+/, ''));
        i++;
      }
      blocks.push(
        <ul key={`ul-${i}`} className="space-y-1.5 my-1.5 pl-1">
          {items.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2 leading-relaxed">
              <span className="font-black text-black dark:text-brutal-yellow shrink-0 select-none">›</span>
              <span className="min-w-0 break-words">{renderInline(item)}</span>
            </li>
          ))}
        </ul>
      );
      continue;
    }

    // Ordered list (1. item)
    if (/^\d+\.\s+/.test(trimmed)) {
      const items: Array<{ num: string; text: string }> = [];
      while (i < lines.length) {
        const m = lines[i].trim().match(/^(\d+)\.\s+(.+)$/);
        if (!m) break;
        items.push({ num: m[1], text: m[2] });
        i++;
      }
      blocks.push(
        <ol key={`ol-${i}`} className="space-y-1.5 my-1.5 pl-1">
          {items.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2 leading-relaxed">
              <span className="font-black text-black dark:text-brutal-yellow shrink-0 select-none">
                {item.num}.
              </span>
              <span className="min-w-0 break-words">{renderInline(item.text)}</span>
            </li>
          ))}
        </ol>
      );
      continue;
    }

    // Regular paragraph (group consecutive plain lines until blank or block token)
    const paraLines: string[] = [];
    while (i < lines.length) {
      const curr = lines[i].trim();
      if (
        !curr ||
        curr.startsWith('```') ||
        /^[-*_]{3,}$/.test(curr) ||
        /^#{1,4}\s+/.test(curr) ||
        /^[-*+]\s+/.test(curr) ||
        /^\d+\.\s+/.test(curr)
      ) {
        break;
      }
      paraLines.push(curr);
      i++;
    }

    blocks.push(
      <p key={`p-${i}`} className="leading-relaxed break-words">
        {renderInline(paraLines.join(' '))}
      </p>
    );
  }

  return <div className="space-y-2.5 text-[0.95rem] sm:text-[1.02rem] font-medium">{blocks}</div>;
}
