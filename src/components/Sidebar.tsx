import { type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { useStore } from '../stores/useStore';

const statusColors = {
  normal: 'bg-cortex-green',
  warning: 'bg-cortex-amber',
  critical: 'bg-cortex-red',
  offline: 'bg-cortex-muted',
};

const statusGlow = {
  normal: 'shadow-[0_0_8px_rgba(0,230,118,0.4)]',
  warning: 'shadow-[0_0_8px_rgba(255,171,0,0.4)]',
  critical: 'shadow-[0_0_8px_rgba(255,23,68,0.6)]',
  offline: '',
};

const typeIcons: Record<string, ReactNode> = {
  conveyor: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="8" width="20" height="8" rx="1"/>
      <circle cx="6" cy="16" r="2"/><circle cx="18" cy="16" r="2"/>
      <path d="M6 12h12"/>
    </svg>
  ),
  pump: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="6"/>
      <path d="M12 6v-2M18 12h2M12 18v2M6 12h-2"/>
      <path d="M12 9l3 3-3 3"/>
    </svg>
  ),
  boiler: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="4" width="16" height="16" rx="2"/>
      <path d="M8 8h8M8 12h8M8 16h4"/>
    </svg>
  ),
  vessel: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 2h8v4a4 4 0 01-8 0V2z"/>
      <rect x="6" y="6" width="12" height="14" rx="2"/>
      <path d="M9 12h6M9 16h6"/>
    </svg>
  ),
};

export default function Sidebar() {
  const { assets, selectedAssetId, setSelectedAssetId, emergencyActive } = useStore();

  return (
    <motion.aside
      initial={{ x: -280 }}
      animate={{ x: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="w-60 bg-cortex-surface/60 backdrop-blur-xl border-r border-cortex-border flex flex-col overflow-hidden"
    >
      <div className="p-3 border-b border-cortex-border">
        <h2 className="text-[10px] font-semibold text-cortex-muted uppercase tracking-widest">Assets</h2>
      </div>

      <div className="flex-1 overflow-y-auto p-2 space-y-1.5">
        {assets.map((asset, i) => {
          const isSelected = selectedAssetId === asset.id;
          const isCritical = emergencyActive && asset.isCritical;
          const isFaded = emergencyActive && !asset.isCritical && asset.status !== 'warning';

          return (
            <motion.button
              key={asset.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{
                opacity: isFaded ? 0.3 : 1,
                x: 0,
                scale: isCritical ? 1.02 : 1,
              }}
              transition={{ delay: i * 0.08, duration: 0.4 }}
              onClick={() => setSelectedAssetId(isSelected ? null : asset.id)}
              className={`w-full text-left p-3 rounded-xl transition-all duration-300 group ${
                isSelected
                  ? 'bg-cortex-cyan/10 border border-cortex-cyan/30'
                  : isCritical
                  ? 'bg-cortex-red/10 border border-cortex-red/30 animate-critical-pulse'
                  : 'bg-cortex-card/50 border border-transparent hover:bg-cortex-card hover:border-cortex-border'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <div className={`text-cortex-muted group-hover:text-cortex-cyan transition-colors ${isCritical ? 'text-cortex-red' : ''}`}>
                  {typeIcons[asset.type]}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className={`text-xs font-medium truncate ${isCritical ? 'text-cortex-red' : 'text-white'}`}>
                      {asset.name}
                    </span>
                    <div className={`w-2 h-2 rounded-full ${statusColors[asset.status]} ${statusGlow[asset.status]}`} />
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-[10px] text-cortex-muted">{asset.temperature}°C</span>
                    <span className="text-[10px] text-cortex-muted">•</span>
                    <span className="text-[10px] text-cortex-muted">{asset.pressure} bar</span>
                  </div>
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* System Status */}
      <div className="p-3 border-t border-cortex-border">
        <div className="flex items-center justify-between">
          <span className="text-[10px] text-cortex-muted uppercase tracking-wider">System</span>
          <span className={`text-[10px] font-medium ${emergencyActive ? 'text-cortex-red' : 'text-cortex-green'}`}>
            {emergencyActive ? 'EMERGENCY' : 'NOMINAL'}
          </span>
        </div>
      </div>
    </motion.aside>
  );
}
