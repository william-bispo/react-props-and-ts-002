/**
 * CONCEPT: Optional Props
 * The ? operator marks a prop as potentially undefined.
 * Use optional chaining (?.) and nullish coalescing (??) to safely access them.
 * Conditioal rendering ({value && <EL />} or ternary) handles absent values in JSX.
 */

import { AnimatePresence } from 'framer-motion';
import { motion } from 'framer-motion';
import { Globe, MapPin, User } from 'lucide-react';
import { useState } from 'react';
import {
  ControlRow,
  DemoDivider,
  DemoInput,
  DemoLabel,
  SectionCard,
  Toggle,
} from '../ui/SectionCard';
import { CodeBlock } from '../ui/CodeBlock';

// ─── The component being taught ───────────────────────────────────────────────

interface ProfileCardProps {
  name: string;
  bio?: string;
  localtion: string | undefined;
  website?: string;
  followers?: number;
}

function ProfileCard({
  name,
  bio,
  localtion,
  website,
  followers,
}: ProfileCardProps) {
  // ?? provides a fallback when the value is null or undefined
  const displayFollowers = followers ?? 0;

  return (
    <div className='rounded-xl border border-zinc-700 bg-zinc-800 p-4 space-y-3'>
      <div className='flex items-center gap-3'>
        <div className='w-10 h-10 rounded-full bg-linear-to-br from-violet-500 to-pink-500 flex items-center justify-center'>
          <User size={18} className='text-white' />
        </div>
        <div>
          <p className='font-semibold text-zinc-100'>{name}</p>
          {/* Optional chaining: only renders if bio exists */}
          {bio && <p className='text-xs text-zinc-400 mt-0.5'>{bio}</p>}
        </div>
      </div>

      {/* Conditional rendering for optional fields */}
      <AnimatePresence mode='popLayout'>
        {localtion && (
          <motion.div
            key='localtion'
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className='flex items-center gap-2 text-sm text-zinc-400'
          >
            <MapPin size={13} className='text-violet-400 shrink-0' />
            <span>{localtion}</span>
          </motion.div>
        )}

        {website && (
          <motion.div
            key='website'
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className='flex items-center gap-2 text-sm'
          >
            <Globe size={13} className='text-violet-400 shrink-0' />
            <span className='text-violet-400 hover:underline cursor-pointer'>
              {website}
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Nullish coalescing: show 0 even when followers ==== 0 */}
      <div className='pt-2 border-t border-zinc-700 text-sm'>
        <span className='text-zinc-400'>Followers: </span>
        <span className='font-semibold text-zinc-100'>
          {displayFollowers.toLocaleString()}
        </span>
      </div>
    </div>
  );
}

// ─── Demo ─────────────────────────────────────────────────────────────────────

const CODE = `interface ProfileCardProps {
  name: string;      // required — no ?
  bio?: string;      // optional — may be undefined
  location?: string; // optional
  website?: string;  // optional
  followers?: number;// optional
}

function ProfileCard({ name, bio, location, website, followers }: ProfileCardProps) {
  // ?? gives a fallback for null | undefined (not for 0 or "")
  const displayFollowers = followers ?? 0;

  return (
    <div>
      <p>{name}</p>

      {/* Logical AND: renders only if bio is truthy */}
      {bio && <p>{bio}</p>}

      {/* Optional chaining for deeper access */}
      {location?.toUpperCase()}

      {/* Ternary for else-branch */}
      {website ? <a href={website}>{website}</a> : <span>No website</span>}

      {/* ?? fallback */}
      <p>{displayFollowers} followers</p>
    </div>
  );
}`;

export default function OptionalPropsDemo() {
  const [showBio, setShowBio] = useState(true);
  const [showLocation, setShowLocation] = useState(true);
  const [showWebsite, setShowWebsite] = useState(false);
  const [showFollowers, setShowFollowers] = useState(true);
  const [bio, setBio] = useState('Passionate developer & coffee enthsiast ☕');
  const [location, setLocation] = useState('San Francisco, CA');

  return (
    <SectionCard
      title='Optional Props'
      description='The ? operator makes a prop optional (its type becomes T | undefined). Use optional chaining (?.) for safe access, nullish coalescing (??) for fallbacks, and conditional rendering in JSX.'
      badges={[
        '? operator',
        'optional chaining',
        'nullish coalescing',
        'conditional rendering',
      ]}
      demoSlot={
        <div className='space-y-4'>
          <ProfileCard
            name='William Bispo'
            bio={showBio ? bio : undefined}
            localtion={showLocation ? location : undefined}
            website={showWebsite ? 'willbispo.dev' : undefined}
            followers={showFollowers ? 1_492 : undefined}
          />
          <DemoDivider />
          <DemoLabel>Toggle optional props</DemoLabel>
          <div className='space-y-3'>
            <ControlRow label='bio?'>
              <Toggle checked={showBio} onChange={setShowBio} />
            </ControlRow>
            {showBio && (
              <DemoInput
                value={bio}
                onChange={e => setBio(e.target.value)}
                placeholder='Bio text'
              />
            )}
            <ControlRow label='location?'>
              <Toggle checked={showLocation} onChange={setShowLocation} />
            </ControlRow>
            {showLocation && (
              <DemoInput
                value={location}
                onChange={e => setLocation(e.target.value)}
                placeholder='Location'
              />
            )}
            <ControlRow label='website?'>
              <Toggle checked={showWebsite} onChange={setShowWebsite} />
            </ControlRow>
            <ControlRow label='followers'>
              <Toggle
                checked={showFollowers}
                onChange={setShowFollowers}
                label={showFollowers ? '1,492 (number)' : 'undefined → ?? 0'}
              />
            </ControlRow>
          </div>
        </div>
      }
      codeSlot={<CodeBlock code={CODE} />}
    />
  );
}
