import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '../stores/useStore';
import type { ChatMessage } from '../types';

const copilotResponses: Record<string, string> = {
  'pump': 'The Cooling Pump P-101 is showing bearing temperature anomalies. Based on vibration signature analysis (4.2 mm/s, dominant at 1x RPM), this is a classic bearing degradation pattern. I recommend:\n\n1. Reduce pump load by 30%\n2. Activate backup pump P-102\n3. Schedule bearing replacement within 24 hours\n\nWould you like me to generate a work order?',
  'boiler': 'Boiler B-201 temperature is trending above normal operating range. The root cause appears to be reduced coolant flow from the pump issue. The cascade effect is predictable:\n\n• Current: 218°C (normal: 185°C)\n• Projected in 30min: 235°C without intervention\n• Relief valve setpoint: 240°C\n\nI recommend reducing the temperature setpoint to 150°C immediately.',
  'vessel': 'Pressure Vessel V-301 is experiencing pressure buildup due to downstream process disruption. Current rate: +0.8 bar/min. At this rate, the vessel will reach its design limit in approximately 45 minutes.\n\nRecommended action: Open emergency relief valve V-302 to maintain pressure below 16 bar.',
  'conveyor': 'Conveyor Belt C-001 is showing elevated motor current draw, likely secondary to the upstream process issues. The belt alignment sensor warning is minor but should be addressed during the next maintenance window.',
  'emergency': '🚨 ACTIVE INCIDENT: Cooling System Failure\n\nI\'ve identified the root cause: Cooling Pump P-101 bearing failure is causing cascade overheating in Boiler B-201, with secondary pressure effects on Vessel V-301.\n\nI\'ve prepared a guided action checklist. Shall I walk you through the emergency procedure step by step?',
  'resolve': 'To resolve the current incident, follow these steps:\n\n1. ✅ Isolate Cooling Pump P-101\n2. ✅ Start backup cooling loop\n3. ✅ Reduce boiler setpoint\n4. ⬜ Open pressure relief valve V-302\n5. ⬜ File incident report\n\nI can automate steps 1-3 if you confirm.',
  'default': 'I\'m monitoring all plant systems in real-time. Currently tracking 4 assets with live sensor data. How can I assist you?\n\nYou can ask me about:\n• Specific equipment status\n• Alarm analysis\n• Recommended actions\n• Trend predictions\n• Maintenance scheduling',
};

function getResponse(input: string): string {
  const lower = input.toLowerCase();
  if (lower.includes('pump') || lower.includes('cooling')) return copilotResponses['pump'];
  if (lower.includes('boiler') || lower.includes('temperature')) return copilotResponses['boiler'];
  if (lower.includes('vessel') || lower.includes('pressure')) return copilotResponses['vessel'];
  if (lower.includes('conveyor') || lower.includes('belt')) return copilotResponses['conveyor'];
  if (lower.includes('emergency') || lower.includes('incident') || lower.includes('help')) return copilotResponses['emergency'];
  if (lower.includes('resolve') || lower.includes('fix') || lower.includes('action')) return copilotResponses['resolve'];
  return copilotResponses['default'];
}

export default function Copilot() {
  const { chatMessages, addMessage, emergencyActive } = useStore();
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [hasUnread, setHasUnread] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current && isOpen) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [chatMessages, typing, isOpen]);

  // Initial greeting
  useEffect(() => {
    if (chatMessages.length === 0) {
      addMessage({
        id: 'init-1',
        role: 'copilot',
        content: 'Welcome to Industrial Copilot, Alex. All systems are being monitored. How can I assist you today?',
        timestamp: Date.now(),
      });
      setHasUnread(true);
    }
  }, []);

  // Emergency auto-message
  useEffect(() => {
    if (emergencyActive && !chatMessages.some(m => m.content.includes('ACTIVE INCIDENT'))) {
      setTimeout(() => {
        addMessage({
          id: `emergency-${Date.now()}`,
          role: 'copilot',
          content: copilotResponses['emergency'],
          timestamp: Date.now(),
        });
        if (!isOpen) setHasUnread(true);
      }, 1500);
    }
  }, [emergencyActive]);

  const handleOpen = () => {
    setIsOpen(true);
    setHasUnread(false);
  };

  const sendMessage = () => {
    if (!input.trim()) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: input.trim(),
      timestamp: Date.now(),
    };
    addMessage(userMsg);
    setInput('');
    setTyping(true);

    setTimeout(() => {
      addMessage({
        id: `bot-${Date.now()}`,
        role: 'copilot',
        content: getResponse(userMsg.content),
        timestamp: Date.now(),
      });
      setTyping(false);
    }, 800 + Math.random() * 600);
  };

  const quickActions = emergencyActive
    ? ['What\'s the root cause?', 'Show emergency actions', 'Resolve incident']
    : ['Pump status', 'Any alarms?', 'Maintenance schedule'];

  return (
    <>
      {/* Floating Chat Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 400, damping: 25 }}
            onClick={handleOpen}
            className="fixed bottom-5 right-5 z-50 w-14 h-14 rounded-full bg-gradient-to-br from-cortex-cyan to-cortex-blue shadow-lg shadow-cortex-cyan/30 flex items-center justify-center hover:scale-110 transition-transform"
          >
            {/* Chatbot Icon */}
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/>
              <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
              <line x1="12" y1="19" x2="12" y2="23"/>
              <line x1="8" y1="23" x2="16" y2="23"/>
              <circle cx="9" cy="9" r="1" fill="black"/>
              <circle cx="15" cy="9" r="1" fill="black"/>
            </svg>
            
            {/* Unread Badge */}
            {hasUnread && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-1 -right-1 w-5 h-5 bg-cortex-red rounded-full flex items-center justify-center text-[10px] font-bold text-white"
              >
                !
              </motion.span>
            )}

            {/* Pulse Ring */}
            <span className="absolute inset-0 rounded-full bg-cortex-cyan/30 animate-ping" style={{ animationDuration: '2s' }}/>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ type: 'spring', stiffness: 350, damping: 25 }}
            className="fixed bottom-5 right-5 z-50 w-96 bg-cortex-surface/95 backdrop-blur-xl border border-cortex-border rounded-2xl shadow-2xl overflow-hidden"
            style={{ maxHeight: 'calc(100vh - 100px)' }}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-3 border-b border-cortex-border bg-gradient-to-r from-cortex-cyan/10 to-cortex-blue/10">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cortex-cyan to-cortex-blue flex items-center justify-center">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/>
                    <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
                  </svg>
                </div>
                <div>
                  <span className="text-xs font-bold text-white uppercase tracking-wider">Industrial Copilot</span>
                  <div className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-cortex-green animate-pulse"/>
                    <span className="text-[9px] text-cortex-muted">Online</span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="w-7 h-7 rounded-lg hover:bg-white/10 flex items-center justify-center text-cortex-muted hover:text-white transition-colors"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18"/>
                  <line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="h-72 overflow-y-auto p-3 space-y-3">
              {chatMessages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[85%] rounded-xl px-3 py-2 ${
                    msg.role === 'user'
                      ? 'bg-cortex-cyan/20 text-white rounded-br-sm'
                      : 'bg-cortex-card text-cortex-text rounded-bl-sm border border-cortex-border'
                  }`}>
                    <p className="text-[11px] leading-relaxed whitespace-pre-line">{msg.content}</p>
                  </div>
                </motion.div>
              ))}

              {typing && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex justify-start"
                >
                  <div className="bg-cortex-card rounded-xl rounded-bl-sm px-3 py-2 border border-cortex-border">
                    <div className="flex gap-1">
                      {[0, 1, 2].map((i) => (
                        <motion.div
                          key={i}
                          animate={{ y: [0, -4, 0] }}
                          transition={{ delay: i * 0.15, duration: 0.5, repeat: Infinity }}
                          className="w-1.5 h-1.5 rounded-full bg-cortex-cyan"
                        />
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Quick Actions */}
            <div className="px-3 pb-1 flex gap-1.5 overflow-x-auto">
              {quickActions.map((action) => (
                <button
                  key={action}
                  onClick={() => {
                    setInput(action);
                    setTimeout(() => {
                      const userMsg: ChatMessage = { id: `user-${Date.now()}`, role: 'user', content: action, timestamp: Date.now() };
                      addMessage(userMsg);
                      setInput('');
                      setTyping(true);
                      setTimeout(() => {
                        addMessage({ id: `bot-${Date.now()}`, role: 'copilot', content: getResponse(action), timestamp: Date.now() });
                        setTyping(false);
                      }, 800);
                    }, 100);
                  }}
                  className="flex-shrink-0 px-2.5 py-1 text-[10px] text-cortex-cyan bg-cortex-cyan/5 border border-cortex-cyan/20 rounded-lg hover:bg-cortex-cyan/10 transition-colors"
                >
                  {action}
                </button>
              ))}
            </div>

            {/* Input */}
            <div className="p-2 border-t border-cortex-border flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                placeholder="Ask about any asset or situation..."
                className="flex-1 px-3 py-2 rounded-lg bg-cortex-bg/60 border border-cortex-border text-white placeholder-cortex-muted/40 text-xs focus:outline-none focus:border-cortex-cyan/40 transition-colors"
              />
              <button
                onClick={sendMessage}
                className="px-3 py-2 rounded-lg bg-cortex-cyan/20 text-cortex-cyan hover:bg-cortex-cyan/30 transition-colors"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="22" y1="2" x2="11" y2="13"/>
                  <polygon points="22 2 15 22 11 13 2 9 22 2"/>
                </svg>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
