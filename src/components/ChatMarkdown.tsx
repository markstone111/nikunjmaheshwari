import React from 'react';

interface ChatMarkdownProps {
  content: string;
  variant?: 'chat' | 'article';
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
      nodes.push(
        <code
          key={key}
          className="px-1.5 py-0.5 mx-0.5 text-[0.9em] font-mono font-bold bg-black/10 dark:bg-white/15 border border-black/30 dark:border-brutal-green/40 rounded-none"
        >
          {match[4]}
        </code>
      );
    } else if (match[5]) {
      nodes.push(
        <strong key={key} className="font-black text-black dark:text-white">
          {match[5]}
        </strong>
      );
    } else if (match[6]) {
      nodes.push(
        <em key={key} className="italic">
          {match[6]}
        </em>
      );
    } else if (match[7]) {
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
 * Lightweight, streaming-safe Neo-Brutalist Markdown renderer for TARS/CASE chat bubbles and blog articles.
 */
export default function ChatMarkdown({ content, variant = 'chat' }: ChatMarkdownProps) {
  const lines = content.replace(/\r\n/g, '\n').split('\n');
  const blocks: React.ReactNode[] = [];
  let i = 0;
  const isArticle = variant === 'article';

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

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
      if (i < lines.length) i++;
      blocks.push(
        <pre
          key={`code-${i}`}
          className="my-3 p-4 bg-black text-brutal-green border-3 border-black shadow-brutal-sm overflow-x-auto text-xs sm:text-sm font-mono leading-relaxed"
        >
          <code>{codeLines.join('\n')}</code>
        </pre>
      );
      continue;
    }

    // Blockquote >
    if (trimmed.startsWith('> ')) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('> ')) {
        quoteLines.push(lines[i].trim().slice(2));
        i++;
      }
      blocks.push(
        <blockquote
          key={`bq-${i}`}
          className="my-3 border-l-4 border-brutal-green bg-brutal-yellow/30 dark:bg-tars-gray px-4 py-3 font-bold italic text-black dark:text-gray-100"
        >
          {renderInline(quoteLines.join(' '))}
        </blockquote>
      );
      continue;
    }

    // Horizontal rule ---
    if (/^[-*_]{3,}$/.test(trimmed)) {
      blocks.push(
        <hr key={`hr-${i}`} className="my-5 border-t-2 border-black/25 dark:border-brutal-green/35" />
      );
      i++;
      continue;
    }

    // Headings (# .. ####)
    const headingMatch = trimmed.match(/^(#{1,4})\s+(.+)$/);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const headingText = headingMatch[2];
      const sizeClass = isArticle
        ? level === 1
          ? 'text-2xl sm:text-3xl font-black uppercase tracking-tight border-b-4 border-black dark:border-brutal-green pb-2 mt-7 mb-3'
          : level === 2
            ? 'text-xl sm:text-2xl font-black uppercase tracking-tight mt-7 mb-2.5'
            : 'text-base sm:text-lg font-black uppercase tracking-wide mt-5 mb-2'
        : level === 1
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
        <ul key={`ul-${i}`} className="space-y-2 my-2 pl-1">
          {items.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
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
        <ol key={`ol-${i}`} className="space-y-2 my-2 pl-1">
          {items.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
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

    // Regular paragraph
    const paraLines: string[] = [];
    while (i < lines.length) {
      const curr = lines[i].trim();
      if (
        !curr ||
        curr.startsWith('```') ||
        curr.startsWith('> ') ||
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

  return (
    <div
      className={
        isArticle
          ? 'space-y-4 text-base sm:text-[1.08rem] font-medium text-gray-800 dark:text-gray-200 leading-7'
          : 'space-y-2.5 text-[0.95rem] sm:text-[1.02rem] font-medium'
      }
    >
      {blocks}
    </div>
  );
}
