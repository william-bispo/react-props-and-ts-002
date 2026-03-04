/**
 * CONCEPT: Render props
 * A render prop is a prop whose value is a function that returns JSX.
 * The parent controls WHAT data to provide; the consumer constrols HOW to render it.
 * Common patterns: render={fn}, renderItem={fn}, or children as a function.
 */

import { AnimatePresence, motion } from 'framer-motion';
import { useState, type ReactNode } from 'react';
import { DemoDivider, DemoLabel, SectionCard } from '../ui/SectionCard';
import { cn } from '../../lib/utils';
import { LayoutGrid, List, ToggleLeft, ToggleRight } from 'lucide-react';
import { CodeBlock } from '../ui/CodeBlock';

// ─── Example 1: Toggle — children as a function ───────────────────gvgvv────────

interface UseToggleRenderProps {
  isOn: boolean;
  toggle: () => void;
}

interface ToggleControlProps {
  initial?: boolean;
  // "children as a function" pattern:
  children: (props: UseToggleRenderProps) => ReactNode;
}

function ToggleControl({ initial = false, children }: ToggleControlProps) {
  const [isOn, setIson] = useState(initial);
  // Calls the function prop, injecting the state the consumer needs
  return <>{children({ isOn, toggle: () => setIson(v => !v) })}</>;
}

// ─── Example 2: DataList — render prop for each item ─────────────────────────

interface DataListProps<T> {
  items: T[];
  renderItem: (item: T, index: number) => ReactNode;
  renderEmpty?: () => ReactNode;
  KeyExtractor: (item: T) => string;
}

function DataList<T>({
  items,
  renderItem,
  renderEmpty,
  KeyExtractor,
}: DataListProps<T>) {
  if (items.length === 0) {
    return (
      <>
        {renderEmpty ? (
          renderEmpty()
        ) : (
          <p className='text-zinc-500 text-sm'>No items.</p>
        )}
      </>
    );
  }
  return (
    <div className='space-y-2'>
      {items.map((item, index) => (
        <div key={KeyExtractor(item)}>{renderItem(item, index)}</div>
      ))}
    </div>
  );
}

// ─── Sample data ──────────────────────────────────────────────────────────────

interface Language {
  id: string;
  name: string;
  type: 'compiled' | 'interpreted' | 'jit';
  stars: number;
}

const LANGUAGES: Language[] = [
  { id: 'ts', name: 'TypeScript', type: 'compiled', stars: 102 },
  { id: 'rs', name: 'Rust', type: 'compiled', stars: 94 },
  { id: 'py', name: 'Python', type: 'interpreted', stars: 88 },
  { id: 'go', name: 'Go', type: 'compiled', stars: 76 },
];

const TYPE_COLORS = {
  compiled: 'text-violet-400 bg-violet-500/10 border-violet-500/20',
  interpreted: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
  jit: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
};

// ─── Demo ─────────────────────────────────────────────────────────────────────

const CODE = `// Pattern 1: children as a function
interface ToggleControlProps {
  initial?: boolean;
  children: (props: { isOn: boolean; toggle: () => void }) => ReactNode;
}

function ToggleControl({ initial = false, children }: ToggleControlProps) {
  const [isOn, setIsOn] = useState(initial);
  return <>{children({ isOn, toggle: () => setIsOn(v => !v) })}</>;
}

// Usage — the consumer decides the UI:
<ToggleControl>
  {({ isOn, toggle }) => (
    <button onClick={toggle}>
      {isOn ? "ON" : "OFF"}
    </button>
  )}
</ToggleControl>

// Pattern 2: renderItem prop
interface DataListProps<T> {
  items: T[];
  keyExtractor: (item: T) => string;
  renderItem: (item: T, index: number) => ReactNode;
  renderEmpty?: () => ReactNode;
}

// Usage:
<DataList
  items={languages}
  keyExtractor={(l) => l.id}
  renderItem={(lang, i) => (
    <div key={lang.id}>
      {i + 1}. {lang.name}
    </div>
  )}
  renderEmpty={() => <p>Nothing here!</p>}
/>`;

export default function RenderPropsDemo() {
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');
  const [items, setItems] = useState(LANGUAGES);

  function removeItem(id: string) {
    setItems(prev => prev.filter(l => l.id !== id));
  }
  function resetItems() {
    setItems(LANGUAGES);
  }

  return (
    <SectionCard
      title='Render Props'
      description='A render prop is a function prop that return JSX. It inverts control - the parent component manages state/data while the consumer decides how to present it. Great for reusable logic.'
      badges={[
        '(props) => ReactNode',
        'children as function',
        'renderItem',
        'inversion of control',
      ]}
      demoSlot={
        <div className='space-y-4'>
          {/* ToggleControl demo */}
          <DemoLabel>
            Patter 1: children as a function (ToggleControl)
          </DemoLabel>
          <ToggleControl initial={false}>
            {({ isOn, toggle }) => (
              <button
                onClick={toggle}
                className={cn(
                  'flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-medium transition-all',
                  isOn
                    ? 'bg-violet-500/20 border-violet-500/40 text-violet-300'
                    : 'bg-zinc-800 border-zinc-600 text-zinc-400',
                )}
              >
                {isOn ? (
                  <ToggleRight size={16} className='text-violet-400' />
                ) : (
                  <ToggleLeft size={16} />
                )}
                Feature flag is <strong>{isOn ? 'ON' : 'OFF'}</strong>
              </button>
            )}
          </ToggleControl>

          <DemoDivider />

          {/* DataList demo */}
          <DemoLabel>Pattern 2: renderItem prop (DataList)</DemoLabel>
          <div className='flex items-center justify-between'>
            <div className='flex gap-1.5'>
              <button
                onClick={() => setViewMode('list')}
                className={cn(
                  'p-1.5 rounded-lg border transition-colors',
                  viewMode === 'list'
                    ? 'bg-violet-500/20 border-violet-500/30 text-violet-400'
                    : 'border-zinc-700 text-zinc-500, hover:text-zinc-300',
                )}
              >
                <List size={14} />
              </button>
              <button
                onClick={() => setViewMode('grid')}
                className={cn(
                  'p-1.5 rounded-lg border transition-colors',
                  viewMode === 'grid'
                    ? 'bg-violet-500/30 text-violet-400'
                    : 'border-zinc-700 text-zinc-500 hover:text-zinc-300',
                )}
              >
                <LayoutGrid size={14} />
              </button>
            </div>
            {items.length < LANGUAGES.length && (
              <button
                onClick={resetItems}
                className='text-xs text-violet-400 hover:underline'
              >
                Restore items
              </button>
            )}
          </div>

          <AnimatePresence mode='wait'>
            <motion.div key={viewMode}>
              <DataList
                items={items}
                KeyExtractor={l => l.id}
                renderEmpty={() => (
                  <div className='text-center py-6 text-zinc-500 text-sm'>
                    All removed -{' '}
                    <button
                      onClick={resetItems}
                      className='text-violet-400 hover:underline'
                    >
                      restore
                    </button>
                  </div>
                )}
                // The consumer decides EXACTLY how each item looks:
                renderItem={(lang, i) =>
                  viewMode === 'list' ? (
                    <motion.div
                      layout
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 8 }}
                      className='flex items-center justify-between px-3 py-2 rounded-lg bg-zinc-800 border border-zinc-700'
                    >
                      <div className='flex items-center gap-3'>
                        <span className='flex-xs text-zinc-600 font-mono w-4'>
                          {i + 1}
                        </span>
                        <span className='text-sm text-zinc-100 font-medium'>
                          {lang.name}
                        </span>
                        <span
                          className={cn(
                            'text-[10px] px-1.5 py-0.5 rounded border font-mono',
                            TYPE_COLORS[lang.type],
                          )}
                        >
                          {lang.type}
                        </span>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      layout
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className='p-3 rounded-lg bg-zinc-800 border border-zinc-700 text-center'
                    >
                      <p className='font-semibold text-zinc-100 text-sm'>
                        {lang.name}
                      </p>
                      <p className='text-xs text-zinc-500'>★ {lang.stars}k</p>
                      <button
                        onClick={() => removeItem(lang.id)}
                        className='text-[10px] text-zinc-600 hover:text-red-400 mt-1 block mx-auto transition-colors'
                      >
                        remove
                      </button>
                    </motion.div>
                  )
                }
              />
            </motion.div>
          </AnimatePresence>
          {viewMode === 'grid' && items.length > 0 && (
            <p className='text-xs text-zinc-600 italic'>
              Same DataList component - different renderItem function =
              different UI
            </p>
          )}
        </div>
      }
      codeSlot={<CodeBlock code={CODE} />}
    />
  );
}
