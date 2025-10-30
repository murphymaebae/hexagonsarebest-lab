'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';

function JsonTool() {
  const [input, setInput] = useState('{"hello":"world"}');
  const [output, setOutput] = useState('');
  const prettify = () => {
    try { setOutput(JSON.stringify(JSON.parse(input), null, 2)); }
    catch { setOutput('// invalid json'); }
  };
  return (
    <div className="card">
      <h3 className="font-serif text-lg mb-2">json prettifier</h3>
      <textarea className="w-full h-32 border border-line rounded p-2 mb-2" value={input} onChange={e=>setInput(e.target.value)} />
      <button className="border border-line rounded px-3 py-1 mr-2" onClick={prettify}>prettify</button>
      <pre className="mt-3 bg-[var(--bg)] border border-line rounded p-3 overflow-auto whitespace-pre-wrap">{output}</pre>
    </div>
  );
}

function HexField() {
  return (
    <div className="card">
      <h3 className="font-serif text-lg mb-2">hex field</h3>
      <div className="grid grid-cols-10 gap-2">
        {Array.from({length:60}).map((_,i)=>(
          <motion.div
            key={i}
            className="w-8 h-8 border border-line rounded-[6px]"
            whileHover={{ rotate: 60, scale: 1.1 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          />
        ))}
      </div>
    </div>
  );
}

export default function Playground() {
  return (
    <div className="space-y-6">
      <h1 className="font-serif text-3xl">playground</h1>
      <p className="text-muted">little tools to think with.</p>
      <div className="grid md:grid-cols-2 gap-4">
        <JsonTool/>
        <HexField/>
      </div>
    </div>
  );
}
