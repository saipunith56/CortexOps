import React from 'react';
import { motion } from 'framer-motion';
import { useStore } from '../stores/useStore';

function arcPath(cx: number, cy: number, r: number, s: number, e: number) {
  const toRad = (d: number) => ((d - 90) * Math.PI) / 180;
  const pt = (a: number) => ({ x: cx + r * Math.cos(toRad(a)), y: cy + r * Math.sin(toRad(a)) });
  const st = pt(e), en = pt(s), la = e - s <= 180 ? '0' : '1';
  return `M ${st.x} ${st.y} A ${r} ${r} 0 ${la} 0 ${en.x} ${en.y}`;
}

// SVG Icons matching Sidebar
const assetIcons: Record<string, React.ReactNode> = {
  conveyor: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="8" width="20" height="8" rx="1"/>
      <circle cx="6" cy="16" r="2"/><circle cx="18" cy="16" r="2"/>
      <path d="M6 12h12"/>
    </svg>
  ),
  pump: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="6"/>
      <path d="M12 6v-2M18 12h2M12 18v2M6 12h-2"/>
      <path d="M12 9l3 3-3 3"/>
    </svg>
  ),
  boiler: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="4" width="16" height="16" rx="2"/>
      <path d="M8 8h8M8 12h8M8 16h4"/>
    </svg>
  ),
  vessel: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 2h8v4a4 4 0 01-8 0V2z"/>
      <rect x="6" y="6" width="12" height="14" rx="2"/>
      <path d="M9 12h6M9 16h6"/>
    </svg>
  ),
};

export default function PlantOverview() {
  const { assets, emergencyActive, selectedAssetId, setSelectedAssetId } = useStore();
  const getAsset = (id: string) => assets.find((a) => a.id === id);
  const sc = (s: string) => s === 'critical' ? '#ff1744' : s === 'warning' ? '#ffab00' : '#00e676';

  const nodes = [
    { id: 'conveyor-1', cx: 340, cy: 520, label: 'Conveyor Belt', type: 'conveyor' },
    { id: 'pump-1',     cx: 1000, cy: 520, label: 'Cooling Pump', type: 'pump' },
    { id: 'boiler-1',   cx: 1000, cy: 220, label: 'Boiler',       type: 'boiler' },
    { id: 'vessel-1',   cx: 1660, cy: 520, label: 'Pressure Vessel', type: 'vessel' },
  ];

  const R = 130, RR = 210;

  return (
    <motion.div layout className="relative bg-cortex-card/50 rounded-2xl border border-cortex-border overflow-hidden" style={{ minHeight: 520 }}>
      <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(rgba(0,229,255,0.03) 1px, transparent 1px),radial-gradient(rgba(41,121,255,0.03) 1px, transparent 1px)', backgroundSize: '48px 48px, 72px 72px', backgroundPosition: '0 0, 24px 24px' }} />
      <div className="relative p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <h3 className="text-base font-semibold text-cortex-muted uppercase tracking-widest">Plant Overview</h3>
            <div className="flex items-center gap-2">
              <div className={`w-2.5 h-2.5 rounded-full ${emergencyActive ? 'bg-cortex-red animate-pulse' : 'bg-cortex-green animate-pulse'}`} />
              <span className="text-xs font-mono text-cortex-muted">LIVE</span>
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-5">
            <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-cortex-green shadow-[0_0_10px_rgba(0,230,118,0.6)]" /><span className="text-xs text-cortex-muted">Normal</span></div>
            <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-cortex-amber shadow-[0_0_10px_rgba(255,171,0,0.6)]" /><span className="text-xs text-cortex-muted">Watch</span></div>
            <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-cortex-red shadow-[0_0_10px_rgba(255,23,68,0.6)]" /><span className="text-xs text-cortex-muted">Critical</span></div>
          </div>
        </div>
        <svg viewBox="0 0 2000 820" className="w-full h-auto" style={{ minHeight: 400 }}>
          <defs>
            <linearGradient id="ph" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#1e2d3d"/><stop offset="50%" stopColor="#2a3f55"/><stop offset="100%" stopColor="#1e2d3d"/></linearGradient>
            <linearGradient id="pv" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#1e2d3d"/><stop offset="50%" stopColor="#2a3f55"/><stop offset="100%" stopColor="#1e2d3d"/></linearGradient>
            <filter id="g" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
            <filter id="gs" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="14" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
          </defs>
          {[[400,520,880,520],[1120,520,1600,520],[1000,340,1000,220]].map((p,i) => (
            <g key={`pp-${i}`}>
              <line x1={p[0]} y1={p[1]} x2={p[2]} y2={p[3]} stroke={p[0]===p[2]?'url(#pv)':'url(#ph)'} strokeWidth="16" strokeLinecap="round"/>
              <line x1={p[0]} y1={p[1]} x2={p[2]} y2={p[3]} stroke={emergencyActive?'rgba(255,23,68,0.4)':'rgba(0,229,255,0.25)'} strokeWidth="3" strokeLinecap="round"/>
              <motion.circle r="7" fill={emergencyActive?'#ff1744':'#00e5ff'} opacity="0.8" filter="url(#g)" animate={p[0]===p[2]?{cx:[p[0],p[2],p[0]],cy:[p[1],p[3],p[1]]}:{cx:[p[0],p[2],p[0]],cy:[p[1],p[3],p[1]]}} transition={{duration:emergencyActive?0.8:2.5,repeat:Infinity,ease:'linear',delay:i*0.45}}/>
            </g>
          ))}
          {emergencyActive && (<g filter="url(#g)">
            <motion.line x1="340" y1="520" x2="1000" y2="520" stroke="#ff1744" strokeWidth="5" strokeDasharray="18 14" animate={{opacity:[0.2,1,0.2]}} transition={{duration:1.1,repeat:Infinity}}/>
            <motion.line x1="1000" y1="340" x2="1000" y2="220" stroke="#ff1744" strokeWidth="5" strokeDasharray="18 14" animate={{opacity:[0.2,1,0.2]}} transition={{duration:1.1,repeat:Infinity,delay:0.3}}/>
            <motion.line x1="1000" y1="520" x2="1660" y2="520" stroke="#ff6d00" strokeWidth="4" strokeDasharray="14 10" animate={{opacity:[0.15,0.7,0.15]}} transition={{duration:1.4,repeat:Infinity,delay:0.6}}/>
          </g>)}
          {nodes.map((n) => {
            const a = getAsset(n.id); if (!a) return null;
            const col = sc(a.status), sel = selectedAssetId === n.id;
            const cr = emergencyActive && a.isCritical;
            const fd = emergencyActive && !a.isCritical && a.status !== 'warning';
            const icon = assetIcons[n.type];
            return (
              <g key={n.id} onClick={() => setSelectedAssetId(sel ? null : n.id)} style={{ cursor: 'pointer' }} opacity={fd ? 0.3 : 1}>
                <g><animateTransform attributeName="transform" type="rotate" from={`0 ${n.cx} ${n.cy}`} to={`360 ${n.cx} ${n.cy}`} dur={cr?'3s':'8s'} repeatCount="indefinite"/>
                  <circle cx={n.cx} cy={n.cy} r={RR} fill="none" stroke={col} strokeWidth="1" opacity="0.25" strokeDasharray="6 20"/>
                  <path d={arcPath(n.cx,n.cy,RR-4,320,12)} fill="none" stroke={col} strokeWidth="4" opacity="0.55" strokeLinecap="round"/>
                  <path d={arcPath(n.cx,n.cy,RR-6,115,155)} fill="none" stroke={col} strokeWidth="2.5" opacity="0.35" strokeLinecap="round"/>
                  <path d={arcPath(n.cx,n.cy,RR-6,225,265)} fill="none" stroke={col} strokeWidth="2" opacity="0.25" strokeLinecap="round"/>
                </g>
                <circle cx={n.cx} cy={n.cy} r={R+40} fill="none" stroke={col} strokeWidth="3" opacity="0.22">
                  <animate attributeName="r" from={R+30} to={R+60} dur={cr?'1.3s':'3s'} repeatCount="indefinite"/><animate attributeName="opacity" from="0.4" to="0" dur={cr?'1.3s':'3s'} repeatCount="indefinite"/>
                </circle>
                <circle cx={n.cx} cy={n.cy} r={R+40} fill="none" stroke={col} strokeWidth="2" opacity="0.1">
                  <animate attributeName="r" from={R+30} to={R+60} dur={cr?'1.3s':'3s'} repeatCount="indefinite" begin={cr?'0.65s':'1.5s'}/><animate attributeName="opacity" from="0.3" to="0" dur={cr?'1.3s':'3s'} repeatCount="indefinite" begin={cr?'0.65s':'1.5s'}/>
                </circle>
                <circle cx={n.cx} cy={n.cy} r={R} fill={col+'0c'} stroke={col} strokeWidth={cr?6:sel?5:3} filter={cr?'url(#gs)':sel?'url(#g)':undefined}/>
                <circle cx={n.cx} cy={n.cy} r={R-30} fill="none" stroke={col} strokeWidth="0.8" opacity="0.25" strokeDasharray="4 6"/>
                <g opacity="0.35"><animateTransform attributeName="transform" type="rotate" from={`0 ${n.cx} ${n.cy}`} to={`-360 ${n.cx} ${n.cy}`} dur={cr?'5s':'12s'} repeatCount="indefinite"/>
                  <line x1={n.cx-58} y1={n.cy} x2={n.cx+58} y2={n.cy} stroke={col} strokeWidth="0.8" strokeDasharray="6 7"/>
                  <line x1={n.cx} y1={n.cy-58} x2={n.cx} y2={n.cy+58} stroke={col} strokeWidth="0.8" strokeDasharray="6 7"/>
                </g>
                <circle cx={n.cx+94} cy={n.cy-94} r="10" fill={col} filter="url(#g)"/>
                <circle cx={n.cx+94} cy={n.cy-94} r="10" fill="none" stroke={col} strokeWidth="1.5">
                  <animate attributeName="r" from="10" to="18" dur="2s" repeatCount="indefinite"/><animate attributeName="opacity" from="0.7" to="0" dur="2s" repeatCount="indefinite"/>
                </circle>
                
                {/* SVG Icon matching Sidebar */}
                <g transform={`translate(${n.cx - 35}, ${n.cy - 50})`} style={{ color: col }}>
                  <svg width="70" height="70" filter="url(#g)">{icon}</svg>
                </g>
                
                {/* Larger Temperature */}
                <text x={n.cx} y={n.cy+48} textAnchor="middle" fill={fd?'#4a5568':'#e0e6ed'} fontSize="22" fontWeight="700" style={{ textShadow: '0 1px 3px rgba(0,0,0,0.5)' }}>{a.temperature}°C</text>
                {/* Larger Label */}
                <text x={n.cx} y={n.cy+R+32} textAnchor="middle" fill={fd?'#4a5568':'#fff'} fontSize="18" fontWeight="700" style={{ textShadow: '0 1px 4px rgba(0,0,0,0.6)' }}>{n.label}</text>
                {/* Larger Values */}
                <text x={n.cx} y={n.cy+R+60} textAnchor="middle" fill={fd?'#4a5568':'#aab4c4'} fontSize="15" fontWeight="500">{a.pressure} bar  •  {a.rpm>0?`${a.rpm} rpm`:`${a.vibration} mm/s`}</text>
                
                {sel && <circle cx={n.cx} cy={n.cy} r={R+15} fill="none" stroke="#00e5ff" strokeWidth="3" opacity="0.8" strokeDasharray="6 5"><animateTransform attributeName="transform" type="rotate" from={`0 ${n.cx} ${n.cy}`} to={`360 ${n.cx} ${n.cy}`} dur="10s" repeatCount="indefinite"/></circle>}
              </g>
            );
          })}
          <text x="640" y="508" textAnchor="middle" fill="#5a6a7d" fontSize="16" fontWeight="600">Coolant Flow</text>
          <text x="1360" y="508" textAnchor="middle" fill="#5a6a7d" fontSize="16" fontWeight="600">Output Line</text>
          <text x="1020" y="190" textAnchor="middle" fill="#5a6a7d" fontSize="16" fontWeight="600">Steam</text>
        </svg>
      </div>
    </motion.div>
  );
}
