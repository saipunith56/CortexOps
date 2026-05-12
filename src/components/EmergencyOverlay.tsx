import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '../stores/useStore';

export default function EmergencyOverlay() {
  const store = useStore();
  const { emergencyActive, guidedActions, toggleGuidedAction } = store;
  const allDone = guidedActions.length > 0 && guidedActions.every((a) => a.done);

  useEffect(() => {
    if (!emergencyActive || guidedActions.length === 0 || !allDone) return;
    const t = setTimeout(() => {
      store.setEmergencyActive(false);
      store.setMode('normal');
      store.setAlarms([{
        id: `resolved-${Date.now()}`, assetId: 'pump-1', assetName: 'Cooling Pump',
        message: 'Incident resolved — all guided actions completed successfully.',
        priority: 'info', timestamp: Date.now(),
      }]);
      store.setAlarmGroups([]);
      store.setGuidedActions([
        { id: 'ga1', text: 'Isolate Cooling Pump P-101', done: false },
        { id: 'ga2', text: 'Activate backup cooling system', done: false },
        { id: 'ga3', text: 'Reduce Boiler temperature to 150degC', done: false },
        { id: 'ga4', text: 'Open emergency relief valve V-302', done: false },
        { id: 'ga5', text: 'Notify shift supervisor', done: false },
      ]);
    }, 1200);
    return () => clearTimeout(t);
  }, [allDone]);

  return (
    <AnimatePresence>
      {emergencyActive && (
        <>
          <motion.div initial={{ y: -60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -60, opacity: 0 }} transition={{ duration: 0.4 }} className="fixed top-14 left-0 right-0 z-40 bg-cortex-red/10 border-b border-cortex-red/30 backdrop-blur-xl">
            <div className="flex items-center justify-center gap-3 py-2">
              <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 1, repeat: Infinity }} className="w-3 h-3 rounded-full bg-cortex-red" />
              <span className="text-xs font-bold text-cortex-red uppercase tracking-widest">Major Incident Active — Cooling System Failure</span>
              <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 1, repeat: Infinity, delay: 0.5 }} className="w-3 h-3 rounded-full bg-cortex-red" />
            </div>
          </motion.div>

          <motion.div initial={{ x: 400, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: 400, opacity: 0 }} transition={{ duration: 0.5, delay: 0.3 }} className="fixed right-4 top-28 z-40 w-72 bg-cortex-surface/95 backdrop-blur-xl border border-cortex-red/30 rounded-2xl overflow-hidden glow-red">
            <div className="p-3 border-b border-cortex-red/20 bg-cortex-red/5">
              <div className="flex items-center gap-2">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ff1744" strokeWidth="2"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/></svg>
                <span className="text-xs font-bold text-cortex-red uppercase tracking-wider">Guided Actions</span>
              </div>
              <p className="text-[10px] text-cortex-muted mt-1">{guidedActions.filter(a => a.done).length} / {guidedActions.length} completed</p>
              <div className="h-1 bg-cortex-bg rounded-full mt-2 overflow-hidden">
                <motion.div className="h-full bg-cortex-red rounded-full" animate={{ width: `${(guidedActions.filter(a => a.done).length / guidedActions.length) * 100}%` }} transition={{ duration: 0.5 }} />
              </div>
            </div>

            <div className="p-2 space-y-1 max-h-64 overflow-y-auto">
              {guidedActions.map((action, i) => (
                <motion.button key={action.id} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 + i * 0.1 }} onClick={() => toggleGuidedAction(action.id)}
                  className={`w-full text-left flex items-start gap-2.5 p-2.5 rounded-lg transition-all ${action.done ? 'bg-cortex-green/5 opacity-60' : 'bg-cortex-bg/40 hover:bg-cortex-bg/60'}`}
                >
                  <div className={`w-4 h-4 rounded border flex-shrink-0 mt-0.5 flex items-center justify-center transition-all ${action.done ? 'bg-cortex-green border-cortex-green' : 'border-cortex-muted/40'}`}>
                    {action.done && <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>}
                  </div>
                  <span className={`text-[11px] leading-snug ${action.done ? 'line-through text-cortex-muted' : 'text-cortex-text'}`}>{action.text}</span>
                </motion.button>
              ))}

              {allDone && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} transition={{ duration: 0.4 }} className="pt-1">
                  <div className="rounded-xl bg-cortex-green/10 border border-cortex-green/30 p-3">
                    <div className="flex items-center gap-2 mb-1">
                      <motion.svg animate={{ scale: [1, 1.3, 1] }} transition={{ duration: 0.8, repeat: Infinity }} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#00e676" strokeWidth="2.5"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></motion.svg>
                      <span className="text-xs font-bold text-cortex-green uppercase tracking-wider">All Actions Complete</span>
                    </div>
                    <p className="text-[10px] text-cortex-muted">Resolving incident and normalizing systems...</p>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 0.03 }} className="fixed inset-0 z-30 pointer-events-none overflow-hidden">
            <motion.div animate={{ y: ['-100%', '100%'] }} transition={{ duration: 4, repeat: Infinity, ease: 'linear' }} className="w-full h-32 bg-gradient-to-b from-transparent via-cortex-red to-transparent" />
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
