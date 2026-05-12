import { motion } from 'framer-motion';
import { useStore } from '../stores/useStore';

interface KPIDef {
  label: string;
  unit: string;
  getValue: () => number;
  getAsset: () => string;
  normalRange: [number, number];
  color: string;
  icon: string;
}

export default function KPICards() {
  const { assets, emergencyActive } = useStore();

  const kpis: KPIDef[] = [
    {
      label: 'Temperature',
      unit: '°C',
      getValue: () => assets.find(a => a.id === 'boiler-1')?.temperature ?? 0,
      getAsset: () => 'Boiler',
      normalRange: [170, 200],
      color: '#ff6d00',
      icon: '🌡',
    },
    {
      label: 'Pressure',
      unit: 'bar',
      getValue: () => assets.find(a => a.id === 'vessel-1')?.pressure ?? 0,
      getAsset: () => 'Vessel',
      normalRange: [10, 14],
      color: '#2979ff',
      icon: '⏲',
    },
    {
      label: 'RPM',
      unit: 'rpm',
      getValue: () => assets.find(a => a.id === 'pump-1')?.rpm ?? 0,
      getAsset: () => 'Pump',
      normalRange: [2800, 3000],
      color: '#00e5ff',
      icon: '⟳',
    },
    {
      label: 'Vibration',
      unit: 'mm/s',
      getValue: () => assets.find(a => a.id === 'pump-1')?.vibration ?? 0,
      getAsset: () => 'Pump',
      normalRange: [0, 1.5],
      color: '#00e676',
      icon: '〰',
    },
  ];

  const isOutOfRange = (value: number, range: [number, number]) => value < range[0] || value > range[1];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      {kpis.map((kpi, i) => {
        const value = kpi.getValue();
        const outOfRange = emergencyActive && isOutOfRange(value, kpi.normalRange);
        const pct = Math.min(100, Math.max(0, ((value - kpi.normalRange[0]) / (kpi.normalRange[1] - kpi.normalRange[0])) * 100));

        return (
          <motion.div
            key={kpi.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{
              opacity: 1,
              y: 0,
              scale: outOfRange ? [1, 1.02, 1] : 1,
            }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            className={`bg-cortex-card/60 rounded-xl border p-4 transition-all duration-500 ${
              outOfRange ? 'border-cortex-red/50 glow-red' : 'border-cortex-border'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] text-cortex-muted uppercase tracking-wider">{kpi.label}</span>
              <span className="text-sm">{kpi.icon}</span>
            </div>

            <div className="flex items-baseline gap-1.5 mb-2">
              <motion.span
                key={value}
                initial={{ opacity: 0.6 }}
                animate={{ opacity: 1 }}
                className={`text-2xl font-bold tabular-nums ${outOfRange ? 'text-cortex-red' : 'text-white'}`}
              >
                {typeof value === 'number' ? value.toFixed(1) : value}
              </motion.span>
              <span className="text-xs text-cortex-muted">{kpi.unit}</span>
            </div>

            {/* Mini bar */}
            <div className="h-1 bg-cortex-bg rounded-full overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{ backgroundColor: outOfRange ? '#ff1744' : kpi.color }}
                animate={{ width: `${Math.min(100, Math.max(5, pct))}%` }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
              />
            </div>

            <div className="flex items-center justify-between mt-1.5">
              <span className="text-[9px] text-cortex-muted">{kpi.getAsset()}</span>
              <span className={`text-[9px] ${outOfRange ? 'text-cortex-red' : 'text-cortex-green'}`}>
                {outOfRange ? 'ALERT' : 'NORMAL'}
              </span>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
