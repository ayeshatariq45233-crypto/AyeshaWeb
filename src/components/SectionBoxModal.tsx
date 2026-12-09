import { useEffect, type ReactNode } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { SectionBoxId } from './HeroAndAbout';
import { SECTION_BOXES } from './SectionBoxesHub';

interface SectionBoxModalProps {
  activeBoxId: SectionBoxId | null;
  onClose: () => void;
  onSelectBox: (id: SectionBoxId) => void;
  children: ReactNode;
}

export function SectionBoxModal({
  activeBoxId,
  onClose,
  onSelectBox,
  children,
}: SectionBoxModalProps) {
  const currentIdx = SECTION_BOXES.findIndex((b) => b.id === activeBoxId);
  const activeMeta = currentIdx >= 0 ? SECTION_BOXES[currentIdx] : null;

  const handlePrev = () => {
    if (currentIdx === -1) return;
    const prevIdx = (currentIdx - 1 + SECTION_BOXES.length) % SECTION_BOXES.length;
    onSelectBox(SECTION_BOXES[prevIdx].id);
  };

  const handleNext = () => {
    if (currentIdx === -1) return;
    const nextIdx = (currentIdx + 1) % SECTION_BOXES.length;
    onSelectBox(SECTION_BOXES[nextIdx].id);
  };

  useEffect(() => {
    if (!activeBoxId) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeBoxId, onClose]);

  const isLightTheme = activeMeta?.theme === 'light';

  return (
    <AnimatePresence>
      {activeBoxId && activeMeta && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={activeMeta.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/84 p-3 sm:p-6 backdrop-blur-md"
        >
          <motion.div
            key={activeMeta.id}
            initial={{ opacity: 0, scale: 0.985, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.985, y: 8 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className={`relative flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border shadow-[0_32px_90px_-16px_rgba(0,0,0,0.94)] ${
              isLightTheme
                ? 'border-[#8A6220]/30 bg-[#FAF7F2] text-[#191221]'
                : 'border-[#DFBD80]/35 bg-gradient-to-br from-[#140D1E] via-[#0B0712] to-[#07040C] text-[#FAF7F2]'
            }`}
          >
            {/* Top Bar inside the Open Atelier Box */}
            <div
              className={`flex flex-wrap items-center justify-between gap-4 border-b px-5 py-3.5 md:px-8 ${
                isLightTheme
                  ? 'border-[#8A6220]/15 bg-white/90'
                  : 'border-[#DFBD80]/18 bg-[#07040C]/90'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span
                  className={`font-mono text-xs font-semibold tabular-nums ${
                    isLightTheme ? 'text-[#8A6220]' : 'text-[#DFBD80]'
                  }`}
                >
                  Atelier Box {activeMeta.index} / {SECTION_BOXES.length}
                </span>
                <span
                  aria-hidden="true"
                  className={isLightTheme ? 'text-[#8A6220]/35' : 'text-[#DFBD80]/35'}
                >
                  ·
                </span>
                <span
                  className={`text-sm font-semibold truncate ${
                    isLightTheme ? 'text-[#191221]' : 'text-[#FAF7F2]'
                  }`}
                >
                  {activeMeta.title}
                </span>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <select
                  aria-label="Jump to another section box"
                  value={activeMeta.id}
                  onChange={(e) => onSelectBox(e.target.value as SectionBoxId)}
                  className={`hidden sm:block rounded-lg border px-3 py-1.5 text-xs font-medium focus:outline-none cursor-pointer ${
                    isLightTheme
                      ? 'border-[#8A6220]/25 bg-white text-[#191221] focus:border-[#8A6220]'
                      : 'border-[#DFBD80]/30 bg-[#120A1C] text-[#F4E6CA] focus:border-[#DFBD80]'
                  }`}
                >
                  {SECTION_BOXES.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.index}. {b.title}
                    </option>
                  ))}
                </select>

                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous section box"
                  className={`inline-flex h-9 w-9 items-center justify-center rounded-lg border transition-colors cursor-pointer ${
                    isLightTheme
                      ? 'border-[#8A6220]/25 bg-white text-[#191221] hover:border-[#8A6220]'
                      : 'border-[#DFBD80]/30 bg-[#120A1C] text-[#F4E6CA] hover:border-[#DFBD80]'
                  }`}
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next section box"
                  className={`inline-flex h-9 w-9 items-center justify-center rounded-lg border transition-colors cursor-pointer ${
                    isLightTheme
                      ? 'border-[#8A6220]/25 bg-white text-[#191221] hover:border-[#8A6220]'
                      : 'border-[#DFBD80]/30 bg-[#120A1C] text-[#F4E6CA] hover:border-[#DFBD80]'
                  }`}
                >
                  <ChevronRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close section box"
                  className={`inline-flex h-9 w-9 items-center justify-center rounded-lg border transition-colors cursor-pointer ${
                    isLightTheme
                      ? 'border-[#8A6220]/25 bg-white text-[#191221] hover:bg-[#191221] hover:text-[#DFBD80]'
                      : 'border-[#DFBD80]/30 bg-[#120A1C] text-[#FAF7F2] hover:border-[#DFBD80]'
                  }`}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Scrollable Body of the Open Atelier Box */}
            <div className="overflow-y-auto p-6 sm:p-8 md:p-10">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
