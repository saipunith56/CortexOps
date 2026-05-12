import { motion } from 'framer-motion';
import { useStore } from '../stores/useStore';
import { useSimulatedData } from '../hooks/useSimulatedData';
import TopBar from './TopBar';
import Sidebar from './Sidebar';
import PlantOverview from './PlantOverview';
import KPICards from './KPICards';
import AlarmPanel from './AlarmPanel';
import Copilot from './Copilot';
import EmergencyOverlay from './EmergencyOverlay';
import Builder from './Builder';
import Settings from './Settings';

function SimulateButton() {
  const { triggerEmergency } = useSimulatedData();
  const { emergencyActive } = useStore();
  if (emergencyActive) return null;
  return (
    <motion.button initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }} onClick={triggerEmergency} className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 px-5 py-2.5 rounded-xl bg-cortex-red/10 border border-cortex-red/30 text-cortex-red text-xs font-bold hover:bg-cortex-red/20 transition-all backdrop-blur-xl flex items-center gap-2">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
      Simulate Major Incident
    </motion.button>
  );
}

const paletteMeta: Record<string, { icon: string; color: string }> = {
  kpi: { icon: '📊', color: '#00e5ff' },
  chart: { icon: '📈', color: '#2979ff' },
  pump: { icon: '⟳', color: '#00e676' },
  valve: { icon: '⊗', color: '#ff6d00' },
  monitor: { icon: '🖥', color: '#ffab00' },
  alarm: { icon: '⚠', color: '#ff1744' },
};

function CustomLayoutDisplay() {
  const { builderItems, setCustomLayoutApplied, setCurrentPage } = useStore();
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      {/* Banner */}
      <div className="bg-cortex-cyan/5 border border-cortex-cyan/20 rounded-xl p-3 mb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-sm">⚡</span>
            <span className="text-xs font-semibold text-cortex-cyan">Custom HMI Layout Active</span>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-cortex-cyan/10 text-cortex-cyan font-medium">{builderItems.length} components</span>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => setCurrentPage('builder')} className="text-[10px] px-2.5 py-1 rounded-lg bg-cortex-cyan/10 text-cortex-cyan hover:bg-cortex-cyan/20 transition-colors">Edit Layout</button>
            <button onClick={() => setCustomLayoutApplied(false)} className="text-[10px] px-2.5 py-1 rounded-lg text-cortex-muted hover:text-white hover:bg-white/5 transition-colors">Remove</button>
          </div>
        </div>
      </div>

      {/* Custom Layout Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
        {builderItems.map((item, i) => {
          const meta = paletteMeta[item.type] || paletteMeta.kpi;
          return (
            <motion.div
              key={item.id}
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: i * 0.08, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-xl border border-cortex-border overflow-hidden hover:border-cortex-cyan/30 transition-all duration-300 group"
              style={{ background: `linear-gradient(135deg, ${meta.color}06, ${meta.color}12)` }}
            >
              {/* Card header */}
              <div className="flex items-center justify-between px-3 py-2 border-b border-cortex-border/50" style={{ borderColor: `${meta.color}20` }}>
                <div className="flex items-center gap-1.5">
                  <span className="text-sm">{meta.icon}</span>
                  <span className="text-[10px] font-semibold text-white uppercase tracking-wider">{item.label}</span>
                </div>
                <div className="w-1.5 h-1.5 rounded-full bg-cortex-green animate-pulse" />
              </div>

              {/* Card body — each type renders differently */}
              <div className="p-3">
                {item.type === 'kpi' && (
                  <div>
                    <div className="text-[9px] text-cortex-muted uppercase tracking-wider">Temperature</div>
                    <div className="text-2xl font-bold text-white mt-1 tabular-nums">185.2<span className="text-xs text-cortex-muted ml-0.5">°C</span></div>
                    <div className="h-1 bg-cortex-bg rounded-full mt-2 overflow-hidden"><motion.div className="h-full bg-cortex-orange rounded-full" initial={{ width: 0 }} animate={{ width: '74%' }} transition={{ delay: i * 0.08 + 0.3, duration: 0.8 }} /></div>
                    <div className="flex justify-between mt-1"><span className="text-[9px] text-cortex-muted">Boiler</span><span className="text-[9px] text-cortex-green">NORMAL</span></div>
                  </div>
                )}
                {item.type === 'chart' && (
                  <div>
                    <div className="text-[9px] text-cortex-muted uppercase tracking-wider mb-2">Trend — Last 24h</div>
                    <svg viewBox="0 0 200 70" className="w-full">
                      <defs><linearGradient id={`cg-${item.id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={meta.color} stopOpacity="0.3"/><stop offset="100%" stopColor={meta.color} stopOpacity="0"/></linearGradient></defs>
                      <polyline points="0,50 25,45 50,42 75,38 100,40 125,35 150,28 175,22 200,18" fill="none" stroke={meta.color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      <polyline points="0,50 25,45 50,42 75,38 100,40 125,35 150,28 175,22 200,18 200,70 0,70" fill={`url(#cg-${item.id})`} />
                    </svg>
                  </div>
                )}
                {item.type === 'pump' && (
                  <div>
                    <div className="text-[9px] text-cortex-muted uppercase tracking-wider">Pump P-101</div>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-lg font-bold text-cortex-green">RUNNING</span>
                      <div className="w-10 h-5 bg-cortex-green/30 rounded-full flex items-center px-0.5"><div className="w-4 h-4 bg-cortex-green rounded-full ml-auto shadow-[0_0_6px_rgba(0,230,118,0.5)]" /></div>
                    </div>
                    <div className="flex items-center gap-3 mt-2">
                      <span className="text-[10px] text-cortex-muted">2900 RPM</span>
                      <span className="text-[10px] text-cortex-muted">38°C</span>
                      <span className="text-[10px] text-cortex-muted">0.5 mm/s</span>
                    </div>
                  </div>
                )}
                {item.type === 'valve' && (
                  <div>
                    <div className="text-[9px] text-cortex-muted uppercase tracking-wider">Valve V-201</div>
                    <div className="flex items-baseline gap-1 mt-1"><span className="text-2xl font-bold text-cortex-orange">72</span><span className="text-xs text-cortex-muted">%</span></div>
                    <div className="h-1.5 bg-cortex-bg rounded-full mt-2 overflow-hidden"><motion.div className="h-full bg-cortex-orange rounded-full" initial={{ width: 0 }} animate={{ width: '72%' }} transition={{ delay: i * 0.08 + 0.3, duration: 0.8 }} /></div>
                    <div className="text-[9px] text-cortex-muted mt-1">Modulating</div>
                  </div>
                )}
                {item.type === 'monitor' && (
                  <div>
                    <div className="text-[9px] text-cortex-muted uppercase tracking-wider mb-2">System Monitor</div>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="bg-cortex-bg/60 rounded-lg p-2 text-center"><div className="text-lg font-bold text-cortex-green">3</div><div className="text-[9px] text-cortex-muted">Normal</div></div>
                      <div className="bg-cortex-bg/60 rounded-lg p-2 text-center"><div className="text-lg font-bold text-cortex-amber">1</div><div className="text-[9px] text-cortex-muted">Warning</div></div>
                      <div className="bg-cortex-bg/60 rounded-lg p-2 text-center"><div className="text-lg font-bold text-cortex-red">0</div><div className="text-[9px] text-cortex-muted">Critical</div></div>
                      <div className="bg-cortex-bg/60 rounded-lg p-2 text-center"><div className="text-lg font-bold text-cortex-muted">0</div><div className="text-[9px] text-cortex-muted">Offline</div></div>
                    </div>
                  </div>
                )}
                {item.type === 'alarm' && (
                  <div>
                    <div className="text-[9px] text-cortex-muted uppercase tracking-wider mb-2">Recent Alarms</div>
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2 p-1.5 rounded bg-cortex-amber/5 border border-cortex-amber/10"><div className="w-1.5 h-1.5 rounded-full bg-cortex-amber flex-shrink-0" /><span className="text-[10px] text-cortex-text">Pump vibration elevated</span></div>
                      <div className="flex items-center gap-2 p-1.5 rounded bg-cortex-blue/5 border border-cortex-blue/10"><div className="w-1.5 h-1.5 rounded-full bg-cortex-blue flex-shrink-0" /><span className="text-[10px] text-cortex-text">Maintenance scheduled</span></div>
                      <div className="flex items-center gap-2 p-1.5 rounded bg-cortex-green/5 border border-cortex-green/10"><div className="w-1.5 h-1.5 rounded-full bg-cortex-green flex-shrink-0" /><span className="text-[10px] text-cortex-text">Boiler optimized</span></div>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}

export default function Dashboard() {
  const { currentPage, customLayoutApplied, builderItems } = useStore();
  return (
    <div className="h-screen flex flex-col bg-cortex-bg overflow-hidden">
      <TopBar />
      {currentPage === 'builder' ? (
        <Builder />
      ) : (
        <div className="flex-1 flex overflow-hidden">
          <Sidebar />
          <main className="flex-1 overflow-y-auto p-4 space-y-4">
            {customLayoutApplied && builderItems.length > 0 && <CustomLayoutDisplay />}
            <KPICards />
            <PlantOverview />
          </main>
          <aside className="w-80 border-l border-cortex-border flex flex-col gap-3 p-3 overflow-y-auto flex-shrink-0">
            <AlarmPanel />
          </aside>
        </div>
      )}
      <SimulateButton />
      <EmergencyOverlay />
      <Settings />
      <Copilot />
    </div>
  );
}