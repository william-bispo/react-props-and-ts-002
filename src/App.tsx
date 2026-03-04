import React, { lazy, Suspense, useState } from 'react';
import { cn } from './lib/utils';
import { Header } from './components/layout/Header.tsx';
import { MobileNav, Sidebar } from './components/layout/Sidebar.tsx';
import { AnimatePresence } from 'framer-motion';

// Laxy-load each section for better performance
const BasicProps = lazy(() => import('./components/demos/BasicProps.tsx'));
const DefaultProps = lazy(() => import('./components/demos/DefaultProps.tsx'));
const OptionalProps = lazy(
  () => import('./components/demos/OptionalProps.tsx'),
);
const ChildrenProps = lazy(
  () => import('./components/demos/ChildrenProps.tsx'),
);
const CallbackProps = lazy(
  () => import('./components/demos/CallbackProps.tsx'),
);
const SpreadProps = lazy(() => import('./components/demos/SpreadProps.tsx'));
const RenderProps = lazy(() => import('./components/demos/RenderProps.tsx'));
const GenericProps = lazy(() => import('./components/demos/GenericProps.tsx'));
const DiscriminatedUnion = lazy(
  () => import('./components/demos/DiscriminatedUnion.tsx'),
);
const UtilityTypes = lazy(() => import('./components/demos/UtilityTypes.tsx'));

const SECTIONS: Record<string, React.ComponentType> = {
  basic: BasicProps,
  default: DefaultProps,
  optional: OptionalProps,
  children: ChildrenProps,
  callback: CallbackProps,
  spread: SpreadProps,
  render: RenderProps,
  generic: GenericProps,
  discriminated: DiscriminatedUnion,
  utility: UtilityTypes,
};

function LoadingFallback() {
  return (
    <div className='flex items-center justify-center h-40'>
      <div className='w-6 h-6 rounded-full border-2 border-violet-500 border-t-transparent animate-spin' />
    </div>
  );
}

export default function App() {
  const [isDark, setIsDark] = useState(true);
  const [activeId, setActiveId] = useState('basic');

  const ActiveSection = SECTIONS[activeId];

  return (
    <div className={cn(isDark && 'dark')}>
      <div className='min-h-screen bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 transition-colors duration-200'>
        <Header isDark={isDark} onToggleTheme={() => setIsDark(v => !v)} />

        <div className='flex'>
          {/* Sidebar - hidden on mobile */}
          <Sidebar activeId={activeId} onSelect={setActiveId} />

          {/* Main content */}
          <div className='flex-1 min-w-0'>
            {/* Mobile horizontal scrolling tabs */}
            <MobileNav activeId={activeId} onSelect={setActiveId} />

            <main className='p-4 md:p-8 max-w-5xl'>
              <AnimatePresence mode='wait'>
                <Suspense key={activeId} fallback={<LoadingFallback />}>
                  <ActiveSection key={activeId} />
                </Suspense>
              </AnimatePresence>
            </main>
          </div>
        </div>
      </div>
    </div>
  );
}
