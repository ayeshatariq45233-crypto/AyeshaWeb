import { useEffect, useState } from 'react';
import { Code2, Globe, Lock, Terminal } from 'lucide-react';
import { motion } from 'motion/react';

export interface CodeLine {
  text: string;
  tone?: 'gold' | 'pearl' | 'mint' | 'muted';
}

interface AnimatedCodeLaptopProps {
  filename: string;
  previewUrl?: string;
  previewTitle?: string;
  previewMetric?: string;
  codeLines: CodeLine[];
  splitPreview?: boolean;
  tiltAngle?: 'left' | 'right' | 'center';
  compact?: boolean;
}

const TONE_CLASSES: Record<NonNullable<CodeLine['tone']>, string> = {
  gold: 'text-[#DFBD80]',
  pearl: 'text-[#FAF7F2]',
  mint: 'text-[#6EE7B7]',
  muted: 'text-[#9F8CB0]',
};

export function AnimatedCodeLaptop({
  filename,
  previewUrl = 'https://ayeshatariq.dev',
  previewTitle = 'WordPress FSE Build',
  previewMetric = '99 CWV · 0.9s LCP',
  codeLines,
  splitPreview = true,
  tiltAngle = 'center',
  compact = false,
}: AnimatedCodeLaptopProps) {
  const [charCount, setCharCount] = useState(999);
  const [reducedMotion, setReducedMotion] = useState(false);

  const totalChars = codeLines.reduce((sum, line) => sum + line.text.length, 0);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    if (mq.matches) {
      setCharCount(totalChars);
      return;
    }

    setCharCount(6);
    const interval = window.setInterval(() => {
      setCharCount((prev) => {
        if (prev >= totalChars + 28) return 4;
        return prev + 1;
      });
    }, 52);

    return () => window.clearInterval(interval);
  }, [filename, totalChars]);

  let remaining = reducedMotion ? totalChars : charCount;

  const rotateClass =
    tiltAngle === 'left'
      ? 'lg:[transform:rotateY(7deg)_rotateX(3deg)]'
      : tiltAngle === 'right'
      ? 'lg:[transform:rotateY(-7deg)_rotateX(3deg)]'
      : '';

  return (
    <div style={{ perspective: 1100 }} className="w-full select-none">
      <motion.div
        animate={
          reducedMotion
            ? { y: 0 }
            : { y: [0, -5, 0] }
        }
        transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
        className={`relative mx-auto w-full transition-transform duration-500 ${rotateClass}`}
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Laptop Display Lid Chassis */}
        <div className="relative overflow-hidden rounded-t-2xl border-2 border-[#DFBD80]/45 bg-[#12051B] shadow-[0_24px_48px_-16px_rgba(20,6,30,0.65)]">
          {/* Webcam Notch Bezel */}
          <div className="flex items-center justify-between border-b border-[#DFBD80]/15 bg-[#0B0312] px-3.5 py-2">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-[#DFBD80]/80" />
              <span className="h-2 w-2 rounded-full bg-[#9F8CB0]/60" />
              <span className="h-2 w-2 rounded-full bg-[#5D4F69]/60" />
            </div>

            <div className="flex items-center gap-1.5 font-mono text-[10px] text-[#F6E8CE]/85 truncate max-w-[60%]">
              <Code2 className="h-3 w-3 shrink-0 text-[#DFBD80]" aria-hidden="true" />
              <span className="truncate">{filename}</span>
            </div>

            <span className="font-mono text-[9px] tabular-nums text-[#6EE7B7] shrink-0">
              {previewMetric}
            </span>
          </div>

          {/* Screen Body: Live Typing Code + Optional Split Browser Preview */}
          <div
            className={`grid ${
              splitPreview ? 'grid-cols-1 sm:grid-cols-12' : 'grid-cols-1'
            } bg-[#0D0415]`}
          >
            {/* Left Code Editor Pane */}
            <div
              className={`${
                splitPreview ? 'sm:col-span-7 border-b sm:border-b-0 sm:border-r border-[#DFBD80]/15' : ''
              } ${compact ? 'p-3 min-h-[146px]' : 'p-4 min-h-[178px]'} font-mono text-[11px] leading-[1.65]`}
            >
              {codeLines.map((line, idx) => {
                const lineChars = Math.max(0, Math.min(line.text.length, remaining));
                const visible = line.text.slice(0, lineChars);
                const isCursorLine =
                  !reducedMotion &&
                  remaining >= 0 &&
                  (lineChars < line.text.length ||
                    (idx === codeLines.length - 1 && remaining >= line.text.length));
                remaining -= line.text.length;

                return (
                  <div key={`${idx}-${line.text}`} className="flex items-baseline gap-2.5">
                    <span className="w-4 shrink-0 text-right text-[10px] tabular-nums text-[#8F7AA3]/60">
                      {idx + 1}
                    </span>
                    <span className={`${TONE_CLASSES[line.tone ?? 'pearl']} whitespace-pre overflow-hidden text-ellipsis`}>
                      {visible}
                      {isCursorLine && (
                        <span
                          aria-hidden="true"
                          className="ml-0.5 inline-block h-3.5 w-1.5 translate-y-0.5 bg-[#DFBD80]"
                        />
                      )}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Right Live Browser Output Preview */}
            {splitPreview && (
              <div
                className={`sm:col-span-5 flex flex-col justify-between bg-[#150821] ${
                  compact ? 'p-3' : 'p-4'
                }`}
              >
                <div>
                  <div className="flex items-center gap-1.5 rounded-md border border-[#DFBD80]/20 bg-[#0B0312] px-2 py-1">
                    <Lock className="h-2.5 w-2.5 shrink-0 text-[#6EE7B7]" aria-hidden="true" />
                    <span className="truncate font-mono text-[9px] text-[#FAF7F2]/75">
                      {previewUrl}
                    </span>
                  </div>

                  <div className="mt-2.5 rounded-lg border border-[#DFBD80]/25 bg-gradient-to-br from-[#230D36] to-[#12051B] p-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-xs font-semibold text-[#FAF7F2] truncate">
                        {previewTitle}
                      </span>
                      <Globe className="h-3 w-3 shrink-0 text-[#DFBD80]" aria-hidden="true" />
                    </div>
                    {/* Animated UI Wireframe Build Bars */}
                    <div className="mt-2 space-y-1.5">
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#DFBD80]/15">
                        <motion.div
                          animate={
                            reducedMotion ? { width: '92%' } : { width: ['38%', '96%', '78%'] }
                          }
                          transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
                          className="h-full rounded-full bg-[#DFBD80]"
                        />
                      </div>
                      <div className="grid grid-cols-3 gap-1.5 pt-1">
                        {[0, 1, 2].map((bar) => (
                          <motion.div
                            key={bar}
                            animate={
                              reducedMotion
                                ? { opacity: 0.8 }
                                : { opacity: [0.45, 1, 0.45] }
                            }
                            transition={{
                              duration: 2.2,
                              delay: bar * 0.35,
                              repeat: Infinity,
                              ease: 'easeInOut',
                            }}
                            className="h-6 rounded border border-[#DFBD80]/20 bg-[#DFBD80]/10"
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-2.5 flex items-center justify-between border-t border-[#DFBD80]/15 pt-2 font-mono text-[9px] text-[#DFBD80]">
                  <span className="inline-flex items-center gap-1">
                    <Terminal className="h-2.5 w-2.5" aria-hidden="true" />
                    <span>Bundle Ready</span>
                  </span>
                  <span className="tabular-nums text-[#6EE7B7]">200 OK</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Sculpted Metallic Laptop Hinge & Base Keyboard Lip */}
        <div
          aria-hidden="true"
          className="relative mx-[-3%] h-4 rounded-b-xl border-x border-b border-[#DFBD80]/55 bg-gradient-to-b from-[#DFBD80] via-[#B48A45] to-[#6B4E1A] shadow-[0_14px_24px_-8px_rgba(20,6,30,0.55)]"
        >
          {/* Central Trackpad Opening Notch */}
          <div className="mx-auto h-1.5 w-20 rounded-b-md bg-[#14061E]/80" />
        </div>
      </motion.div>
    </div>
  );
}
