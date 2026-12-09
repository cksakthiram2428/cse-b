import React, { useState, useEffect } from 'react';
import { X, Terminal, CheckCircle2, RefreshCw } from 'lucide-react';

interface McpInspectorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const McpInspectorModal: React.FC<McpInspectorModalProps> = ({ isOpen, onClose }) => {
  const [mcpData, setMcpData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');

  const fetchMcpData = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/mcp');
      const data = await res.json();
      setMcpData(data.mcpData);
      setStatusMsg(data.status);
    } catch {
      setStatusMsg('Failed to connect to MCP endpoint');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchMcpData();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0e100f]"
    >
      <div className="relative w-full max-w-2xl liquid-glass-elevated p-6 sm:p-8 text-white">
        <button
          onClick={onClose}
          aria-label="Close MCP inspector"
          className="absolute top-6 right-6 p-2 rounded-xl bg-transparent hover:text-[#e5c158] text-white transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 text-[#e5c158] font-semibold text-xs uppercase tracking-widest mb-2">
          <Terminal className="w-4 h-4" />
          MotionSites MCP Integration
        </div>
        <h3 className="font-display text-2xl font-bold mb-1">MCP Endpoint Inspector</h3>
        <p className="text-xs text-[#e5e2d5] mb-6 font-mono-tabular">
          https://studio.motionsites.ai/api/mcp
        </p>

        <div className="flex items-center justify-between mb-4 p-3 rounded-xl liquid-glass-subtle">
          <span className="text-xs font-medium text-white flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#e5c158]" />
            {statusMsg || 'Connected'}
          </span>
          <button
            onClick={fetchMcpData}
            disabled={loading}
            className="px-3 py-1.5 rounded-lg bg-transparent hover:text-[#e5c158] text-white text-xs flex items-center gap-1.5 cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        </div>

        <div className="bg-transparent p-4 rounded-2xl font-mono-tabular text-xs text-[#f5f3e7] overflow-x-auto max-h-64 mb-6">
          <pre>{JSON.stringify(mcpData, null, 2)}</pre>
        </div>

        <div className="flex items-center justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-sm bg-[#d4af37] hover:bg-[#fffce1] text-[#0e100f] font-semibold text-xs uppercase tracking-wider cursor-pointer"
          >
            Close Inspector
          </button>
        </div>
      </div>
    </div>
  );
};
