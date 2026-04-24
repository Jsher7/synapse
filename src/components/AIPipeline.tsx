'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

interface PipelineStep {
  id: string;
  title: string;
  description: string;
  icon: string;
  status: 'idle' | 'processing' | 'complete';
}

const initialSteps: PipelineStep[] = [
  { id: 'ingest', title: 'Data Ingestion', description: 'Documents, URLs, APIs', icon: '📥', status: 'complete' },
  { id: 'extract', title: 'Entity Extraction', description: 'NLP & LLM parsing', icon: '🔍', status: 'complete' },
  { id: 'relate', title: 'Relationship Mapping', description: 'Semantic connections', icon: '🔗', status: 'complete' },
  { id: 'vector', title: 'Vector Embedding', description: 'Semantic search ready', icon: '📐', status: 'processing' },
  { id: 'store', title: 'Graph Storage', description: 'Neo4j / Pinecone', icon: '💾', status: 'idle' },
];

export default function AIPipeline() {
  const [steps, setSteps] = useState(initialSteps);
  const [activeDemo, setActiveDemo] = useState(false);
  const [inputText, setInputText] = useState('');
  const [extractedData, setExtractedData] = useState<any>(null);

  const runDemo = () => {
    setActiveDemo(true);
    setExtractedData(null);
    
    const demoText = "OpenAI was founded by Sam Altman and Elon Musk in 2015. The company is based in San Francisco and develops GPT-4, a large language model.";
    
    const newSteps = steps.map((step, idx) => {
      if (idx < 2) return { ...step, status: 'complete' as const };
      if (idx === 2) return { ...step, status: 'processing' as const };
      return step;
    });
    setSteps(newSteps);

    setTimeout(() => {
      setSteps(steps.map((s, i) => i < 3 ? { ...s, status: 'complete' as const } : s));
      setExtractedData({
        entities: [
          { type: 'ORG', name: 'OpenAI', confidence: 0.98 },
          { type: 'PERSON', name: 'Sam Altman', confidence: 0.99 },
          { type: 'PERSON', name: 'Elon Musk', confidence: 0.97 },
          { type: 'DATE', name: '2015', confidence: 0.95 },
          { type: 'LOCATION', name: 'San Francisco', confidence: 0.92 },
          { type: 'PRODUCT', name: 'GPT-4', confidence: 0.99 },
        ],
        relationships: [
          { from: 'Sam Altman', type: 'founder', to: 'OpenAI' },
          { from: 'Elon Musk', type: 'founder', to: 'OpenAI' },
          { from: 'OpenAI', type: 'develops', to: 'GPT-4' },
        ]
      });
      setActiveDemo(false);
    }, 2500);
  };

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-white font-bebas text-2xl tracking-wider">AI PROCESSING PIPELINE</h3>
            <button
              onClick={runDemo}
              disabled={activeDemo}
              className="px-4 py-2 bg-[#C8102E] text-white font-mono text-sm rounded hover:bg-[#FF2D47] transition-colors disabled:opacity-50"
            >
              {activeDemo ? 'Processing...' : 'Run Demo'}
            </button>
          </div>

          <div className="space-y-3">
            {steps.map((step, idx) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                className={`p-4 rounded-xl border transition-all ${
                  step.status === 'complete' 
                    ? 'border-[#C8102E]/50 bg-[#C8102E]/10' 
                    : step.status === 'processing'
                    ? 'border-[#FF2D47] bg-[#FF2D47]/10 animate-pulse'
                    : 'border-white/10 bg-white/5'
                }`}
              >
                <div className="flex items-center gap-4">
                  <span className="text-2xl">{step.icon}</span>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-white font-bold">{step.title}</span>
                      {step.status === 'complete' && (
                        <motion.span 
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="text-green-400 text-sm">✓</motion.span>
                      )}
                      {step.status === 'processing' && (
                        <motion.span 
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                          className="text-[#FF2D47] text-sm">◌</motion.span>
                      )}
                    </div>
                    <p className="text-white/50 text-sm font-mono">{step.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="p-4 rounded-xl border border-white/10 bg-black/30">
            <h4 className="text-white/80 font-mono text-sm mb-3">INPUT</h4>
            <textarea
              value={inputText || "OpenAI was founded by Sam Altman and Elon Musk in 2015..."}
              readOnly
              className="w-full h-24 bg-black/50 border border-white/10 rounded p-3 text-white/60 text-sm font-mono resize-none"
            />
          </div>

          {extractedData ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4"
            >
              <div className="p-4 rounded-xl border border-[#C8102E]/30 bg-[#C8102E]/5">
                <h4 className="text-[#C8102E] font-mono text-sm mb-3">EXTRACTED ENTITIES</h4>
                <div className="flex flex-wrap gap-2">
                  {extractedData.entities.map((entity: any, i: number) => (
                    <span 
                      key={i}
                      className="px-3 py-1 rounded-full text-xs font-mono"
                      style={{ 
                        backgroundColor: entity.type === 'ORG' ? '#C8102E' : 
                                        entity.type === 'PERSON' ? '#FF2D47' :
                                        entity.type === 'PRODUCT' ? '#FF6B35' : '#333',
                        color: 'white'
                      }}
                    >
                      {entity.name}
                      <span className="ml-1 opacity-60">({Math.round(entity.confidence * 100)}%)</span>
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-xl border border-[#FF2D47]/30 bg-[#FF2D47]/5">
                <h4 className="text-[#FF2D47] font-mono text-sm mb-3">RELATIONSHIPS</h4>
                <div className="space-y-2">
                  {extractedData.relationships.map((rel: any, i: number) => (
                    <div key={i} className="flex items-center gap-2 text-sm font-mono text-white/80">
                      <span className="text-[#C8102E]">{rel.from}</span>
                      <span className="text-white/40">→</span>
                      <span className="text-[#FF6B35]">{rel.type}</span>
                      <span className="text-white/40">→</span>
                      <span className="text-[#C8102E]">{rel.to}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ) : (
            <div className="p-8 rounded-xl border border-white/10 bg-black/20 flex items-center justify-center">
              <p className="text-white/30 font-mono text-sm">Run demo to see extraction results</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}