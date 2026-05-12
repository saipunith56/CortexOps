import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useStore } from '../stores/useStore';

export default function TopBar() {
  const { user, setCurrentPage, currentPage, setSettingsOpen, emergencyActive, setEmergencyActive, setMode, setAlarms, setAlarmGroups, setGuidedActions, setUserRole } = useStore();
  const [time, setTime] = useState(new Date());
  const role = user?.role ?? 'Operator';

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const resolveEmergency = () => {
    setEmergencyActive(false);
    setMode('normal');
    setAlarms([{
      id: `resolved-${Date.now()}`,
      assetId: 'pump-1',
      assetName: 'Cooling Pump',
      message: 'All systems normalized — incident resolved',
      priority: 'info',
      timestamp: Date.now(),
    }]);
    setAlarmGroups([]);
    setGuidedActions([
      { id: 'ga1', text: 'Isolate Cooling Pump P-101 from main loop', done: false },
      { id: 'ga2', text: 'Activate backup cooling system', done: false },
      { id: 'ga3', text: 'Reduce Boiler temperature setpoint to 150°C', done: false },
      { id: 'ga4', text: 'Open emergency pressure relief valve V-302', done: false },
      { id: 'ga5', text: 'Notify shift supervisor and log incident', done: false },
    ]);
  };

  return (
    <motion.header
      initial={{ y: -60 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="h-14 bg-cortex-surface/90 backdrop-blur-xl border-b border-cortex-border flex items-center justify-between px-4 z-50 relative"
    >
      {/* Left: Logo + Plant */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cortex-cyan to-cortex-blue flex items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2L2 7l10 5 10-5-10-5z"/>
              <path d="M2 17l10 5 10-5"/>
              <path d="M2 12l10 5 10-5"/>
            </svg>
          </div>
          <span className="font-bold text-white text-sm tracking-tight">CortexOps</span>
        </div>

        <div className="h-6 w-px bg-cortex-border" />

        <div className="flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${emergencyActive ? 'bg-cortex-red animate-pulse' : 'bg-cortex-green'}`} />
          <span className="text-xs text-cortex-muted">Smart Factory Alpha</span>
        </div>
      </div>

      {/* Center: Nav + Role */}
      <div className="flex items-center gap-3">
        {/* Role Toggle */}
        <div className="flex items-center bg-cortex-bg/60 rounded-lg p-0.5">
          {(['Operator', 'Maintenance'] as const).map((r) => (
            <button
              key={r}
              onClick={() => setUserRole(r)}
              className={`px-3 py-1 text-xs font-medium rounded-md transition-all duration-200 ${
                role === r ? 'bg-cortex-cyan/20 text-cortex-cyan' : 'text-cortex-muted hover:text-white'
              }`}
            >
              {r}
            </button>
          ))}
        </div>

        <div className="h-6 w-px bg-cortex-border" />

        {/* Nav buttons */}
        <button
          onClick={() => setCurrentPage('dashboard')}
          className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${
            currentPage === 'dashboard' ? 'bg-cortex-cyan/10 text-cortex-cyan' : 'text-cortex-muted hover:text-white hover:bg-white/5'
          }`}
        >
          Dashboard
        </button>
        <button
          onClick={() => setCurrentPage('builder')}
          className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${
            currentPage === 'builder' ? 'bg-cortex-cyan/10 text-cortex-cyan' : 'text-cortex-muted hover:text-white hover:bg-white/5'
          }`}
        >
          Builder
        </button>

        {emergencyActive && (
          <motion.button
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            onClick={resolveEmergency}
            className="px-3 py-1.5 text-xs font-medium rounded-lg bg-cortex-green/20 text-cortex-green hover:bg-cortex-green/30 transition-all"
          >
            ✓ Resolve Incident
          </motion.button>
        )}
      </div>

      {/* Right: User + Time + Settings */}
      <div className="flex items-center gap-3">
        <span className="text-xs text-cortex-muted font-mono">
          {time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
        </span>

        <div className="h-6 w-px bg-cortex-border" />

        <button
          onClick={() => setSettingsOpen(true)}
          className="w-8 h-8 rounded-lg hover:bg-white/5 flex items-center justify-center transition-all text-cortex-muted hover:text-white"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="3"/>
            <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>
          </svg>
        </button>

        <div className="flex items-center gap-2 pl-2 border-l border-cortex-border">
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-cortex-cyan to-cortex-blue flex items-center justify-center text-[10px] font-bold text-black">
            {user?.avatar}
          </div>
          <div className="hidden lg:block">
            <p className="text-xs font-medium text-white leading-tight">{user?.name}</p>
            <p className="text-[10px] text-cortex-muted leading-tight">{role}</p>
          </div>
        </div>
      </div>
    </motion.header>
  );
}
