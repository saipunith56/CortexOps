import { create } from 'zustand';
import type { Asset, Alarm, AlarmGroup, ChatMessage, BuilderItem, User, AppMode, Page } from '../types';

interface AppState {
  // Auth
  isAuthenticated: boolean;
  user: User | null;
  login: (user: User) => void;
  logout: () => void;
  setUserRole: (role: User['role']) => void;

  // Navigation
  currentPage: Page;
  setCurrentPage: (page: Page) => void;

  // Mode
  mode: AppMode;
  setMode: (mode: AppMode) => void;

  // Assets
  assets: Asset[];
  setAssets: (assets: Asset[]) => void;
  updateAsset: (id: string, data: Partial<Asset>) => void;

  // Alarms
  alarms: Alarm[];
  setAlarms: (alarms: Alarm[]) => void;
  addAlarm: (alarm: Alarm) => void;
  acknowledgeAlarm: (id: string) => void;
  alarmGroups: AlarmGroup[];
  setAlarmGroups: (groups: AlarmGroup[]) => void;

  // Copilot
  chatMessages: ChatMessage[];
  addMessage: (msg: ChatMessage) => void;
  copilotOpen: boolean;
  setCopilotOpen: (open: boolean) => void;

  // Builder
  builderItems: BuilderItem[];
  setBuilderItems: (items: BuilderItem[]) => void;
  addBuilderItem: (item: BuilderItem) => void;
  removeBuilderItem: (id: string) => void;
  updateBuilderItem: (id: string, data: Partial<BuilderItem>) => void;
  customLayoutApplied: boolean;
  setCustomLayoutApplied: (v: boolean) => void;

  // Settings
  settingsOpen: boolean;
  setSettingsOpen: (open: boolean) => void;
  notificationsEnabled: boolean;
  toggleNotifications: () => void;
  darkMode: boolean;
  toggleDarkMode: () => void;

  // Emergency
  emergencyActive: boolean;
  setEmergencyActive: (v: boolean) => void;
  guidedActions: { id: string; text: string; done: boolean }[];
  setGuidedActions: (actions: { id: string; text: string; done: boolean }[]) => void;
  toggleGuidedAction: (id: string) => void;

  // Sidebar
  selectedAssetId: string | null;
  setSelectedAssetId: (id: string | null) => void;
  alarmsPanelOpen: boolean;
  setAlarmsPanelOpen: (v: boolean) => void;
}

const initialAssets: Asset[] = [
  { id: 'conveyor-1', name: 'Conveyor Belt', type: 'conveyor', status: 'normal', temperature: 42, pressure: 1.2, rpm: 1450, vibration: 0.3 },
  { id: 'pump-1', name: 'Cooling Pump', type: 'pump', status: 'normal', temperature: 38, pressure: 2.8, rpm: 2900, vibration: 0.5 },
  { id: 'boiler-1', name: 'Boiler', type: 'boiler', status: 'normal', temperature: 185, pressure: 8.5, rpm: 0, vibration: 0.2 },
  { id: 'vessel-1', name: 'Pressure Vessel', type: 'vessel', status: 'normal', temperature: 95, pressure: 12.4, rpm: 0, vibration: 0.1 },
];

export const useStore = create<AppState>((set) => ({
  // Auth
  isAuthenticated: false,
  user: null,
  login: (user) => set({ isAuthenticated: true, user, currentPage: 'dashboard' }),
  logout: () => set({ isAuthenticated: false, user: null, currentPage: 'login', mode: 'normal', emergencyActive: false }),
  setUserRole: (role) => set((s) => ({ user: s.user ? { ...s.user, role } : null })),

  // Navigation
  currentPage: 'login',
  setCurrentPage: (page) => set({ currentPage: page }),

  // Mode
  mode: 'normal',
  setMode: (mode) => set({ mode }),

  // Assets
  assets: initialAssets,
  setAssets: (assets) => set({ assets }),
  updateAsset: (id, data) => set((s) => ({
    assets: s.assets.map((a) => a.id === id ? { ...a, ...data } : a)
  })),

  // Alarms
  alarms: [],
  setAlarms: (alarms) => set({ alarms }),
  addAlarm: (alarm) => set((s) => ({ alarms: [alarm, ...s.alarms] })),
  acknowledgeAlarm: (id) => set((s) => ({
    alarms: s.alarms.map((a) => a.id === id ? { ...a, acknowledged: true } : a)
  })),
  alarmGroups: [],
  setAlarmGroups: (groups) => set({ alarmGroups: groups }),

  // Copilot
  chatMessages: [],
  addMessage: (msg) => set((s) => ({ chatMessages: [...s.chatMessages, msg] })),
  copilotOpen: true,
  setCopilotOpen: (open) => set({ copilotOpen: open }),

  // Builder
  builderItems: [],
  setBuilderItems: (items) => set({ builderItems: items }),
  addBuilderItem: (item) => set((s) => ({ builderItems: [...s.builderItems, item] })),
  removeBuilderItem: (id) => set((s) => ({
    builderItems: s.builderItems.filter((i) => i.id !== id)
  })),
  updateBuilderItem: (id, data) => set((s) => ({
    builderItems: s.builderItems.map((i) => i.id === id ? { ...i, ...data } : i)
  })),
  customLayoutApplied: false,
  setCustomLayoutApplied: (v) => set({ customLayoutApplied: v }),

  // Settings
  settingsOpen: false,
  setSettingsOpen: (open) => set({ settingsOpen: open }),
  notificationsEnabled: true,
  toggleNotifications: () => set((s) => ({ notificationsEnabled: !s.notificationsEnabled })),
  darkMode: true,
  toggleDarkMode: () => set((s) => ({ darkMode: !s.darkMode })),

  // Emergency
  emergencyActive: false,
  setEmergencyActive: (v) => set({ emergencyActive: v }),
  guidedActions: [
    { id: 'ga1', text: 'Isolate Cooling Pump P-101 from main loop', done: false },
    { id: 'ga2', text: 'Activate backup cooling system', done: false },
    { id: 'ga3', text: 'Reduce Boiler temperature setpoint to 150°C', done: false },
    { id: 'ga4', text: 'Open emergency pressure relief valve V-302', done: false },
    { id: 'ga5', text: 'Notify shift supervisor and log incident', done: false },
  ],
  setGuidedActions: (actions) => set({ guidedActions: actions }),
  toggleGuidedAction: (id) => set((s) => ({
    guidedActions: s.guidedActions.map((a) => a.id === id ? { ...a, done: !a.done } : a)
  })),

  // Sidebar
  selectedAssetId: null,
  setSelectedAssetId: (id) => set({ selectedAssetId: id }),
  alarmsPanelOpen: true,
  setAlarmsPanelOpen: (v) => set({ alarmsPanelOpen: v }),
}));
