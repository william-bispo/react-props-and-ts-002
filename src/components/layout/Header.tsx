import { BookOpen, Moon, Sun } from 'lucide-react';
import { cn } from '../../lib/utils';

interface HeaderProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

export function Header({ isDark, onToggleTheme }: HeaderProps) {
  return (
    <header
      className={cn(
        'sticky top-0 z-40 flex items-center justify-between',
        'px-6 h-14 border-b',
        'bg-zinc-950/90 dark:bg-zinc-950/90 backdrop-blur-sm',
        'border-zinc-800',
      )}
    >
      {/* Logo / title */}
      <div className='flex items-center gap-3'>
        <div className='flex items-center justify-center w-8 h-8 rounded-lg bg-violet-500/20 border border-violet-500/30'>
          <BookOpen size={16} className='text-violet-400' />
        </div>
        <div className='leading-tight'>
          <span className='font-bold text-zinc-50 text-sm'>React Props</span>
          <span className='text-zinc-400 text-sm'> · Explorer</span>
        </div>
      </div>

      {/* Right Controls */}
      <div className='flex items-center gap-3'>
        <span className='hidden sm:inline text-xs text-zinc-500 font-mono'>
          TypeScript + Tailwind + Framer Motion
        </span>

        <button
          onClick={onToggleTheme}
          className={cn(
            'flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors',
            'border border-zinc-700 hover:border-zinc-500',
            'text-zinc-400 hover:text-zinc-200 bg-zinc-800/50 hover:bg-zinc-700/50',
          )}
          title='Toggle theme'
        >
          {isDark ? <Sun size={13} /> : <Moon size={13} />}
          {isDark ? 'Light' : 'Dark'}
        </button>
      </div>
    </header>
  );
}
