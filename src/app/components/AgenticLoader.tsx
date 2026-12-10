import { motion, AnimatePresence } from 'motion/react';
import { useEffect, useState } from 'react';
import { Check } from 'lucide-react';

interface AgenticLoaderProps {
  onComplete?: () => void;
  duration?: number;
}

interface LoadingStep {
  id: number;
  text: string;
  duration: number; // Duration for this specific step in ms
}

const loadingSteps: LoadingStep[] = [
  { id: 0, text: 'Project Overview', duration: 220 },
  { id: 1, text: 'The Problem', duration: 220 },
  { id: 2, text: 'Users', duration: 220 },
  { id: 3, text: 'Key Features', duration: 220 },
  { id: 4, text: 'Pilot Workflow', duration: 220 },
  { id: 5, text: 'Efficiency, Engagement, Analytics', duration: 220 },
];

const totalDuration = loadingSteps.reduce((acc, step) => acc + step.duration, 0);

export function AgenticLoader({ onComplete, duration = totalDuration }: AgenticLoaderProps) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    let stepTimeouts: NodeJS.Timeout[] = [];
    let accumulatedTime = 0;

    // Schedule each step
    loadingSteps.forEach((step, index) => {
      const timeout = setTimeout(() => {
        setCurrentStepIndex(index);

        // Mark previous step as completed
        if (index > 0) {
          setCompletedSteps(prev => [...prev, index - 1]);
        }

        // Update progress based on step completion
        const progressPercent = ((index + 1) / loadingSteps.length) * 100;
        setProgress(progressPercent);
      }, accumulatedTime);

      stepTimeouts.push(timeout);
      accumulatedTime += step.duration;
    });

    // Final completion
    const completeTimeout = setTimeout(() => {
      setCompletedSteps(prev => [...prev, loadingSteps.length - 1]);
      setProgress(100);

      setTimeout(() => {
        setIsVisible(false);
        setTimeout(() => {
          onComplete?.();
        }, 200);
      }, 150);
    }, accumulatedTime);

    return () => {
      stepTimeouts.forEach(timeout => clearTimeout(timeout));
      clearTimeout(completeTimeout);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[100] flex items-center justify-center"
          style={{ background: 'var(--bg-primary)' }}
        >
          <div className="max-w-xl w-full px-6">
            {/* Header with Animated icon */}
            <motion.div
              className="flex items-center justify-center gap-4 mb-10"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <motion.div
                className="relative w-14 h-14 rounded-2xl flex items-center justify-center shrink-0"
                style={{
                  background: 'linear-gradient(135deg, var(--accent-gold), var(--accent-gold-highlight))',
                }}
                animate={{
                  rotate: [0, 10, -10, 0],
                  scale: [1, 1.05, 0.95, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                <svg
                  className="w-7 h-7"
                  style={{ color: '#0A0A0A' }}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                  />
                </svg>
              </motion.div>
              <div>
                <h2
                  className="font-medium"
                  style={{
                    color: 'var(--text-primary)',
                    fontSize: '1.4rem',
                    fontFamily: '"DM Serif Display", serif',
                  }}
                >
                  Loading Project
                </h2>
                <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                  AI is preparing your case study...
                </p>
              </div>
            </motion.div>

            {/* Steps list */}
            <div className="space-y-3 mb-8">
              {loadingSteps.map((step, index) => {
                const isCompleted = completedSteps.includes(index);
                const isCurrent = currentStepIndex === index;
                const isPending = index > currentStepIndex;

                return (
                  <motion.div
                    key={step.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300"
                    style={{
                      background: isCurrent
                        ? 'rgba(214,139,66, 0.1)'
                        : isCompleted
                        ? 'rgba(214,139,66, 0.05)'
                        : 'var(--bg-card)',
                      border: `1px solid ${
                        isCurrent
                          ? 'rgba(214,139,66, 0.3)'
                          : isCompleted
                          ? 'rgba(214,139,66, 0.15)'
                          : 'transparent'
                      }`,
                    }}
                  >
                    {/* Status icon */}
                    <div className="shrink-0">
                      {isCompleted ? (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                          className="w-6 h-6 rounded-full flex items-center justify-center"
                          style={{ background: 'var(--accent-gold)' }}
                        >
                          <Check className="w-4 h-4" style={{ color: '#0A0A0A' }} strokeWidth={3} />
                        </motion.div>
                      ) : isCurrent ? (
                        <motion.div
                          className="w-6 h-6 rounded-full border-2 flex items-center justify-center"
                          style={{ borderColor: 'var(--accent-gold)' }}
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                        >
                          <motion.div
                            className="w-2 h-2 rounded-full"
                            style={{ background: 'var(--accent-gold)' }}
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ duration: 0.8, repeat: Infinity }}
                          />
                        </motion.div>
                      ) : (
                        <div
                          className="w-6 h-6 rounded-full border-2"
                          style={{ borderColor: 'var(--border-dark)' }}
                        />
                      )}
                    </div>

                    {/* Step text */}
                    <p
                      className="text-sm font-medium flex-1"
                      style={{
                        color: isCompleted || isCurrent ? 'var(--text-primary)' : 'var(--text-muted)',
                      }}
                    >
                      {step.text}
                    </p>

                    {/* Step number */}
                    <span
                      className="text-xs font-medium shrink-0"
                      style={{
                        color: isCompleted || isCurrent ? 'var(--accent-gold)' : 'var(--text-dark)',
                      }}
                    >
                      {index + 1}/{loadingSteps.length}
                    </span>
                  </motion.div>
                );
              })}
            </div>

            {/* Progress bar */}
            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
                  Overall Progress
                </span>
                <motion.span
                  className="text-xs font-medium"
                  style={{ color: 'var(--accent-gold)' }}
                  key={Math.round(progress)}
                  initial={{ scale: 1.2 }}
                  animate={{ scale: 1 }}
                >
                  {Math.round(progress)}%
                </motion.span>
              </div>
              <div className="relative w-full h-2 rounded-full overflow-hidden" style={{ background: 'var(--bg-card)' }}>
                <motion.div
                  className="absolute inset-y-0 left-0 rounded-full"
                  style={{
                    background: 'linear-gradient(90deg, var(--accent-gold), var(--accent-gold-highlight))',
                    boxShadow: '0 0 20px var(--accent-gold-highlight)',
                  }}
                  initial={{ width: '0%' }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                />
              </div>
            </div>

            {/* Animated dots */}
            <div className="flex justify-center items-center space-x-2 mt-6">
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  className="w-2 h-2 rounded-full"
                  style={{ background: 'var(--accent-gold)' }}
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.3, 1, 0.3],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    delay: i * 0.2,
                  }}
                />
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
