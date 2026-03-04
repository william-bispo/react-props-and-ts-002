/**
 * CONCEPT: Generic Props
 * Generic components use a type parameter <T> to work with any data shape
 * while keeping full type safety. The parent infers T from the data you pass in.
 */
 
 mport { Check, ChevronDown } from 'lucide-react';
import React, { useState } from 'react';
import { cn } from '../../lib/utils';
import { motion } from 'framer-motion';
import { AnimatePresence } from 'framer-motion';
import { DemoDivider, DemoLabel, SectionCard } from '../ui/SectionCard';
import { CodeBlock } from '../ui/CodeBlock';

// ─── Generic Select<T> ────────────────────────────────────────────────────────

// T can be any type - the caller decides
interface SelectProps<T> {
  options: T[];
  value: T | null;
  onChange: (value: T) => void;
  getLabel: (item: T) => string; // how to turn T into display text
  getValue: (item: T) => string; // how to turn T into a unique key
  placeholder?: string;
}

function Select<T>({
  options,
  value,
  onChange,
  getLabel,
  getValue,
  placeholder = 'Select...',
}: SelectProps<T>) {
  const [open, setOpen] = useState(false);

  const selectedLabel = value ? getLabel(value) : null;

  return (
    <div className='relative'>
      <button
        onClick={() => setOpen(v => !v)}
        className='w-full flex items-center justify-between gap-3 px-3 py-2 rounded-xl border border-zinc-600 bg-zinc-800 text-sm text-zinc-200 hover:border-zinc-500 transition-colors'
      >
        <span className={selectedLabel ? 'text-zinc-100' : 'text-zinc-500'}>
          {selectedLabel ?? placeholder}
        </span>
        <ChevronDown
          size={14}
          className={cn(
            'text-zinc-500 transition-transform',
            open && 'rotate-180',
          )}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -4, scaleY: 0.95 }}
            animate={{ opacity: 1, y: 0, scaleY: 1 }}
            exit={{ opacity: 0, y: -4, scaleY: 0.95 }}
            transition={{ duration: 0.15 }}
            style={{ transformOrigin: 'top' }}
            className='absolute z-10 w-full mt-1 rounded-xl border border-zinc-700 bg-zinc-800 shadow-2xl overflow-hidden'
          >
            {options.map(opt => {
              const isSelected = value
                ? getValue(value) === getValue(opt)
                : false;
              return (
                <button
                  key={getValue(opt)}
                  onClick={() => {
                    onChange(opt);
                    setOpen(false);
                  }}
                  className={cn(
                    'w-full flex items-center justify-between px-3 py-2 text-sm text-left transition-colors',
                    isSelected
                      ? 'bg-violet-500/20 text-violet-300'
                      : 'text-zinc-300 hover:bg-zinc-700',
                  )}
                >
                  {getLabel(opt)}
                  {isSelected && (
                    <Check size={13} className='text-violet-400' />
                  )}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Generic List<T> ──────────────────────────────────────────────────────────

interface ListProps<T> {
  items: T[]
  getKey: (item: T) => string
  renderItem: (item: T) => React.ReactNode;
  emptyMessage?: string;
}

function List<T>({ items, getKey, renderItem, emptyMessage = "No items" }: ListProps<T>) {
  if (items.length === 0) {
    return <p className='text-zinc-500 text-sm py2'>{emptyMessage}</p>;
  }
  return (
    <div className='space-y-1.5'>
      {items.map((item) => (
        <div key={getKey(item)}>{renderItem(item)}</div>
      ))}
    </div>
  )
}

// ─── Sample data types ────────────────────────────────────────────────────────

interface Country { code: string; name: string; flag: string; }
interface Color { hex: string, name: string; }
interface Framework { id: string; name: string; lang: string; }

const COUNTRIES: Country[] = [
  { code: 'us', name: 'United States', flag: 'us' },
  { code: 'jp', name: 'Japan', flag: 'JP' },
  { code: 'de', name: 'Germany', flag: 'DE' },
  { code: 'br', name: 'Brazil', flag: 'BR' },
]

const COLORS: Color[] = [
  { hex: "#8b5cf6", name: "Violet" },
  { hex: "#06b6d4", name: "Cyan" },
  { hex: "#f59e0b", name: "Amber" },
  { hex: "#22c55e", name: "Green" }
]

const FRAMEWORKS: Framework[] = [
  { id: 'react', name: "React", lang: 'JS/TS' },
  { id: 'vue', name: "Vue", lang: 'JS/TS' },
  { id: 'svelte', name: "Svelte", lang: 'JS/TS' },
  { id: 'solid', name: "SolidJS", lang: 'JS/TS' },
]

// ─── Demo ─────────────────────────────────────────────────────────────────────

const CODE = `// <T> makes the component generic — caller provides the concrete type
interface SelectProps<T> {
  options: T[];
  value: T | null;
  onChange: (value: T) => void;
  getLabel: (item: T) => string; // adapter function
  getValue: (item: T) => string; // key extractor
}

// Note: function keyword required for generics in .tsx files
function Select<T>({ options, value, onChange, getLabel, getValue }: SelectProps<T>) {
  return (
    <div>
      {options.map((opt) => (
        <button key={getValue(opt)} onClick={() => onChange(opt)}>
          {getLabel(opt)}
        </button>
      ))}
    </div>
  );
}

// TypeScript INFERS T from the data you pass — no need to annotate:
const [country, setCountry] = useState<Country | null>(null);

<Select
  options={countries}         // T is inferred as Country
  value={country}
  onChange={setCountry}       // (value: Country) => void ✓
  getLabel={(c) => c.name}    // c is typed as Country ✓
  getValue={(c) => c.code}
/>`;

export default function GenericPropsDemo() {
  const [country, setCountry] = useState<Country | null>(null);
  const [color, setColor] = useState<Color | null>(null);
  const [framework, setFramework] = useState<Framework | null>(null)

  return (
    <SectionCard
      title='Generic Props'
      description='Generic components use a type parameter <T> to stay type-safe with any data shape. TypeScript infers T from the props you pass - you rarely need to annotate it explicitly'
      badges={["<T> generics", "type inference", "function keyword", "generic constraints"]}
      demoSlot={
        <div className='space-y-4'>
          <DemoLabel>One Select&lt;T&gt; component - three different data types</DemoLabel>

          <div className='space-y-3'>
            <div>
              <p className='text-xs text-zinc-500 mb-1.5 font-mono'>Select&lt;Country&gt;</p>
              <Select
                options={COUNTRIES}
                value={country}
                onChange={setCountry}
                getLabel={(c) => `${c.flag} ${c.name}`}
                getValue={(c) => c.code}
                placeholder='Choose a country...'
              />
            </div>

            <div>
              <p className='text-xs text-zinc-500 mb-1.5 font-mono'>Select&lt;Color&gt;</p>
              <Select
                options={COLORS}
                value={color}
                onChange={setColor}
                getLabel={(c) => c.name}
                getValue={(c) => c.hex}
                placeholder='Choose a color...'
              />
              {color && (
                <div
                  className='mt-2 h-6 rounded-lg border border-zinc-600 transition-colors'
                  style={{ backgroundColor: color.hex }}
                />
              )}
            </div>

            <div>
              <p className='text-xs text-zinc-500 mb-1.5 font-mono'>Select&lt;Framework&gt;</p>
            </div>
          </div>

          <DemoDivider />
          <DemoLabel>Generic List&lt;T&gt; rendering the same data</DemoLabel>
          <List
            items={FRAMEWORKS}
            getKey={(f) => f.id}
            renderItem={(f) => (
              <div className='flex items-center justify-between px-3 py-2 rounded-lg bg-zinc-800 border border-r-zinc-700 text-sm'>
                <span className='text-zinc-200'>{f.name}</span>
                <span className='text-xs text-zinc-500 font-mono'>{f.lang}</span>
              </div>
            )}
          />
        </div>
      }
      codeSlot={<CodeBlock code={CODE} />}
    />
  )
}
