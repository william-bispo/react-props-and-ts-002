/**
 * CONCEPT: Spread Props (...rest) & ComponentProps
 * Extend native HTML element props using <React.ComponentProps<"element">.
 * The ...rest pattern forwards all unrecognized props to the underlying element,
 * giving you ful HTML attribute support for free.
 */

import { motion } from 'framer-motion';
import type React from 'react';
import { cn } from '../../lib/utils';
import { AlertTriangle } from 'lucide-react';
import { useState } from 'react';
import {
  ControlRow,
  DemoDivider,
  DemoLabel,
  SectionCard,
  Toggle,
} from '../ui/SectionCard';
import { CodeBlock } from '../ui/CodeBlock';

// ─── CustomInput: extends native <input> props ────────────────────────────────

// React.ComponentProps<"input"> gives us ALL native input attributes as types.
// We pick our own extras (label, error) and let the rest pass through.
interface CustomInputProps extends React.ComponentProps<'input'> {
  label: string;
  error?: string;
  // className is already in ComponentProps, so we safely override it
}

// Destructure OUR props, collect the rest with ...rest
function CustomInput({ label, error, className, ...rest }: CustomInputProps) {
  return (
    <div className='space-y-1.5'>
      <label className='text-xs font-medium text-zinc-400'>{label}</label>
      <input
        className={cn(
          'w-full bg-zinc-800 border rounded-lg px-3 py-2 text-sm text-zinc-100',
          'focus:outline-none focus:ring-1 placeholder:text-zinc-500 transition-colors',
          error
            ? 'border-red-500 focus:ring-red-500/50 focus:border-red-500'
            : 'border-zinc-600 focus:ring-violet-500/59 focus:border-violet-500',
          className,
        )}
        // ...rest forwards type, placeholder, disabled, masLength, autoFocus, etc.
        {...rest}
      />
      {error && (
        <div className='flex items-center gap-1.5 text-xs text-red-400'>
          <AlertTriangle size={11} />
          {error}
        </div>
      )}
    </div>
  );
}

// ─── CustomButton: extends native <button> props ──────────────────────────────

type ButtonVariant = 'primary' | 'outline' | 'ghost';

interface CustomButtonProps extends React.ComponentProps<'button'> {
  variant?: ButtonVariant;
}

const BUTTON_STYLES: Record<ButtonVariant, string> = {
  primary: 'bg-violet-600 hover:bg-violet-500 text-white border-transparent',
  outline: 'bg-transparent border-zinc-600 text-zinc-300 hover:bg-violet-700',
  ghost:
    'bg-transparent border-transparent text-zinc-400 hover:text-zinc-200 hover:bt-zinc-700/40',
};

function CustomButton({
  variant = 'primary',
  className,
  children,
  ...rest
}: CustomButtonProps) {
  return (
    <button
      className={cn(
        'px-4 py-2 rounded-xl border text-sm font-medium transition-colors',
        'disabled:opacity-40 disabled:cursor-not-allowed',
        BUTTON_STYLES[variant],
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  );
}

// ─── Demo ─────────────────────────────────────────────────────────────────────

const CODE = `// ComponentProps<"input"> = all native <input> attributes typed
interface CustomInputProps extends React.ComponentProps<"input"> {
  label: string;    // our addition
  error?: string;   // our addition
  // className, type, placeholder, disabled, maxLength… all inherited!
}

// ...rest collects every prop we didn't destructure
function CustomInput({ label, error, className, ...rest }: CustomInputProps) {
  return (
    <div>
      <label>{label}</label>
      <input
        className={cn(baseStyles, error && errorStyles, className)}
        {...rest}  // ← forwards type, placeholder, disabled, etc.
      />
      {error && <span>{error}</span>}
    </div>
  );
}

// All native attributes work automatically:
<CustomInput
  label="Email"
  type="email"           // ← native attr, passed via ...rest
  placeholder="you@example.com"
  maxLength={120}
  required
  autoComplete="email"
  error="Invalid email"
/>

// Same pattern for button:
interface CustomButtonProps extends React.ComponentProps<"button"> {
  variant?: "primary" | "outline";
}`;

export default function SpreadPropsDemo() {
  const [disabled, setDisabled] = useState(false);
  const [showError, setShowError] = useState(false);
  const [inputType, setInputType] = useState<'text' | 'email' | 'password'>(
    'text',
  );
  const [maxLen, setMaxLen] = useState(false);

  return (
    <SectionCard
      title='Spread Props & ComponentProps'
      description="React.ComponentProps<'element'> gives you the full TypeScript type of any native HTML element's props. The ...rest pattern then forwards all unclaimed props straight to the element - zero boilerplate."
      badges={['ComponentProps', '...rest spread', 'extends', 'HTMLAttributes']}
      demoSlot={
        <div className='space-y-4'>
          <CustomInput
            label={`CustomInput - type="${inputType}"${maxLen ? ' maxLength=10' : ''}${showError ? ' + error' : ''}${disabled ? ' disabled' : ''}`}
            type={inputType}
            placeholder='Try typing here...'
            maxLength={maxLen ? 10 : undefined}
            error={showError ? 'This field has an error' : undefined}
          />

          <div className='flex gap-2 flex-wrap'>
            <CustomButton variant='primary' disabled={disabled}>
              Primary
            </CustomButton>
            <CustomButton variant='outline' disabled={disabled}>
              Outline
            </CustomButton>
            <CustomButton variant='ghost' disabled={disabled}>
              Ghost
            </CustomButton>
          </div>

          <DemoDivider />
          <DemoLabel>Pass HTML attributes via ...rest</DemoLabel>
          <div className='space-y-3'>
            <ControlRow label='type (via ...rest)'>
              <div className='flex gap-1.5'>
                {(['text', 'email', 'password'] as const).map(t => (
                  <button
                    key={t}
                    onClick={() => setInputType(t)}
                    className={cn(
                      'px-2.5 py-1 rounded-lg text-xs font-mono border transition-colors',
                      inputType === t
                        ? 'bg-violet-500/20 text-violet-300 border-violet-500/30'
                        : 'bg-zinc-800 text-zinc-400 border-zinc-700 hover:text-zinc-200',
                    )}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </ControlRow>
            <ControlRow label='maxLength={10}'>
              <Toggle
                checked={maxLen}
                onChange={setMaxLen}
                label={maxLen ? 'on' : 'off'}
              />
            </ControlRow>
            <ControlRow label='error?'>
              <Toggle
                checked={showError}
                onChange={setShowError}
                label={showError ? 'visible' : 'hidden'}
              />
            </ControlRow>
            <ControlRow label='disabled'>
              <Toggle
                checked={disabled}
                onChange={setDisabled}
                label={String(disabled)}
              />
            </ControlRow>
          </div>
        </div>
      }
      codeSlot={<CodeBlock code={CODE} />}
    />
  );
}
