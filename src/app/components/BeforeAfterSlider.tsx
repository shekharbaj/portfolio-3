import { useState } from 'react';
import { MoveHorizontal } from 'lucide-react';

interface BeforeAfterSliderProps {
  beforeTitle?: string;
  afterTitle?: string;
  beforeContent: React.ReactNode;
  afterContent: React.ReactNode;
}

export function BeforeAfterSlider({
  beforeTitle = 'Before · Legacy Workflow',
  afterTitle = 'After · Redesigned System',
  beforeContent,
  afterContent,
}: BeforeAfterSliderProps) {
  const [split, setSplit] = useState(52);

  return (
    <div
      className="rounded-2xl border overflow-hidden"
      style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}
    >
      {/* Header */}
      <div
        className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-b"
        style={{ borderColor: 'var(--border-dark)' }}
      >
        <div className="flex items-center gap-3 text-xs" style={{ fontFamily: 'var(--font-mono)' }}>
          <span style={{ color: 'var(--text-muted)' }}>{beforeTitle}</span>
          <span style={{ color: 'var(--border-dark)' }}>|</span>
          <span style={{ color: 'var(--accent)' }}>{afterTitle}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[11px]" style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
            Drag slider ({split}%)
          </span>
          <input
            type="range"
            min={10}
            max={90}
            value={split}
            onChange={(e) => setSplit(Number(e.target.value))}
            aria-label="Compare before and after workflow"
            className="w-24 accent-[#6366F1] cursor-pointer"
          />
        </div>
      </div>

      {/* Comparison Stage */}
      <div className="relative min-h-[260px] select-none overflow-hidden">
        {/* After layer (full width underneath) */}
        <div className="p-6 sm:p-8" style={{ background: 'var(--bg-secondary)' }}>
          {afterContent}
        </div>

        {/* Before layer (clipped from left) */}
        <div
          className="absolute inset-0 p-6 sm:p-8 overflow-hidden"
          style={{
            background: 'var(--bg-primary)',
            clipPath: `inset(0 ${100 - split}% 0 0)`,
          }}
        >
          {beforeContent}
        </div>

        {/* Divider line + handle */}
        <div
          className="absolute top-0 bottom-0 w-px pointer-events-none"
          style={{ left: `${split}%`, background: 'var(--accent)' }}
        >
          <div
            className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full border flex items-center justify-center shadow-lg"
            style={{
              background: 'var(--bg-secondary)',
              borderColor: 'var(--accent)',
              color: 'var(--accent)',
            }}
          >
            <MoveHorizontal className="w-4 h-4" />
          </div>
        </div>
      </div>
    </div>
  );
}
