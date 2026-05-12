import { useEffect, useRef, useCallback } from 'react';
import { useStore } from '../stores/useStore';
import type { Alarm, AlarmGroup } from '../types';

const jitter = (base: number, range: number) => base + (Math.random() - 0.5) * range;

const emergencyAlarms: Omit<Alarm, 'id' | 'timestamp'>[] = [
  { assetId: 'pump-1', assetName: 'Cooling Pump', message: 'Bearing temperature exceeding limit — 94°C', priority: 'critical', group: 'cooling-failure' },
  { assetId: 'pump-1', assetName: 'Cooling Pump', message: 'Flow rate dropped below minimum threshold', priority: 'critical', group: 'cooling-failure' },
  { assetId: 'pump-1', assetName: 'Cooling Pump', message: 'Vibration anomaly detected — 4.2 mm/s', priority: 'critical', group: 'cooling-failure' },
  { assetId: 'boiler-1', assetName: 'Boiler', message: 'Temperature rising uncontrollably — 218°C', priority: 'critical', group: 'cooling-failure' },
  { assetId: 'boiler-1', assetName: 'Boiler', message: 'Steam pressure at 95% of relief setpoint', priority: 'critical', group: 'cooling-failure' },
  { assetId: 'vessel-1', assetName: 'Pressure Vessel', message: 'Pressure increase rate abnormal — +0.8 bar/min', priority: 'watch', group: 'pressure-cascade' },
  { assetId: 'vessel-1', assetName: 'Pressure Vessel', message: 'Inlet valve V-201 position mismatch', priority: 'watch', group: 'pressure-cascade' },
  { assetId: 'conveyor-1', assetName: 'Conveyor Belt', message: 'Motor current draw elevated', priority: 'watch', group: 'electrical' },
  { assetId: 'conveyor-1', assetName: 'Conveyor Belt', message: 'Belt alignment sensor warning', priority: 'info', group: 'electrical' },
  { assetId: 'pump-1', assetName: 'Cooling Pump', message: 'Coolant level low in reservoir', priority: 'info', group: 'cooling-failure' },
];

const emergencyGroups: AlarmGroup[] = [
  {
    id: 'g1',
    title: 'Cooling System Failure Imminent',
    confidence: 92,
    rootCause: 'Cooling Pump P-101 bearing failure leading to cascade overheating in Boiler B-201',
    alarms: [],
  },
  {
    id: 'g2',
    title: 'Pressure Cascade Risk',
    confidence: 78,
    rootCause: 'Downstream pressure buildup from cooling loop disruption affecting Vessel V-301',
    alarms: [],
  },
  {
    id: 'g3',
    title: 'Electrical Anomaly — Minor',
    confidence: 45,
    rootCause: 'Conveyor motor stress likely secondary to upstream process disruption',
    alarms: [],
  },
];

const normalAlarms: Omit<Alarm, 'id' | 'timestamp'>[] = [
  { assetId: 'conveyor-1', assetName: 'Conveyor Belt', message: 'Scheduled maintenance in 48 hours', priority: 'info' },
  { assetId: 'boiler-1', assetName: 'Boiler', message: 'Efficiency optimized — running at 97.2%', priority: 'info' },
];

export function useSimulatedData() {
  const { assets, updateAsset, setAlarms, setAlarmGroups, emergencyActive, setEmergencyActive, setMode, setGuidedActions } = useStore();
  const tickRef = useRef(0);
  const emergencyTriggeredRef = useRef(false);

  const simulateNormal = useCallback(() => {
    assets.forEach((asset) => {
      updateAsset(asset.id, {
        temperature: Math.round(jitter(
          asset.type === 'boiler' ? 185 : asset.type === 'vessel' ? 95 : asset.type === 'pump' ? 38 : 42,
          asset.type === 'boiler' ? 6 : 3
        ) * 10) / 10,
        pressure: Math.round(jitter(
          asset.type === 'vessel' ? 12.4 : asset.type === 'boiler' ? 8.5 : asset.type === 'pump' ? 2.8 : 1.2,
          0.4
        ) * 100) / 100,
        rpm: asset.type === 'pump' ? Math.round(jitter(2900, 40)) : asset.type === 'conveyor' ? Math.round(jitter(1450, 20)) : 0,
        vibration: Math.round(jitter(
          asset.type === 'pump' ? 0.5 : asset.type === 'conveyor' ? 0.3 : 0.15,
          0.15
        ) * 100) / 100,
        status: 'normal',
        isCritical: false,
      });
    });
  }, [assets, updateAsset]);

  const simulateEmergency = useCallback(() => {
    updateAsset('pump-1', {
      temperature: Math.round(jitter(94, 8) * 10) / 10,
      pressure: Math.round(jitter(1.1, 0.5) * 100) / 100,
      rpm: Math.round(jitter(1800, 400)),
      vibration: Math.round(jitter(4.2, 1.2) * 100) / 100,
      status: 'critical',
      isCritical: true,
    });
    updateAsset('boiler-1', {
      temperature: Math.round(jitter(218, 12) * 10) / 10,
      pressure: Math.round(jitter(11.2, 1.5) * 100) / 100,
      vibration: Math.round(jitter(1.8, 0.6) * 100) / 100,
      status: 'critical',
      isCritical: true,
    });
    updateAsset('vessel-1', {
      temperature: Math.round(jitter(112, 6) * 10) / 10,
      pressure: Math.round(jitter(15.8, 2) * 100) / 100,
      vibration: Math.round(jitter(0.8, 0.3) * 100) / 100,
      status: 'warning',
      isCritical: false,
    });
    updateAsset('conveyor-1', {
      temperature: Math.round(jitter(52, 4) * 10) / 10,
      vibration: Math.round(jitter(1.2, 0.4) * 100) / 100,
      status: 'warning',
      isCritical: false,
    });
  }, [updateAsset]);

  useEffect(() => {
    const interval = setInterval(() => {
      tickRef.current++;

      if (emergencyActive) {
        simulateEmergency();
      } else {
        simulateNormal();
      }

      // Normal mode: occasional info alarms
      if (!emergencyActive && tickRef.current % 15 === 0) {
        const normalA = normalAlarms[Math.floor(Math.random() * normalAlarms.length)];
        setAlarms([{
          ...normalA,
          id: `alarm-${Date.now()}`,
          timestamp: Date.now(),
        }]);
        setAlarmGroups([]);
      }
    }, 2500);

    return () => clearInterval(interval);
  }, [emergencyActive, simulateNormal, simulateEmergency, setAlarms, setAlarmGroups]);

  const triggerEmergency = useCallback(() => {
    if (emergencyTriggeredRef.current) return;
    emergencyTriggeredRef.current = true;

    setEmergencyActive(true);
    setMode('emergency');

    // Reset guided actions
    setGuidedActions([
      { id: 'ga1', text: 'Isolate Cooling Pump P-101 from main loop', done: false },
      { id: 'ga2', text: 'Activate backup cooling system', done: false },
      { id: 'ga3', text: 'Reduce Boiler temperature setpoint to 150°C', done: false },
      { id: 'ga4', text: 'Open emergency pressure relief valve V-302', done: false },
      { id: 'ga5', text: 'Notify shift supervisor and log incident', done: false },
    ]);

    // Generate alarm storm
    const now = Date.now();
    const newAlarms: Alarm[] = emergencyAlarms.map((a, i) => ({
      ...a,
      id: `emergency-alarm-${now}-${i}`,
      timestamp: now - (emergencyAlarms.length - i) * 800,
    }));
    setAlarms(newAlarms);

    // Group alarms
    const groups: AlarmGroup[] = emergencyGroups.map((g) => ({
      ...g,
      alarms: newAlarms.filter((a) => a.group === g.id),
    }));
    setAlarmGroups(groups);

    setTimeout(() => { emergencyTriggeredRef.current = false; }, 2000);
  }, [setEmergencyActive, setMode, setAlarms, setAlarmGroups, setGuidedActions]);

  const resolveEmergency = useCallback(() => {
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
  }, [setEmergencyActive, setMode, setAlarms, setAlarmGroups]);

  return { triggerEmergency, resolveEmergency };
}
