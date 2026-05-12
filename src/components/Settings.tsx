import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '../stores/useStore';

export default function Settings() {
  const { user, settingsOpen, setSettingsOpen, logout, notificationsEnabled, toggleNotifications, darkMode, toggleDarkMode, setUserRole } = useStore();

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.remove('light-theme');
    } else {
      document.documentElement.classList.add('light-theme');
    }
  }, [darkMode]);

  if (!settingsOpen) return null;
  return (
    <AnimatePresence>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm" onClick={() => setSettingsOpen(false)}>
        <motion.div initial={{ scale: 0.9, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.9, opacity: 0, y: 20 }} transition={{ duration: 0.3 }} onClick={(e) => e.stopPropagation()} className="w-full max-w-md bg-cortex-surface border border-cortex-border rounded-2xl overflow-hidden">
          <div className="flex items-center justify-between p-4 border-b border-cortex-border">
            <h2 className="text-sm font-semibold text-white">Account Settings</h2>
            <button onClick={() => setSettingsOpen(false)} className="w-8 h-8 rounded-lg hover:bg-white/5 flex items-center justify-center text-cortex-muted hover:text-white transition-colors">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
          </div>
          <div className="p-4 space-y-5">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-cortex-cyan to-cortex-blue flex items-center justify-center text-lg font-bold text-black">{user?.avatar}</div>
              <div><p className="text-sm font-semibold text-white">{user?.name}</p><p className="text-xs text-cortex-muted">{user?.email}</p><p className="text-[10px] text-cortex-cyan mt-0.5">{user?.role}</p></div>
            </div>
            <div>
              <label className="block text-[10px] font-semibold text-cortex-muted uppercase tracking-widest mb-2">Role Preference</label>
              <div className="flex flex-wrap gap-2">{(['Operator','Maintenance','Engineer','Supervisor'] as const).map((r) => (<button key={r} onClick={() => setUserRole(r)} className={`px-3 py-1.5 text-xs rounded-lg border transition-all duration-200 ${user?.role === r ? 'bg-cortex-cyan/15 border-cortex-cyan/40 text-cortex-cyan shadow-[0_0_8px_rgba(0,229,255,0.15)]' : 'bg-cortex-bg/40 border-cortex-border text-cortex-muted hover:text-white hover:border-cortex-muted'}`}>{r}</button>))}</div>
            </div>
            <div className="flex items-center justify-between py-2">
              <div><p className="text-xs font-medium text-white">Notifications</p><p className="text-[10px] text-cortex-muted">{notificationsEnabled ? 'Alarm notifications enabled' : 'Notifications are muted'}</p></div>
              <button onClick={toggleNotifications} className={`w-10 h-5 rounded-full transition-colors duration-300 flex items-center px-0.5 ${notificationsEnabled ? 'bg-cortex-cyan' : 'bg-cortex-border'}`}><motion.div animate={{ x: notificationsEnabled ? 20 : 0 }} transition={{ type: 'spring', stiffness: 500, damping: 30 }} className="w-4 h-4 rounded-full bg-white shadow-sm" /></button>
            </div>
            <div className="flex items-center justify-between py-2">
              <div><p className="text-xs font-medium text-white">Dark Mode</p><p className="text-[10px] text-cortex-muted">{darkMode ? 'Industrial dark theme active' : 'Light theme active'}</p></div>
              <button onClick={toggleDarkMode} className={`w-10 h-5 rounded-full transition-colors duration-300 flex items-center px-0.5 ${darkMode ? 'bg-cortex-cyan' : 'bg-cortex-border'}`}><motion.div animate={{ x: darkMode ? 20 : 0 }} transition={{ type: 'spring', stiffness: 500, damping: 30 }} className="w-4 h-4 rounded-full bg-white shadow-sm" /></button>
            </div>
            <div className="h-px bg-cortex-border" />
            <div className="text-center"><p className="text-[10px] text-cortex-muted">Smart Factory Alpha</p><p className="text-[10px] text-cortex-muted/50">Plant Operations Suite</p></div>
            <button onClick={() => { setSettingsOpen(false); logout(); }} className="w-full py-2.5 rounded-xl bg-cortex-red/10 border border-cortex-red/20 text-cortex-red text-xs font-medium hover:bg-cortex-red/20 transition-all">Sign Out</button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
