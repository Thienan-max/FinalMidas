import React from 'react';

interface FormattedTextProps {
  text: string;
  className?: string;
}

export const FormattedText: React.FC<FormattedTextProps> = ({ text, className = '' }) => {
  if (!text) return null;

  // Clean LaTeX / math syntax
  const cleanMathAndLaTeX = (inputStr: string): string => {
    return inputStr
      .replace(/\\cdot/g, '·')
      .replace(/\\times/g, '×')
      .replace(/\\Delta/g, 'Δ')
      .replace(/\\approx/g, '≈')
      .replace(/\$([^$]+)\$/g, '$1');
  };

  // Function to parse inline elements
  const parseInline = (inlineText: string): React.ReactNode[] => {
    const cleanedText = cleanMathAndLaTeX(inlineText);
    const nodes: React.ReactNode[] = [];

    // Master Regex matching all formatting variations:
    // 1. *[word]* or **[word]** -> \*\[([^\]]+)\]\*|\*\*\[([^\]]+)\]\*\*
    // 2. Composite bold/italic quotes like *"_word_"*, *_"word"_* , **_word_**, *_word_*, *"word"*
    // 3. **word** or __word__
    // 4. `code`
    // 5. *word* or _word_
    // 6. [TAG_NAME] or [System Tag]
    const regex = /(?:\*\[([^\]]+)\]\*|\*\*\[([^\]]+)\]\*\*|\*_"([^"_]+)"_\*|\*"_([^"_]+)_"\*|\*\*_([^_]+)_\*\*|\*_([^*_]+)_\*|\*"\s*([^*"]+)\s*"\*|\*\*([^*]+)\*\*|__([^_]+)__|`([^`]+)`|\*([^*]+)\*|_([^_]+)_|\[([A-Za-z0-9_\sÀ-ỹ\-+:./()%\u00C0-\u024F]+)\])/g;

    let lastIndex = 0;
    let match: RegExpExecArray | null;

    while ((match = regex.exec(cleanedText)) !== null) {
      const matchIndex = match.index;

      // Push preceding plain text
      if (matchIndex > lastIndex) {
        nodes.push(cleanedText.slice(lastIndex, matchIndex));
      }

      const fullMatch = match[0];

      // Pattern 1: *[word]* or **[word]**
      if ((fullMatch.startsWith('*[') || fullMatch.startsWith('**[')) && fullMatch.endsWith(']*')) {
        const inner = fullMatch.replace(/^(\*\*?\[)/, '').replace(/(\]\*\*?)$/, '');
        nodes.push(
          <strong
            key={matchIndex}
            className="font-bold text-[#D4AF37] bg-[#D4AF37]/15 border border-[#D4AF37]/40 px-1.5 py-0.5 rounded shadow-xs inline-block my-0.5"
          >
            [{inner}]
          </strong>
        );
      }
      // Pattern 2: Composite quotes and asterisks/underscores (*"_word_"*, *_"word"_*, **_word_**, *_word_*, *"word"*)
      else if (
        fullMatch.startsWith('*_') ||
        fullMatch.startsWith('*"_') ||
        fullMatch.startsWith('*_"\:') ||
        fullMatch.startsWith('**_') ||
        (fullMatch.startsWith('*"') && fullMatch.endsWith('"*'))
      ) {
        let clean = fullMatch
          .replace(/^(\*\*?_"|\*"_|\*\*?_|\*")/, '')
          .replace(/("_?\*\*?|_?\*\*?|"\*)$/, '')
          .trim();
        clean = clean.replace(/^[_*"]+/, '').replace(/[_*"]+$/, '');
        nodes.push(
          <strong key={matchIndex} className="font-bold italic text-[#D4AF37]">
            "{clean}"
          </strong>
        );
      }
      // Pattern 3: **word** or __word__
      else if (
        (fullMatch.startsWith('**') && fullMatch.endsWith('**')) ||
        (fullMatch.startsWith('__') && fullMatch.endsWith('__'))
      ) {
        let clean = fullMatch.slice(2, -2).trim();
        clean = clean.replace(/^[_*"]+/, '').replace(/[_*"]+$/, '');
        nodes.push(
          <strong key={matchIndex} className="font-bold text-[#D4AF37]">
            {clean}
          </strong>
        );
      }
      // Pattern 4: `code`
      else if (fullMatch.startsWith('`') && fullMatch.endsWith('`')) {
        const clean = fullMatch.slice(1, -1);
        nodes.push(
          <code
            key={matchIndex}
            className="px-1.5 py-0.5 bg-[#1a1a1a] border border-[#D4AF37]/30 text-[#D4AF37] font-mono text-xs rounded"
          >
            {clean}
          </code>
        );
      }
      // Pattern 5: *word* or _word_
      else if (
        (fullMatch.startsWith('*') && fullMatch.endsWith('*')) ||
        (fullMatch.startsWith('_') && fullMatch.endsWith('_'))
      ) {
        let clean = fullMatch.slice(1, -1).trim();
        clean = clean.replace(/^[_*"]+/, '').replace(/[_*"]+$/, '');
        nodes.push(
          <strong key={matchIndex} className="font-semibold text-[#D4AF37]">
            {clean}
          </strong>
        );
      }
      // Pattern 6: [System Tag / Badge]
      else if (fullMatch.startsWith('[') && fullMatch.endsWith(']')) {
        const tagContent = fullMatch.slice(1, -1).trim();
        // Check if it looks like math [m / (c+v)] vs a system badge [HỆ THỐNG ...]
        const isBadge =
          tagContent.includes('HỆ THỐNG') ||
          tagContent.includes('Kinh tế') ||
          tagContent.includes('NỘI DUNG') ||
          tagContent.includes('KẾT THÚC') ||
          tagContent.length < 30;

        if (isBadge) {
          nodes.push(
            <span
              key={matchIndex}
              className="inline-block px-1.5 py-0.5 bg-[#D4AF37]/20 border border-[#D4AF37]/50 text-[#D4AF37] text-[11px] font-bold font-sans uppercase tracking-wider rounded mx-0.5 align-middle"
            >
              [{tagContent}]
            </span>
          );
        } else {
          nodes.push(`[${tagContent}]`);
        }
      } else {
        nodes.push(fullMatch);
      }

      lastIndex = regex.lastIndex;
    }

    if (lastIndex < cleanedText.length) {
      nodes.push(cleanedText.slice(lastIndex));
    }

    return nodes;
  };

  // Split text into lines
  const lines = text.split('\n');

  return (
    <div className={`space-y-2 text-gray-200 font-sans leading-relaxed ${className}`}>
      {lines.map((line, idx) => {
        const trimmed = line.trim();

        if (!trimmed) {
          return <div key={idx} className="h-1.5" />;
        }

        // Heading: #, ##, ###
        if (trimmed.startsWith('#')) {
          const headerText = trimmed.replace(/^#+\s*/, '');
          return (
            <h4
              key={idx}
              className="text-base font-serif font-bold text-[#D4AF37] mt-3 mb-1 tracking-wide uppercase border-b border-[#D4AF37]/20 pb-1"
            >
              {parseInline(headerText)}
            </h4>
          );
        }

        // Bullet list item: • or - or * or +
        if (
          trimmed.startsWith('•') ||
          trimmed.startsWith('- ') ||
          trimmed.startsWith('* ') ||
          trimmed.startsWith('+ ')
        ) {
          const content = trimmed.replace(/^(•|-|\*|\+)\s*/, '');
          return (
            <div key={idx} className="flex items-start space-x-2 my-1 pl-1">
              <span className="text-[#D4AF37] shrink-0 font-bold text-sm leading-snug">•</span>
              <div className="flex-1 text-sm leading-relaxed">{parseInline(content)}</div>
            </div>
          );
        }

        // Numbered list item: 1., 2., 1), 2)
        const numMatch = trimmed.match(/^(\d+)[\.\)]\s+(.*)$/);
        if (numMatch) {
          const [, num, content] = numMatch;
          return (
            <div key={idx} className="flex items-start space-x-2 my-1 pl-1">
              <span className="text-[#D4AF37] shrink-0 font-bold font-sans text-xs bg-[#D4AF37]/15 px-1.5 py-0.5 border border-[#D4AF37]/30 rounded">
                {num}.
              </span>
              <div className="flex-1 text-sm leading-relaxed">{parseInline(content)}</div>
            </div>
          );
        }

        // Blockquote / Notice: >
        if (trimmed.startsWith('>')) {
          const content = trimmed.replace(/^>\s*/, '');
          return (
            <div
              key={idx}
              className="p-3 bg-[#181818] border-l-2 border-[#D4AF37] text-gray-200 text-xs my-2 italic rounded-r"
            >
              {parseInline(content)}
            </div>
          );
        }

        // Regular paragraph
        return (
          <p key={idx} className="text-sm leading-relaxed text-gray-200 my-0.5">
            {parseInline(line)}
          </p>
        );
      })}
    </div>
  );
};
