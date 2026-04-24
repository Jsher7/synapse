'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface User {
  id: string;
  name: string;
  avatar: string;
  color: string;
  cursor: { x: number; y: number };
  action: string;
}

const mockUsers: User[] = [
  { id: '1', name: 'Sarah', avatar: '👩‍💻', color: '#C8102E', cursor: { x: 30, y: 45 }, action: 'Editing node' },
  { id: '2', name: 'Alex', avatar: '👨‍🔬', color: '#FF2D47', cursor: { x: 65, y: 30 }, action: 'Adding edge' },
  { id: '3', name: 'Maya', avatar: '👩‍🎨', color: '#FF6B35', cursor: { x: 50, y: 70 }, action: 'Reviewing' },
];

export default function Collaboration() {
  const [users, setUsers] = useState<User[]>(mockUsers);
  const [activity, setActivity] = useState<string[]>([]);
  const [showActivity, setShowActivity] = useState(false);

  useEffect(() => {
    const actions = [
      'added node "Neural Network"',
      'connected GPT-4 → LLM',
      'edited "OpenAI" properties',
      'created relationship "funds →"',
      'imported research paper',
      'merged duplicate entities',
    ];

    const names = ['Sarah', 'Alex', 'Maya', 'Jordan', 'Taylor'];

    const interval = setInterval(() => {
      const action = actions[Math.floor(Math.random() * actions.length)];
      const name = names[Math.floor(Math.random() * names.length)];
      const newActivity = `${name} ${action}`;
      
      setActivity(prev => [newActivity, ...prev].slice(0, 5));
      setShowActivity(true);
      setTimeout(() => setShowActivity(false), 3000);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const [messages, setMessages] = useState([
    { user: 'Sarah', text: 'Found a connection between these nodes!', time: '2m ago' },
    { user: 'Alex', text: 'Nice! Can you add the source?', time: '1m ago' },
    { user: 'Maya', text: 'I\'ll review the ontology structure', time: 'now' },
  ]);

  const [newMessage, setNewMessage] = useState('');

  const sendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;
    setMessages([...messages, { user: 'You', text: newMessage, time: 'now' }]);
    setNewMessage('');
  };

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-white font-bebas text-2xl tracking-wider">REAL-TIME COLLABORATION</h3>
            <div className="flex -space-x-2">
              {users.map(user => (
                <motion.div
                  key={user.id}
                  whileHover={{ scale: 1.1, zIndex: 10 }}
                  className="w-10 h-10 rounded-full border-2 border-black flex items-center justify-center text-lg"
                  style={{ backgroundColor: user.color }}
                  title={user.name}
                >
                  {user.avatar}
                </motion.div>
              ))}
              <div className="w-10 h-10 rounded-full border-2 border-black bg-white/10 flex items-center justify-center text-sm text-white/60 font-mono">
                +2
              </div>
            </div>
          </div>

          <div className="relative aspect-video rounded-2xl overflow-hidden border border-white/10 bg-gradient-to-br from-black to-[#0a0a0a]">
            {users.map(user => (
              <motion.div
                key={user.id}
                className="absolute pointer-events-none"
                animate={{ 
                  x: `${user.cursor.x}%`,
                  y: `${user.cursor.y}%`,
                }}
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              >
                <div 
                  className="w-4 h-4 rounded-full"
                  style={{ backgroundColor: user.color }}
                />
                <div 
                  className="absolute left-4 top-0 px-2 py-1 rounded text-xs font-mono whitespace-nowrap"
                  style={{ backgroundColor: user.color }}
                >
                  {user.name}
                </div>
              </motion.div>
            ))}

            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-4">🕸️</div>
                <p className="text-white/40 font-mono text-sm">Live graph view</p>
                <p className="text-white/20 text-xs mt-1">5 collaborators active</p>
              </div>
            </div>

            <div className="absolute bottom-4 right-4 flex gap-2">
              <div className="px-3 py-1 rounded-full bg-green-500/20 border border-green-500/30 text-green-400 text-xs font-mono">
                ● Live
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="p-4 rounded-xl border border-white/10 bg-white/5">
              <div className="text-2xl font-bold text-white font-bebas">12</div>
              <div className="text-white/50 text-xs font-mono">Active Nodes</div>
            </div>
            <div className="p-4 rounded-xl border border-white/10 bg-white/5">
              <div className="text-2xl font-bold text-white font-bebas">28</div>
              <div className="text-white/50 text-xs font-mono">Edges Created</div>
            </div>
            <div className="p-4 rounded-xl border border-white/10 bg-white/5">
              <div className="text-2xl font-bold text-white font-bebas">5</div>
              <div className="text-white/50 text-xs font-mono">Collaborators</div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="p-4 rounded-xl border border-white/10 bg-black/30">
            <h4 className="text-white/80 font-mono text-sm mb-3">TEAM CHAT</h4>
            <div className="space-y-3 max-h-48 overflow-y-auto mb-3">
              {messages.map((msg, i) => (
                <div key={i} className={`p-2 rounded ${msg.user === 'You' ? 'bg-[#C8102E]/20 ml-4' : 'bg-white/5 mr-4'}`}>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs font-bold" style={{ color: msg.user === 'You' ? '#C8102E' : '#FF6B35' }}>
                      {msg.user}
                    </span>
                    <span className="text-[10px] text-white/30">{msg.time}</span>
                  </div>
                  <p className="text-white/70 text-sm">{msg.text}</p>
                </div>
              ))}
            </div>
            <form onSubmit={sendMessage} className="flex gap-2">
              <input
                type="text"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder="Type message..."
                className="flex-1 bg-black/50 border border-white/10 rounded px-3 py-2 text-white text-sm font-mono placeholder:text-white/20"
              />
              <button 
                type="submit"
                className="px-4 py-2 bg-[#C8102E] rounded text-white text-sm font-mono hover:bg-[#FF2D47] transition-colors"
              >
                Send
              </button>
            </form>
          </div>

          <div className="p-4 rounded-xl border border-white/10 bg-black/30">
            <h4 className="text-white/80 font-mono text-sm mb-3">ACTIVITY FEED</h4>
            <div className="space-y-2">
              <AnimatePresence>
                {activity.map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-xs font-mono text-white/60"
                  >
                    <span className="text-[#FF6B35]">●</span> {item}
                  </motion.div>
                ))}
              </AnimatePresence>
              {activity.length === 0 && (
                <p className="text-white/30 text-xs font-mono">Waiting for activity...</p>
              )}
            </div>
          </div>

          <div className="p-4 rounded-xl border border-white/10 bg-black/30">
            <h4 className="text-white/80 font-mono text-sm mb-3">SHARED RESOURCES</h4>
            <div className="space-y-2">
              {['Research Papers', 'Company Wiki', 'Product Docs'].map((item, i) => (
                <div key={i} className="flex items-center gap-2 text-sm text-white/60">
                  <span className="text-[#C8102E]">📄</span>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}