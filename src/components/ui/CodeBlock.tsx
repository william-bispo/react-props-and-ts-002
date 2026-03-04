// ─── Tokenizer ────────────────────────────────────────────────────────────────

import { useState } from 'react';
import { cn } from '../../lib/utils';
import { Check, Copy } from 'lucide-react';

type TokenType =
  | 'keyword'
  | 'type'
  | 'string'
  | 'comment'
  | 'number'
  | 'operator'
  | 'plain';

interface Token {
  text: string;
  type: TokenType;
}

const KEYWORDS = new Set([
  'interface',
  'type',
  'function',
  'const',
  'let',
  'var',
  'return',
  'extends',
  'implements',
  'export',
  'default',
  'import',
  'from',
  'as',
  'class',
  'new',
  'this',
  'if',
  'else',
  'for',
  'while',
  'async',
  'await',
  'keyof',
  'typeof',
  'readonly',
  'in',
  'of',
  'React',
  'true',
  'false',
]);

const TYPES = new Set([
  'string',
  'number',
  'boolean',
  'null',
  'undefined',
  'void',
  'any',
  'unknown',
  'never',
  'object',
  'ReactNode',
  'FC',
  'ComponentProps',
  'PropsWithChildren',
  'ReactElement',
  'MouseEvent',
  'ChangeEvent',
  'KeyboardEvent',
  'HTMLButtonElement',
  'HTMLInputElement',
  'HTMLDivElement',
  'MouseEventHandler',
  'ChangeEventHandler',
  'KeyboardEventHandler',
  'Record',
  'Partial',
  'Required',
  'Pick',
  'Omit',
  'ReturnType',
]);

const PATTERNS: [RegExp, TokenType][] = [
  [/^\/\/[^\n]*/, 'comment'],
  [/^\/\*[\s\S]*?\*\//, 'comment'],
  [/^"(?:[^"\\]|\\.)*"/, 'string'],
  [/^'(?:[^'\\]|\\.)*'/, 'string'],
  [/^`(?:[^`\\]|\\.)*`/, 'string'],
  [/^\b\d+(\.\d+)?\b/, 'number'],
  [/^[=<>!&|?:+\-*/]+/, 'operator'],
];

function tokenize(code: string): Token[] {
  const tokens: Token[] = [];
  let remaining = code;

  while (remaining.length > 0) {
    let matched = false;

    for (const [pattern, type] of PATTERNS) {
      const match = remaining.match(pattern);
      if (match) {
        tokens.push({ text: match[0], type });
        remaining = remaining.slice(match[0].length);
        matched = true;
        break;
      }
    }

    if (!matched) {
      const wordMatch = remaining.match(/^\b([A-Za-z_$][A-Za-z0-9_$]*)\b/);
      if (wordMatch) {
        const word = wordMatch[1];
        const type: TokenType = KEYWORDS.has(word)
          ? 'keyword'
          : TYPES.has(word)
            ? 'type'
            : 'plain';
        tokens.push({ text: word, type });
        remaining = remaining.slice(word.length);
      } else {
        tokens.push({ text: remaining[0], type: 'plain' });
        remaining = remaining.slice(1);
      }
    }
  }

  return tokens;
}

// ─── Token Colors ─────────────────────────────────────────────────────────────
const TOKEN_CLASSES: Record<TokenType, string> = {
  keyword: 'text-violet-400',
  type: 'text-cyan-400',
  string: 'text-amber-400',
  comment: 'text-zinc-500 italic',
  number: 'text-green-400',
  operator: 'text-pink-400',
  plain: 'text-zinc-200',
};

// ─── Component ────────────────────────────────────────────────────────────────

interface CodeBlockProps {
  code: string;
  language?: string;
  className?: string;
}

export function CodeBlock({ code, language, className }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const tokens = tokenize(code);

  function handleCopy() {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div
      className={cn(
        'relative rounded-xl overflow-hidden border border-zinc-700 bg-zinc-900',
        className,
      )}
    >
      <div className='flex items-center justify-between px-4 py-2 bg-zinc-800/80 border-b border-zinc-700'>
        <div className='flex items-center gap-2'>
          <div className='flex gap-1.5'>
            <span className='w-3 h-3 rounded-full bg-red-500/70' />
            <span className='w-3 h-3 rounded-full bg-yellow-500/70' />
            <span className='w-3 h-3 rounded-full bg-green-500/70' />
          </div>
          <span className='text-xs text-zinc-500 font-mono ml-2'>
            {language}
          </span>
        </div>
        <button
          onClick={handleCopy}
          className='flex items-center gap-1.5 text-xs text-zinc-400 hover:text-zinc-200 transition-colors cursor-pointer px-2 py-1 rounded-md hover:bg-zinc-700/50'
        >
          {copied ? (
            <Check size={13} className='text-green-400' />
          ) : (
            <Copy size={13} />
          )}
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>
      <pre className='p-4 overflow-x-auto text-sm leading-relaxed'>
        <code>
          {tokens.map((token, i) => (
            <span key={i} className={TOKEN_CLASSES[token.type]}>
              {token.text}
            </span>
          ))}
        </code>
      </pre>
    </div>
  );
}
