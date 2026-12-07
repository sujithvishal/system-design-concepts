import React, { useState } from 'react';
import { Check, Copy, FileCode2 } from 'lucide-react';
import { JavaCodeFile } from '../types/lesson';

interface JavaCodeBlockProps {
  files: JavaCodeFile[];
}

const JAVA_KEYWORDS = new Set([
  'public',
  'private',
  'protected',
  'class',
  'interface',
  'record',
  'enum',
  'abstract',
  'static',
  'final',
  'void',
  'return',
  'new',
  'if',
  'else',
  'for',
  'try',
  'catch',
  'throw',
  'throws',
  'import',
  'extends',
  'implements',
  'this',
  'super',
  'boolean',
  'int',
  'long',
  'double',
  'byte',
  'true',
  'false',
  'null',
]);

function highlightJavaLine(line: string): React.ReactNode[] {
  const commentIdx = line.indexOf('//');
  const codePart = commentIdx >= 0 ? line.slice(0, commentIdx) : line;
  const commentPart = commentIdx >= 0 ? line.slice(commentIdx) : '';

  const tokens: React.ReactNode[] = [];
  const regex = /("(?:\\.|[^"\\])*")|(@[A-Za-z_]\w*)|(\b[A-Z][A-Za-z0-9_]*\b)|(\b[a-z_][A-Za-z0-9_]*\b)|(\b\d+(?:\.\d+)?\b)/g;

  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = regex.exec(codePart)) !== null) {
    if (match.index > lastIndex) {
      tokens.push(codePart.slice(lastIndex, match.index));
    }

    const [full, strLit, annotation, typeName, word, numLit] = match;
    if (strLit) {
      tokens.push(
        <span key={key++} className="text-emerald-300">
          {full}
        </span>
      );
    } else if (annotation) {
      tokens.push(
        <span key={key++} className="text-amber-300">
          {full}
        </span>
      );
    } else if (typeName) {
      tokens.push(
        <span key={key++} className="text-sky-300">
          {full}
        </span>
      );
    } else if (word && JAVA_KEYWORDS.has(word)) {
      tokens.push(
        <span key={key++} className="text-indigo-300 font-medium">
          {full}
        </span>
      );
    } else if (numLit) {
      tokens.push(
        <span key={key++} className="text-amber-200">
          {full}
        </span>
      );
    } else {
      tokens.push(full);
    }

    lastIndex = regex.lastIndex;
  }

  if (lastIndex < codePart.length) {
    tokens.push(codePart.slice(lastIndex));
  }

  if (commentPart) {
    tokens.push(
      <span key={key++} className="text-slate-400 italic">
        {commentPart}
      </span>
    );
  }

  return tokens.length > 0 ? tokens : [' '];
}

export function JavaCodeBlock({ files }: JavaCodeBlockProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const safeIndex = activeIndex < files.length ? activeIndex : 0;
  const activeFile = files[safeIndex];
  const lines = activeFile.code.split('\n');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeFile.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="rounded-2xl overflow-hidden border border-slate-800 bg-[#0F172A] text-slate-100">
      {/* Top File Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 bg-slate-900/90 border-b border-slate-800">
        <div className="flex items-center gap-1 overflow-x-auto">
          {files.map((file, idx) => {
            const isActive = idx === safeIndex;
            return (
              <button
                key={file.filename}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-md font-mono text-xs transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-slate-800 text-white font-medium'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                }`}
              >
                <FileCode2 className="w-3.5 h-3.5 text-sky-400" />
                <span>{file.filename}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium text-slate-200 bg-slate-800 hover:bg-slate-700 transition-colors whitespace-nowrap shrink-0"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-emerald-300">Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>Copy Java</span>
            </>
          )}
        </button>
      </div>

      {/* Caption Bar */}
      <div className="px-4 py-2 bg-slate-900/50 border-b border-slate-800/80 text-xs text-slate-400">
        {activeFile.caption}
      </div>

      {/* Code Lines */}
      <div className="overflow-x-auto p-4 font-mono text-[13px] leading-6">
        <table className="w-full border-collapse">
          <tbody>
            {lines.map((line, idx) => (
              <tr key={idx} className="hover:bg-slate-800/40">
                <td className="select-none pr-4 text-right text-slate-500 tabular-nums align-top w-10">
                  {idx + 1}
                </td>
                <td className="whitespace-pre text-slate-100">
                  {highlightJavaLine(line)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
