import React, { useMemo } from 'react';
import katex from 'katex';

interface MathInlineProps {
  latex: string;
}

export const MathInline: React.FC<MathInlineProps> = ({ latex }) => {
  const html = useMemo(() => {
    try {
      return katex.renderToString(latex, {
        displayMode: false,
        throwOnError: false,
        strict: false,
      });
    } catch {
      return latex;
    }
  }, [latex]);

  return <span className="math-inline" dangerouslySetInnerHTML={{ __html: html }} />;
};

interface MathDisplayProps {
  latex: string;
  label?: string;
  where?: string[];
  examNote?: string;
}

export const MathDisplay: React.FC<MathDisplayProps> = ({
  latex,
  label,
  where,
  examNote,
}) => {
  const html = useMemo(() => {
    try {
      return katex.renderToString(latex, {
        displayMode: true,
        throwOnError: false,
        strict: false,
      });
    } catch {
      return latex;
    }
  }, [latex]);

  return (
    <div className="formula-block">
      {label && <div className="formula-label">{label}</div>}
      <div className="formula-render" dangerouslySetInnerHTML={{ __html: html }} />
      {where && where.length > 0 && (
        <ul className="formula-where">
          {where.map((item, idx) => (
            <li key={idx}>
              <RichText text={item} />
            </li>
          ))}
        </ul>
      )}
      {examNote && (
        <div className="formula-exam-note">
          <RichText text={examNote} />
        </div>
      )}
    </div>
  );
};

/**
 * Renders inline text with **bold**, `code`, and $...$ KaTeX math safely — including math nested inside **bold** spans.
 */
function renderMathAndCode(segment: string, keyPrefix: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  const regex = /\$([^$]+)\$|`([^`]+)`/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let idx = 0;
  while ((match = regex.exec(segment)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(
        <React.Fragment key={`${keyPrefix}-t-${idx++}`}>
          {segment.slice(lastIndex, match.index)}
        </React.Fragment>
      );
    }
    if (match[1] !== undefined) {
      nodes.push(<MathInline key={`${keyPrefix}-m-${idx++}`} latex={match[1]} />);
    } else if (match[2] !== undefined) {
      nodes.push(
        <code key={`${keyPrefix}-c-${idx++}`} className="inline-code">
          {match[2]}
        </code>
      );
    }
    lastIndex = regex.lastIndex;
  }
  if (lastIndex < segment.length) {
    nodes.push(
      <React.Fragment key={`${keyPrefix}-t-${idx++}`}>
        {segment.slice(lastIndex)}
      </React.Fragment>
    );
  }
  return nodes;
}

export const RichText: React.FC<{ text: string }> = ({ text }) => {
  const rendered = useMemo(() => {
    const out: React.ReactNode[] = [];
    const boldRegex = /\*\*((?:(?!\*\*).)+)\*\*/g;
    let lastIndex = 0;
    let match: RegExpExecArray | null;
    let bIdx = 0;
    while ((match = boldRegex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        out.push(...renderMathAndCode(text.slice(lastIndex, match.index), `p${bIdx}`));
      }
      out.push(
        <strong key={`b-${bIdx}`}>
          {renderMathAndCode(match[1], `b${bIdx}`)}
        </strong>
      );
      bIdx++;
      lastIndex = boldRegex.lastIndex;
    }
    if (lastIndex < text.length) {
      out.push(...renderMathAndCode(text.slice(lastIndex), `e${bIdx}`));
    }
    return out;
  }, [text]);

  return <>{rendered}</>;
};
