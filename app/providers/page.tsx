'use client';

import { useState } from 'react';
import { useWorkspaceKey } from '../workspace-key-context';
import WorkspaceShell from '../components/workspace-shell';
import { Eye, EyeOff, ShieldCheck, PlugZap, Trash2, Search } from 'lucide-react';

const providers = [
  { id: 'groq', name: 'Groq' },
  { id: 'openrouter', name: 'OpenRouter' },
  { id: 'nvidia', name: 'NVIDIA NIM' },
  { id: 'cohere', name: 'Cohere' },
];

export default function Providers() {
  const { keys, setProviderKey } = useWorkspaceKey();
  const [visible, setVisible] = useState<Record<string, boolean>>({});
  const [status, setStatus] = useState<Record<string, string>>({});
  const [models, setModels] = useState<Record<string, any[]>>({});

  function keyFor(id: string) {
    return keys[id as keyof typeof keys] || '';
  }

  async function test(p: { id: string; name: string }) {
    const key = keyFor(p.id);
    if (!key) {
      setStatus((prev) => ({ ...prev, [p.id]: 'Enter an API key first' }));
      return;
    }
    setStatus((prev) => ({ ...prev, [p.id]: 'Testing…' }));
    try {
      const r = await fetch('/api/providers/test', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ provider: p.id, key }),
      });
      const d = await r.json();
      setStatus((prev) => ({ ...prev, [p.id]: d.ok ? 'Connection successful' : d.message || d.error || 'Test failed' }));
    } catch {
      setStatus((prev) => ({ ...prev, [p.id]: 'Connection test failed' }));
    }
  }

  async function discover(p: { id: string; name: string }) {
    const key = keyFor(p.id);
    if (!key) {
      setStatus((prev) => ({ ...prev, [p.id]: 'Enter an API key first' }));
      return;
    }
    setStatus((prev) => ({ ...prev, [p.id]: 'Discovering…' }));
    try {
      const r = await fetch('/api/providers/models', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ provider: p.id, key }),
      });
      const d = await r.json();
      setModels((prev) => ({ ...prev, [p.id]: d.models || [] }));
      setStatus((prev) => ({ ...prev, [p.id]: d.message || 'Discovery complete' }));
    } catch {
      setStatus((prev) => ({ ...prev, [p.id]: 'Discovery failed' }));
    }
  }

  return (
    <WorkspaceShell title="Provider Control Center" description="Connect, test and inspect provider catalogs. All provider credentials are shared across workspace tools for this browser session.">
      <div className="panel mb-5 flex gap-3 text-sm text-gray-400">
        <ShieldCheck className="shrink-0 text-amber-400" />
        <span>Credentials are held temporarily in browser-session storage and are not stored in the app database. Use limited-scope keys.</span>
      </div>
      {providers.map((p) => (
        <section key={p.id} className="panel mb-4">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-lg font-semibold">{p.name}</h2>
            <span className="text-sm text-gray-400">{status[p.id] || 'Not tested'}</span>
          </div>
          <div className="relative mt-4">
            <input
              value={keyFor(p.id)}
              onChange={(e) => setProviderKey(p.id as keyof typeof keys, e.target.value)}
              placeholder={p.name + ' API key'}
              type={visible[p.id] ? 'text' : 'password'}
              className="field pr-12"
              autoComplete="off"
            />
            <button type="button" onClick={() => setVisible((prev) => ({ ...prev, [p.id]: !prev[p.id] }))} className="absolute right-3 top-3 text-gray-500">
              {visible[p.id] ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" onClick={() => test(p)} className="primary"><PlugZap size={15} />Test</button>
            <button type="button" onClick={() => discover(p)} className="secondary"><Search size={15} />Discover models</button>
            <button type="button" onClick={() => { setProviderKey(p.id as keyof typeof keys, ''); setModels((prev) => ({ ...prev, [p.id]: [] })); setStatus((prev) => ({ ...prev, [p.id]: 'Cleared' })); }} className="secondary"><Trash2 size={15} />Clear</button>
          </div>
          {models[p.id]?.length > 0 && (
            <div className="output mt-4">
              <p className="mb-2 text-sm font-semibold">Catalog candidates (not approved for runtime)</p>
              <ul className="space-y-1 text-xs text-gray-400">
                {models[p.id].slice(0, 40).map((m: any, i: number) => <li key={i} className="break-all">{m.id || m.name || JSON.stringify(m)}</li>)}
              </ul>
            </div>
          )}
        </section>
      ))}
    </WorkspaceShell>
  );
}
