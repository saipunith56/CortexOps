import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '../stores/useStore';
import type { BuilderItem } from '../types';

interface PaletteItem {
  type: BuilderItem['type'];
  label: string;
  icon: string;
  color: string;
  defaultW: number;
  defaultH: number;
}

const palette: PaletteItem[] = [
  { type: 'kpi', label: 'KPI Tile', icon: '📊', color: '#00e5ff', defaultW: 180, defaultH: 120 },
  { type: 'chart', label: 'Trend Chart', icon: '📈', color: '#2979ff', defaultW: 280, defaultH: 180 },
  { type: 'pump', label: 'Pump Control', icon: '⟳', color: '#00e676', defaultW: 200, defaultH: 160 },
  { type: 'valve', label: 'Valve Control', icon: '⊗', color: '#ff6d00', defaultW: 160, defaultH: 140 },
  { type: 'monitor', label: 'Monitor Card', icon: '🖥', color: '#ffab00', defaultW: 220, defaultH: 140 },
  { type: 'alarm', label: 'Alarm List', icon: '⚠', color: '#ff1744', defaultW: 260, defaultH: 180 },
];

function BuilderCard({ item, onDelete }: { item: BuilderItem; onDelete: (id: string) => void }) {
  const pal = palette.find(p => p.type === item.type);

  const handlePointerDown = (e: React.PointerEvent) => {
    const el = e.currentTarget as HTMLElement;
    el.setPointerCapture(e.pointerId);

    const startX = e.clientX;
    const startY = e.clientY;
    const origX = item.x;
    const origY = item.y;

    const handleMove = (ev: PointerEvent) => {
      const dx = ev.clientX - startX;
      const dy = ev.clientY - startY;
      useStore.getState().updateBuilderItem(item.id, {
        x: Math.max(0, origX + dx),
        y: Math.max(0, origY + dy),
      });
    };

    const handleUp = () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleUp);
    };

    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerup', handleUp);
  };

  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.8, opacity: 0 }}
      style={{
        position: 'absolute',
        left: item.x,
        top: item.y,
        width: item.width,
        height: item.height,
        zIndex: 10,
      }}
      className="select-none"
    >
      <div
        onPointerDown={handlePointerDown}
        className="w-full h-full rounded-xl border border-cortex-border hover:border-cortex-cyan/30 cursor-grab active:cursor-grabbing transition-shadow hover:shadow-lg"
        style={{
          background: `linear-gradient(135deg, ${pal?.color}08, ${pal?.color}15)`,
          backdropFilter: 'blur(8px)',
        }}
      >
        <div className="flex items-center justify-between p-2 border-b border-cortex-border/50">
          <div className="flex items-center gap-1.5">
            <span className="text-xs">{pal?.icon}</span>
            <span className="text-[10px] font-medium text-white">{item.label}</span>
          </div>
          <button
            onClick={(e) => { e.stopPropagation(); onDelete(item.id); }}
            onPointerDown={(e) => e.stopPropagation()}
            className="w-5 h-5 rounded flex items-center justify-center hover:bg-cortex-red/20 text-cortex-muted hover:text-cortex-red transition-colors"
          >
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>
        <div className="p-3">
          {item.type === 'kpi' && (
            <div>
              <div className="text-[9px] text-cortex-muted uppercase">Temperature</div>
              <div className="text-xl font-bold text-white mt-1">185.2°C</div>
              <div className="h-1 bg-cortex-bg rounded-full mt-2"><div className="h-full w-3/4 bg-cortex-orange rounded-full" /></div>
            </div>
          )}
          {item.type === 'chart' && (
            <div>
              <div className="text-[9px] text-cortex-muted uppercase mb-2">Trend — Last 24h</div>
              <svg viewBox="0 0 200 80" className="w-full">
                <polyline points="0,60 20,55 40,50 60,45 80,48 100,42 120,38 140,35 160,30 180,28 200,25" fill="none" stroke={pal?.color} strokeWidth="2" />
                <polyline points="0,60 20,55 40,50 60,45 80,48 100,42 120,38 140,35 160,30 180,28 200,25 200,80 0,80" fill={`${pal?.color}15`} stroke="none" />
              </svg>
            </div>
          )}
          {item.type === 'pump' && (
            <div>
              <div className="text-[9px] text-cortex-muted uppercase">Pump P-101</div>
              <div className="flex items-center justify-between mt-2">
                <span className="text-lg font-bold text-cortex-green">ON</span>
                <div className="w-10 h-5 bg-cortex-green/30 rounded-full flex items-center px-0.5"><div className="w-4 h-4 bg-cortex-green rounded-full ml-auto" /></div>
              </div>
              <div className="text-[10px] text-cortex-muted mt-2">2900 RPM</div>
            </div>
          )}
          {item.type === 'valve' && (
            <div>
              <div className="text-[9px] text-cortex-muted uppercase">Valve V-201</div>
              <div className="text-lg font-bold text-cortex-orange mt-1">72%</div>
              <div className="h-1.5 bg-cortex-bg rounded-full mt-2"><div className="h-full bg-cortex-orange rounded-full" style={{ width: '72%' }} /></div>
            </div>
          )}
          {item.type === 'monitor' && (
            <div>
              <div className="text-[9px] text-cortex-muted uppercase">System Monitor</div>
              <div className="grid grid-cols-2 gap-2 mt-2">
                <div className="text-[10px] text-cortex-green">● Normal: 3</div>
                <div className="text-[10px] text-cortex-amber">● Warning: 1</div>
                <div className="text-[10px] text-cortex-red">● Critical: 0</div>
                <div className="text-[10px] text-cortex-muted">● Offline: 0</div>
              </div>
            </div>
          )}
          {item.type === 'alarm' && (
            <div>
              <div className="text-[9px] text-cortex-muted uppercase mb-2">Recent Alarms</div>
              <div className="space-y-1">
                <div className="flex items-center gap-1.5"><div className="w-1.5 h-1.5 rounded-full bg-cortex-amber" /><span className="text-[10px] text-cortex-text">Pump vibration elevated</span></div>
                <div className="flex items-center gap-1.5"><div className="w-1.5 h-1.5 rounded-full bg-cortex-blue" /><span className="text-[10px] text-cortex-text">Maintenance scheduled</span></div>
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function Builder() {
  const { builderItems, addBuilderItem, removeBuilderItem, setCurrentPage, setCustomLayoutApplied, setBuilderItems } = useStore();
  const [activeItem, setActiveItem] = useState<PaletteItem | null>(null);
  const [dragPos, setDragPos] = useState({ x: 0, y: 0 });

  const handlePaletteDragStart = (e: React.DragEvent, item: PaletteItem) => {
    setActiveItem(item);
    e.dataTransfer.setData('text/plain', item.type);
    e.dataTransfer.effectAllowed = 'copy';
  };

  const handleCanvasDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (!activeItem) return;
    const canvas = e.currentTarget as HTMLElement;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left - activeItem.defaultW / 2;
    const y = e.clientY - rect.top - activeItem.defaultH / 2;
    addBuilderItem({
      id: `builder-${Date.now()}`,
      type: activeItem.type,
      label: activeItem.label,
      x: Math.max(0, x),
      y: Math.max(0, y),
      width: activeItem.defaultW,
      height: activeItem.defaultH,
    });
    setActiveItem(null);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'copy';
    const canvas = e.currentTarget as HTMLElement;
    const rect = canvas.getBoundingClientRect();
    setDragPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const applyLayout = () => {
    setCustomLayoutApplied(true);
    setCurrentPage('dashboard');
  };

  return (
    <div className="flex-1 flex overflow-hidden">
      <motion.div
        initial={{ x: -280 }}
        animate={{ x: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="w-56 bg-cortex-surface/60 border-r border-cortex-border flex flex-col flex-shrink-0"
      >
        <div className="p-3 border-b border-cortex-border">
          <h2 className="text-[10px] font-semibold text-cortex-muted uppercase tracking-widest">Components</h2>
        </div>
        <div className="flex-1 overflow-y-auto p-2 space-y-1.5">
          {palette.map((item) => (
            <div
              key={item.type}
              draggable
              onDragStart={(e) => handlePaletteDragStart(e, item)}
              onDragEnd={() => setActiveItem(null)}
              className="flex items-center gap-2.5 p-3 rounded-xl bg-cortex-card/50 border border-cortex-border hover:border-cortex-cyan/30 cursor-grab active:cursor-grabbing transition-all hover:bg-cortex-card group"
            >
              <span className="text-lg">{item.icon}</span>
              <div>
                <span className="text-xs font-medium text-white group-hover:text-cortex-cyan transition-colors">{item.label}</span>
                <div className="text-[9px] text-cortex-muted">{item.defaultW}x{item.defaultH}</div>
              </div>
            </div>
          ))}
        </div>
        <div className="p-3 border-t border-cortex-border space-y-2">
          <button
            onClick={applyLayout}
            disabled={builderItems.length === 0}
            className="w-full py-2.5 rounded-xl bg-gradient-to-r from-cortex-cyan to-cortex-blue text-black text-xs font-bold hover:opacity-90 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
          >
            Generate &amp; Apply to HMI
          </button>
          <button
            onClick={() => setBuilderItems([])}
            className="w-full py-2 rounded-xl bg-cortex-bg/60 border border-cortex-border text-cortex-muted text-xs hover:text-white hover:border-cortex-muted transition-all"
          >
            Clear Canvas
          </button>
        </div>
      </motion.div>

      <div className="flex-1 flex flex-col min-w-0">
        <div className="flex items-center justify-between p-3 border-b border-cortex-border bg-cortex-surface/30">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-white">Custom HMI Layout</span>
            <span className="text-[10px] text-cortex-muted">({builderItems.length} components)</span>
          </div>
          <span className="text-[10px] text-cortex-muted">Drag from palette, move freely on canvas</span>
        </div>
        <div
          onDrop={handleCanvasDrop}
          onDragOver={handleDragOver}
          className="flex-1 relative overflow-auto"
          style={{
            backgroundImage: 'radial-gradient(rgba(0,229,255,0.03) 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        >
          {builderItems.length === 0 && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="text-4xl mb-3 opacity-30">📐</div>
                <p className="text-sm text-cortex-muted">Drag components here to build your custom HMI</p>
                <p className="text-[10px] text-cortex-muted/50 mt-1">Components can be freely moved and arranged</p>
              </div>
            </div>
          )}
          {activeItem && (
            <div
              className="absolute pointer-events-none border-2 border-dashed border-cortex-cyan/40 rounded-xl"
              style={{
                left: dragPos.x - activeItem.defaultW / 2,
                top: dragPos.y - activeItem.defaultH / 2,
                width: activeItem.defaultW,
                height: activeItem.defaultH,
              }}
            />
          )}
          <AnimatePresence>
            {builderItems.map((item) => (
              <BuilderCard key={item.id} item={item} onDelete={removeBuilderItem} />
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
