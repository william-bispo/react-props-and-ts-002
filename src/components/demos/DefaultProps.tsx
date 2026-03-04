/**
 * CONCEPT: Default Props
 * Instead of React.defaultProps (deprecated), use ES6 default parameter values
 * inside the destructuring assignment. The prop becomes optional at the call site
 * but always has a value inside the component.
 */

import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';
import { Loader2 } from 'lucide-react';
import { useState } from 'react';
import {
  ControlRow,
  DemoDivider,
  DemoLabel,
  DemoSelect,
  SectionCard,
  Toggle,
} from '../ui/SectionCard';
import { CodeBlock } from '../ui/CodeBlock';

// ─── The component being taught ───────────────────────────────────────────────

type Variant = 'primary' | 'secondary' | 'danger' | 'ghost';
type Size = 'sm' | 'md' | 'lg';

interface ButtonProps {
  label: string;
  variant?: Variant;
  size?: Size;
  fullWidth?: boolean;
  loading?: boolean;
  onClick?: () => void;
}

const VARIANT_STYLES: Record<Variant, string> = {
  primary: 'bg-violet-600 hover:bg-violet-500 text-white border-transparent',
  secondary: 'bg-zinc-700 hover:bg-zinc-600 text-white border-transparent',
  danger: 'bg-red-600/80 hover:bg-red-500 text-white border-transparent',
  ghost: 'bg-transparent hover:bg-zinc-700/50 text-zinc-300 border-zinc-600',
};

const SIZE_STYLES: Record<Size, string> = {
  sm: 'px-3 py-1.5 text-xs rounded-lg',
  md: 'px-4 py-2 text-sm rounded-xl',
  lg: 'px-6 py-3 text-base rounded-xl',
};

// Default values are assingned in the destructuring ↓
function Button({
  label,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  loading = false,
  onClick,
}: ButtonProps) {
  return (
    <motion.button
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      disabled={loading}
      className={cn(
        'border font-medium transition-all duration-150 flex items-center justify-center gap-2',
        VARIANT_STYLES[variant],
        SIZE_STYLES[size],
        fullWidth && 'w-full',
        loading && 'opacity-60 cursor-not-allowed',
      )}
    >
      {loading && <Loader2 size={14} className='animate-spin' />}
      {label}
    </motion.button>
  );
}

// ─── Demo ─────────────────────────────────────────────────────────────────────

const CODE = `interface ButtonProps {
  label: string;
  variant?: "primary" | "secondary" | "danger" | "ghost";
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
  loading?: boolean;
  onClick?: () => void;
}

// Default values set via ES6 destructuring defaults:
function Button({
  label,
  variant = "primary",  // ← used when prop is omitted
  size = "md",
  fullWidth = false,
  loading = false,
  onClick,
}: ButtonProps) {
  return <button ...>{label}</button>;
}

// Minimal usage — defaults kick in automatically:
<Button label="Save" />

// Override only what you need:
<Button label="Delete" variant="danger" size="lg" />`;

export default function DefaultPropsDemo() {
  const [variant, setVariant] = useState<Variant>('primary');
  const [size, setSize] = useState<Size>('md');
  const [fullWidth, setFullWidth] = useState(false);
  const [loading, setLoading] = useState(false);

  return (
    <SectionCard
      title='Default Props'
      description="Mark props optional with ? and provide fallback values directly in the destructuring. React's old defaultProps API is deprecated - this pattern is simpler and fully type-safe."
      badges={['optional (?)', 'default parameters', 'ES6 destructuring']}
      demoSlot={
        <div className='space-y-4'>
          <div
            className={cn(
              'p-4 rounded-xl bg-zinc-800/60 flex',
              fullWidth ? '' : 'justify-center',
            )}
          >
            <Button
              label='Click me'
              variant={variant}
              size={size}
              fullWidth={fullWidth}
              loading={loading}
              onClick={() => {}}
            />
          </div>

          <DemoDivider />
          <DemoLabel>Tweak props (omitting a prop uses its default)</DemoLabel>
          <div className='space-y-3'>
            <ControlRow label='variant?'>
              <DemoSelect
                value={variant}
                onChange={e => setVariant(e.target.value as Variant)}
                options={[
                  { value: 'primary', label: 'primary (default)' },
                  { value: 'secondary', label: 'secondary' },
                  { value: 'danger', label: 'danger' },
                  { value: 'ghost', label: 'ghost' },
                ]}
              />
            </ControlRow>
            <ControlRow label='size?'>
              <DemoSelect
                value={size}
                onChange={e => setSize(e.target.value as Size)}
                options={[
                  { value: 'sm', label: 'sm' },
                  { value: 'md', label: 'md (default)' },
                  { value: 'lg', label: 'lg' },
                ]}
              />
            </ControlRow>
            <ControlRow label='fullWidth'>
              <Toggle
                checked={fullWidth}
                onChange={setFullWidth}
                label={String(fullWidth)}
              />
            </ControlRow>
            <ControlRow label='loading?'>
              <Toggle
                checked={loading}
                onChange={setLoading}
                label={String(loading)}
              />
            </ControlRow>
          </div>
        </div>
      }
      codeSlot={<CodeBlock code={CODE} />}
    />
  );
}
