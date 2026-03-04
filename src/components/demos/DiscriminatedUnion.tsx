/**
 * CONCEPT: Discriminated Union Props
 * A discriminated union is a union of types that share one common 'discriminant'
 * field (usually a literal like `type` or `kind`). TypeScript narrows the type
 * automatically inside if/switch branches - catching mismatched props at
 * compile time.
 */

import { AlertTriangle, CheckCircle2, ExternalLink, Info, RefreshCcw, XCircle } from "lucide-react";
import { cn } from "../../lib/utils";
import { motion } from 'framer-motion'
import { useState } from "react";
import { DemoDivider, DemoLabel, SectionCard } from "../ui/SectionCard";
import { CodeBlock } from "../ui/CodeBlock";
import { AnimatePresence } from "framer-motion";

// ─── The discriminated union ───────────────────────────────────────────────────
// The `type` literal field is the DISCRIMINANT.
// Each branch can have its own unique extra props.

type AlertProps =
  | {
    type: 'success';
    title: string;
    message: string;
    onDismiss?: () => void;
    // Only success has: showConfetti
    showConfetti?: boolean;
  }
  | {
    type: 'error';
    title: string;
    message: string;
    errorCode?: number;       // only on error
    onRetry?: () => void;     // only on error
  }
  | {
    type: 'warning';
    title: string;
    message: string;
    details?: string;         // only on warning
  }
  | {
    type: 'info';
    title: string
    message: string;
    link?: string;            // only on info
    linkLabel?: string;
  };

// TypeScript narrows the union inside each branch:
function Alert(props: AlertProps) {
  const CONFIG = {
    success: { icon: <CheckCircle2 size={18} />, colors: 'border-green-500/30 bg-green-500/10 text-green-400' },
    error: { icon: <XCircle size={18} />, colors: 'border-red-500/30 bg-red-500/10 text-red-400' },
    warning: { icon: <AlertTriangle size={18} />, colors: 'border-amber-500/30 bg-amber-500/10 text-amber-400' },
    info: { icon: <Info size={18} />, colors: 'border-blue-500/30 bg-blue-500/10 text-blue-400' },
  }

  const { icon, colors } = CONFIG[props.type]

  return (
    <div className={cn('rounded-xl border p-4 space-y-2', colors)}>
      <div className="flex items-start gap-3">
        <span className="mt-0.5 shrink-0">{icon}</span>
        <div className="flex-1 min-w-0 space-y-0.5">
          <p className="font-semibold text-sm">{props.title}</p>
          <p className="text-xs opacity-80">{props.message}</p>
        </div>
      </div>

      {/* Each brancj render its own unique extras */}
      {props.type === 'error' && (
        <div className="flex items-center justify-between pl-9">
          {props.errorCode && (
            <span className="text-xs font-mono opacity-60">Code: {props.errorCode}</span>
          )}
          {props.onRetry && (
            <button
              onClick={props.onRetry}
              className="flex items-center gap-1 text-xs font-medium hover:underline"
            >
              <RefreshCcw size={11} /> Retry
            </button>
          )}
        </div>
      )}

      {props.type === 'warning' && props.details && (
        <p className="text-xs opacity-60 pl-9 border-t border-current/20 pt-2">{props.details}</p>
      )}

      {props.type === 'info' && props.link && (
        <a
          href={props.link}
          className="flex items-center gap-1 text-xs font-medium pl-9 hover:underline"
        >
          <ExternalLink size={11} /> {props.linkLabel ?? 'Learn more'}
        </a>
      )}

      {props.type === 'success' && props.onDismiss && (
        <div className="pl-9">
          <button onClick={props.onDismiss} className="text-xs font-medium hover:underline">
            Dismiss
          </button>
        </div>
      )}
    </div>
  )
}


// ─── Demo ─────────────────────────────────────────────────────────────────────

const CODE = `// The discriminant: "type" — a literal union field
type AlertProps =
  | { type: "success"; message: string; onDismiss?: () => void }
  | { type: "error";   message: string; errorCode?: number; onRetry?: () => void }
  | { type: "warning"; message: string; details?: string }
  | { type: "info";    message: string; link?: string };

function Alert(props: AlertProps) {
  // TypeScript narrows automatically inside each branch:
  if (props.type === "error") {
    // ✓ props.errorCode and props.onRetry are accessible here
    // ✗ props.link would be a TypeScript error
    return <div>{props.errorCode}</div>;
  }

  if (props.type === "info") {
    // ✓ props.link is accessible here
    return <a href={props.link}>Learn more</a>;
  }

  // switch works too — TypeScript exhaustively checks every case
  switch (props.type) {
    case "success": return <SuccessView {...props} />;
    case "warning": return <WarningView {...props} />;
  }
}

// Usage — TypeScript enforces the right props per type:
<Alert type="error" message="Failed" errorCode={404} onRetry={fn} />
<Alert type="info"  message="FYI"    link="/docs" />  // ✓
<Alert type="info"  message="FYI"    errorCode={1} /> // ✗ TypeScript error!`;

type AlertVariant = AlertProps["type"];

const PRESENTS: Record<AlertVariant, AlertProps> = {
  success: {
    type: 'success',
    title: 'Payment successul',
    message: 'Your subscription has been activated. Enjoy you plan!',
    showConfetti: true,
  },
  error: {
    type: 'error',
    title: 'Request failed',
    message: 'Could not connect to the server. Please try again.',
    errorCode: 503,
  },
  warning: {
    type: 'warning',
    title: 'Storage almost full',
    message: "You've used 90% of your storage quota.",
    details: 'Delete old files or upgrade you plan to get more space.',
  },
  info: {
    type: 'info',
    title: 'New feature available',
    message: 'Check out our revamped dashboard experience.',
    link: '#',
    linkLabel: "See what's new",
  }
}

export default function DiscriminatedUnionDemo() {
  const [active, setActive] = useState<AlertVariant>('success')
  const [retried, setRetried] = useState(false)
  const [dismissed, setDismissed] = useState(false)

  const preset = PRESENTS[active]
  const alertProps: AlertProps =
    active === 'error'
      ? { ...preset as Extract<AlertProps, { type: 'error' }>, onRetry: () => setRetried((v) => !v) }
      : active === 'success'
        ? { ...preset as Extract<AlertProps, { type: 'success' }>, onDismiss: () => setDismissed((v) => !v) }
        : preset

  return (
    <SectionCard
      title="Discriminate Union Props"
      description="A discriminated union uses a shared literal field (the 'discriminant') to create a type that can be one of several distinct shapes."
      badges={["type unions", "type narrowing", 'discriminant', 'switch exhaustiveness']}
      demoSlot={
        <div className="space-y-4">
          <DemoLabel>Select alert type - each type has different extra props</DemoLabel>
          <div className="flex flex-wrap gap-1.5">
            {(['success', 'error', 'warning', 'info'] as AlertVariant[]).map((t) => (
              <button
                key={t}
                onClick={() => { setActive(t); setRetried(false); setDismissed(false); }}
                className={cn(
                  'px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors',
                  active === t
                    ? 'bg-violet-500/20 text-violet-300 border-r-violet-500'
                    : 'bg-zinc-800 text-zinc-400 border-zinc-700 hover:text-zinc-200'
                )}
              >
                {t}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            > <Alert {...alertProps} />
            </motion.div>
          </AnimatePresence>

          {active === 'error' && retried && (
            <p className="text-xs text-zinc-500 italic">onRetry() was called! (only error type has this)</p>
          )}
          {active === 'success' && dismissed && (
            <p className="text-xs text-zinc-500 italic">onDismiss() was called! (only success type has this)</p>
          )}

          <DemoDivider />
          <DemoLabel>TypeScript exclusivity - only the right props exist per type</DemoLabel>
          <div className="space-y-1.5">
            {(['success', 'error', 'warning', 'info'] as AlertVariant[]).map((t) => (
              <div key={t} className="flex items-center justify-between text-xs font-mono">
                <span className="text-zinc-500">{t}:</span>
                <div className="flex gap-2">
                  {t === 'error' && <span className="text-cyan-400">errorCode · onRetry</span>}
                  {t === 'success' && <span className="text-green-400">showConfetti · onDismiss</span>}
                  {t === 'warning' && <span className="text-amber-400">details</span>}
                  {t === 'info' && <span className="text-blue-400">link · linkLabel</span>}
                </div>
              </div>
            ))}
          </div>
        </div>
      }
      codeSlot={<CodeBlock code={CODE} />}
    />
  )
}
