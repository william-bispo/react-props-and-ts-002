// ─── Section registry ─────────────────────────────────────────────────────────

import {
  Box,
  Braces,
  CircleDashed,
  Component,
  GitBranch,
  Layers,
  Shuffle,
  SlidersHorizontal,
  Wrench,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import { cn } from '../../lib/utils';

export interface SectionMeta {
  id: string;
  label: string;
  icon: LucideIcon;
  subtitle: string;
}

// eslint-disable-next-line react-refresh/only-export-components
export const SECTIONS: SectionMeta[] = [
  {
    id: 'basic',
    label: 'Basic Props',
    icon: Box,
    subtitle: 'Primitive & Unions',
  },
  {
    id: 'default',
    label: 'Default Props',
    icon: SlidersHorizontal,
    subtitle: 'Fallback values',
  },
  {
    id: 'optional',
    label: 'Optional Props',
    icon: CircleDashed,
    subtitle: '? operator & ?? coalescing',
  },
  {
    id: 'children',
    label: 'Children Props',
    icon: Layers,
    subtitle: 'ReactNode & PropsWithChildren',
  },
  {
    id: 'callback',
    label: 'Callback Props',
    icon: Zap,
    subtitle: 'Event handlers & fn types',
  },
  {
    id: 'spread',
    label: 'Spread Props',
    icon: Shuffle,
    subtitle: '...rest & ComponentProps',
  },
  {
    id: 'render',
    label: 'Render Props',
    icon: Component,
    subtitle: 'Function-as-children',
  },
  {
    id: 'generic',
    label: 'Generic Props',
    icon: Braces,
    subtitle: '<T> type parameters',
  },
  {
    id: 'discriminated',
    label: 'Discriminated Unions',
    icon: GitBranch,
    subtitle: 'Type narrowing',
  },
  {
    id: 'utility',
    label: 'Utility Types',
    icon: Wrench,
    subtitle: 'Pick - Omit - Partial',
  },
];

// ─── Component ────────────────────────────────────────────────────────────────

interface SidebarProps {
  activeId: string;
  onSelect: (id: string) => void;
}

export function Sidebar({ activeId, onSelect }: SidebarProps) {
  return (
    <aside className='hidden md:flex flex-col w-60 shrink-0 border-r border-zinc-800 bg-zinc-950 min-h-[calc(100vh-3.5rem)] sticky top-14 self-start max-h-[calc(100vh-3.5rem)] overflow-auto'>
      <nav className='flex flex-col gap-0.5 p-3'>
        {SECTIONS.map((s, idx) => {
          const Icon = s.icon;
          const isActive = s.id === activeId;

          return (
            <button
              key={s.id}
              onClick={() => onSelect(s.id)}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-colors w-full group',
                isActive
                  ? 'bg-violet-500/15 border border-violet-500/25 text-violet-300'
                  : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/60 border border-transparent',
              )}
            >
              {/* Number */}
              <span
                className={cn(
                  'text-[10px] font-mono w-4 shrink-0 text-right',
                  isActive ? 'text-violet-400' : 'text-zinc-600',
                )}
              >
                {String(idx + 1).padStart(2, '0')}
              </span>

              {/* Icon */}
              <Icon
                size={14}
                className={cn(
                  'shrink-0',
                  isActive
                    ? 'text-violet-400'
                    : 'text-zinc-500 group-hover:text-zinc-300',
                )}
              />

              {/* Text */}
              <div className='min-w-0 flex-1'>
                <p
                  className={cn(
                    'text-sm font-medium truncate',
                    isActive ? 'text-violet-200' : '',
                  )}
                >
                  {s.label}
                </p>
                <p className='text-[11px] text-zinc-500 truncate leading-tight'>
                  {s.subtitle}
                </p>
              </div>
            </button>
          );
        })}
      </nav>
    </aside>
  );
}

// ─── Mobile tab bar ───────────────────────────────────────────────────────────

interface MobileNavProps {
  activeId: string;
  onSelect: (id: string) => void;
}

export function MobileNav({ activeId, onSelect }: MobileNavProps) {
  return (
    <div className='md:hidden flex overflow-x-auto gap-1.5 px-4 py-3 border-b border-zinc-800 bg-zinc-950 no-scrollbar'>
      {SECTIONS.map(s => {
        const Icon = s.icon;
        const isActive = s.id === activeId;

        return (
          <button
            key={s.id}
            onClick={() => onSelect(s.id)}
            className={cn(
              'flex items-center gap-1.5 px-3 py-1.5 rounded-lg shrink-0 text-xs font-medium transition-colors',
              isActive
                ? 'bg-violet-500/20 text-violet-300 border border-violet-500/30'
                : 'text-zinc-500 hover:text-zinc-300 bg-zinc-800/50 border border-zinc-700',
            )}
          >
            <Icon size={12} />
            {s.label}
          </button>
        );
      })}
    </div>
  );
}
