/**
 * CONCEPT: Basic Props
 * Props are how you pass data into a React component, similar to function arguments.
 * TypeScript interfaces describe the shape of those props.
 */

import { motion } from 'framer-motion';
import { ShieldCheck, ShieldOff, User } from 'lucide-react';
import { cn } from '../../lib/utils';
import { useState } from 'react';
import {
  ControlRow,
  DemoDivider,
  DemoInput,
  DemoLabel,
  DemoSelect,
  SectionCard,
} from '../ui/SectionCard';
import { CodeBlock } from '../ui/CodeBlock';

// ─── The component being taught ───────────────────────────────────────────────

type Role = 'admin' | 'editor' | 'viewer';

// Every prop is REQUIRED - no ? means you must pass it.
interface UserCardProps {
  name: string;
  age: number;
  email: string;
  isVerified: boolean;
  role: Role;
}

const ROLE_COLORS: Record<Role, string> = {
  admin: 'bg-red-500/15 text-red-400 border-red-500/25',
  editor: 'bg-amber-500/15 text-amber-400 border-amber-500/25',
  viewer: 'bg-green-500/15 text-green-400 border-green-500/25',
};

function UserCard({ name, age, email, isVerified, role }: UserCardProps) {
  return (
    <motion.div
      layout
      className='rounded-xl border border-zinc-700 bg-zinc-800 p-4 space-y-3'
    >
      <div className='flex items-start justify-between'>
        <div className='flex items-center gap-3'>
          <div className='w-10 h-10 rounded-full bg-violet-500/20 border border-violet-500/30 flex items-center justify-center'>
            <User size={18} className='text-violet-400' />
          </div>
          <div>
            <p className='font-semibold text-zinc-100'>{name}</p>
            <p className='text-xs text-zinc-400'>{email}</p>
          </div>
        </div>
        <span
          className={cn(
            'text-xs font-medium px-2 py-0.5 rounded-md border',
            ROLE_COLORS[role],
          )}
        >
          {role}
        </span>
      </div>

      <div className='flex items-center justify-between text-sm'>
        <span className='text-zinc-400'>
          Age: <span className='text-zinc-200 font-medium'>{age}</span>
        </span>
        <div className='flex items-center gap-1.5'>
          {isVerified ? (
            <>
              <ShieldCheck size={14} className='text-green-400' />
              <span className='text-green-400 text-xs'>Verified</span>
            </>
          ) : (
            <>
              <ShieldOff size={14} className='text-zinc-500' />
              <span className='text-zinc-500 text-xs'>Unverified</span>
            </>
          )}
        </div>
      </div>
    </motion.div>
  );
}

// ─── Demo ─────────────────────────────────────────────────────────────────────

const CODE = `// Every prop listed here is REQUIRED.
// TypeScript will error if you forget any.
interface UserCardProps {
  name: string;         // text data
  age: number;          // numeric data
  email: string;
  isVerified: boolean;  // true / false
  role: "admin" | "editor" | "viewer"; // union
}

function UserCard({ name, age, email, isVerified, role }: UserCardProps) {
  return (
    <div>
      <p>{name} — Age {age}</p>
      <p>{email}</p>
      <p>Role: {role}</p>
      {isVerified && <span>Verified ✓</span>}
    </div>
  );
}

// Usage — TypeScript checks every prop at compile time:
<UserCard
  name="Alice"
  age={28}
  email="alice@example.com"
  isVerified={true}
  role="admin"
/>`;

export default function BasicPropsDemo() {
  const [name, setName] = useState('William Bispo');
  const [age, setAge] = useState(100);
  const [email, setEmail] = useState('william@email.com');
  const [isVerified, setIsVerified] = useState(true);
  const [role, setRole] = useState<Role>('admin');

  return (
    <SectionCard
      title='Basic Props'
      description='Props are typed function arguments for components. Every prop declared in the interface without ? is required - TypedScript will raise a compile error if you omit it'
      badges={['interface', 'string', 'number', 'boolean', 'union types']}
      demoSlot={
        <div className='space-y-4'>
          <UserCard
            name={name}
            age={age}
            email={email}
            isVerified={isVerified}
            role={role}
          />
          <DemoDivider />
          <DemoLabel>Edit Props live</DemoLabel>
          <div className='space-y-3'>
            <ControlRow label='name: string'>
              <DemoInput
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder='Name'
              />
            </ControlRow>
            <ControlRow label='age: number'>
              <DemoInput
                type='number'
                value={age}
                onChange={e => setAge(Number(e.target.value))}
                min={0}
                max={120}
                className='w-24'
              />
            </ControlRow>
            <ControlRow label='email: string'>
              <DemoInput
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder='Email'
              />
            </ControlRow>
            <ControlRow label='role: Role'>
              <DemoSelect
                value={role}
                onChange={e => setRole(e.target.value as Role)}
                options={[
                  { value: 'admin', label: 'admin' },
                  { value: 'editor', label: 'editor' },
                  { value: 'viewer', label: 'viewer' },
                ]}
              />
            </ControlRow>
            <ControlRow label='isVerified: boolean'>
              <button
                onClick={() => setIsVerified(v => !v)}
                className={cn(
                  'px-3 py-1 rounded-lg text-xs font-mono border transition-colors',
                  isVerified
                    ? 'bg-green-500/15 text-green-400 border-green-500/39'
                    : 'bg-zinc-700 text-zinc-400 border-zinc-600',
                )}
              >
                {String(isVerified)}
              </button>
            </ControlRow>
          </div>
        </div>
      }
      codeSlot={<CodeBlock code={CODE} />}
    />
  );
}
