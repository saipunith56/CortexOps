import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '../stores/useStore';

const priorityConfig = {
  critical: { color: 'text-cortex-red', bg: 'bg-cortex-red/10', border: 'border-cortex-red/30', dot: 'bg-cortex-red', label: 'CRITICAL' },
  watch: { color: 'text-cortex-amber', bg: 'bg-cortex-amber/10', border: 'border-cortex-amber/30', dot: 'bg-cortex-amber', label: 'WATCH' },
  info: { color: 'text-cortex-blue', bg: 'bg-cortex-blue/10', border: 'border-cortex-blue/30', dot: 'bg-cortex-blue', label: 'INFO' },
};

export default function AlarmPanel() {
  const { alarms, alarmGroups, emergencyActive, alarmsPanelOpen, setAlarmsPanelOpen, acknowledgeAlarm } = useStore();

  return (
    <motion.div
      layout
      className="bg-cortex-surface/60 backdrop-blur-xl border border-cortex-border rounded-2xl flex flex-col overflow-hidden"
      style={{ maxHeight: emergencyActive ? '100%' : 360 }}
    >
      {/* Header */}
      <button
        onClick={() => setAlarmsPanelOpen(!alarmsPanelOpen)}
        className="flex items-center justify-between p-3 border-b border-cortex-border hover:bg-white/5 transition-colors"
      >
        <div className="flex items-center gap-2">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-cortex-amber">
            <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/>
            <line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>
          </svg>
          <span className="text-xs font-semibold text-white uppercase tracking-wider">Alarms</span>
          {alarms.length > 0 && (
            <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold ${
              emergencyActive ? 'bg-cortex-red/20 text-cortex-red' : 'bg-cortex-cyan/20 text-cortex-cyan'
            }`}>
              {alarms.length}
            </span>
          )}
        </div>
        <motion.svg
          animate={{ rotate: alarmsPanelOpen ? 180 : 0 }}
          width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-cortex-muted"
        >
          <polyline points="6 9 12 15 18 9"/>
        </motion.svg>
      </button>

      <AnimatePresence>
        {alarmsPanelOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-y-auto flex-1"
          >
            {/* Alarm Groups (Emergency mode) */}
            {emergencyActive && alarmGroups.length > 0 && (
              <div className="p-2 space-y-2 border-b border-cortex-border">
                <span className="text-[9px] text-cortex-muted uppercase tracking-widest px-2">Root Cause Analysis</span>
                {alarmGroups.map((group) => (
                  <motion.div
                    key={group.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="bg-cortex-bg/60 rounded-lg p-3 border border-cortex-border"
                  >
                    <div className="flex items-start justify-between mb-1">
                      <span className="text-xs font-semibold text-white">{group.title}</span>
                      <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                        group.confidence > 80 ? 'bg-cortex-red/20 text-cortex-red' :
                        group.confidence > 60 ? 'bg-cortex-amber/20 text-cortex-amber' :
                        'bg-cortex-muted/20 text-cortex-muted'
                      }`}>
                        {group.confidence}%
                      </span>
                    </div>
                    <p className="text-[10px] text-cortex-muted leading-relaxed">{group.rootCause}</p>
                    <div className="flex items-center gap-1 mt-2">
                      <span className="text-[9px] text-cortex-muted">{group.alarms.length} related alarms</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}

            {/* Individual Alarms */}
            <div className="p-2 space-y-1">
              {alarms.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-xs text-cortex-muted">No active alarms</p>
                </div>
              ) : (
                alarms.slice(0, 20).map((alarm, i) => {
                  const config = priorityConfig[alarm.priority];
                  return (
                    <motion.div
                      key={alarm.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.03 }}
                      className={`flex items-start gap-2.5 p-2.5 rounded-lg transition-all cursor-pointer ${
                        alarm.acknowledged ? 'opacity-40' : `${config.bg} border ${config.border}`
                      }`}
                      onClick={() => acknowledgeAlarm(alarm.id)}
                    >
                      <div className={`w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0 ${config.dot} ${
                        alarm.priority === 'critical' ? 'animate-pulse' : ''
                      }`} />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-0.5">
                          <span className={`text-[9px] font-bold ${config.color}`}>{config.label}</span>
                          <span className="text-[9px] text-cortex-muted">{alarm.assetName}</span>
                        </div>
                        <p className="text-[11px] text-cortex-text leading-snug">{alarm.message}</p>
                      </div>
                      <span className="text-[9px] text-cortex-muted flex-shrink-0 mt-0.5">
                        {new Date(alarm.timestamp).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </motion.div>
                  );
                })
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
