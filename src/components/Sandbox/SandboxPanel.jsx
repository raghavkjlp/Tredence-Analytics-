import { useState } from 'react';
import { X, Play, CheckCircle, AlertCircle, Clock, AlertTriangle } from 'lucide-react';
import { useWorkflowStore } from '../../store/workflowStore';
import { simulateWorkflow } from '../../api/mockApi';

const statusConfig = {
  success: { icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-50', border: 'border-green-200', dot: 'bg-green-500' },
  error: { icon: AlertCircle, color: 'text-red-600', bg: 'bg-red-50', border: 'border-red-200', dot: 'bg-red-500' },
  warning: { icon: AlertTriangle, color: 'text-yellow-600', bg: 'bg-yellow-50', border: 'border-yellow-200', dot: 'bg-yellow-500' },
};

export default function SandboxPanel({ onClose }) {
  const { nodes, edges } = useWorkflowStore();
  const [isRunning, setIsRunning] = useState(false);
  const [result, setResult] = useState(null);

  const handleSimulate = async () => {
    setIsRunning(true);
    setResult(null);
    try {
      const res = await simulateWorkflow(nodes, edges);
      setResult(res);
    } finally {
      setIsRunning(false);
    }
  };

  const hasStart = nodes.some(n => n.type === 'startNode');
  const hasEnd = nodes.some(n => n.type === 'endNode');
  const canSimulate = nodes.length >= 2 && hasStart && hasEnd;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[85vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-gradient-to-r from-blue-600 to-blue-700">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
              <Play size={16} className="text-white" />
            </div>
            <div>
              <h2 className="font-bold text-white text-lg">Workflow Sandbox</h2>
              <p className="text-blue-200 text-xs">Test and simulate your workflow</p>
            </div>
          </div>
          <button onClick={onClose} className="text-white/70 hover:text-white transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Workflow Summary */}
        <div className="px-6 py-4 bg-gray-50 border-b border-gray-100">
          <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">Workflow Summary</h3>
          <div className="grid grid-cols-4 gap-3">
            {[
              { label: 'Total Nodes', value: nodes.length, color: 'text-blue-600' },
              { label: 'Connections', value: edges.length, color: 'text-purple-600' },
              { label: 'Start Node', value: hasStart ? '✓' : '✗', color: hasStart ? 'text-green-600' : 'text-red-500' },
              { label: 'End Node', value: hasEnd ? '✓' : '✗', color: hasEnd ? 'text-green-600' : 'text-red-500' },
            ].map(({ label, value, color }) => (
              <div key={label} className="bg-white p-3 rounded-xl border border-gray-200 text-center">
                <p className={`text-xl font-bold ${color}`}>{value}</p>
                <p className="text-xs text-gray-400 mt-0.5">{label}</p>
              </div>
            ))}
          </div>
          {!canSimulate && (
            <div className="mt-3 flex items-center gap-2 text-amber-700 bg-amber-50 px-3 py-2 rounded-lg border border-amber-200 text-sm">
              <AlertTriangle size={14} />
              <span>Workflow needs at least a Start Node, an End Node, and a connection to simulate.</span>
            </div>
          )}
        </div>

        {/* Logs */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {!result && !isRunning && (
            <div className="flex flex-col items-center justify-center h-full text-gray-400 text-center py-10">
              <Clock size={40} className="mb-3 opacity-30" />
              <p className="font-medium">No simulation run yet</p>
              <p className="text-sm mt-1">Click "Run Simulation" to execute your workflow</p>
            </div>
          )}
          {isRunning && (
            <div className="flex flex-col items-center justify-center h-full text-blue-500 py-10">
              <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-4" />
              <p className="font-medium">Simulating workflow…</p>
              <p className="text-sm text-gray-400 mt-1">Processing nodes and transitions</p>
            </div>
          )}
          {result && (
            <div>
              {!result.success && (
                <div className="mb-4 flex items-start gap-3 bg-red-50 border border-red-200 rounded-xl p-4">
                  <AlertCircle size={18} className="text-red-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-red-700">Simulation Failed</p>
                    <p className="text-sm text-red-600 mt-0.5">{result.error}</p>
                  </div>
                </div>
              )}
              {result.success && (
                <div className="mb-4 flex items-center gap-3 bg-green-50 border border-green-200 rounded-xl p-4">
                  <CheckCircle size={18} className="text-green-500" />
                  <p className="font-semibold text-green-700">Simulation Completed Successfully!</p>
                </div>
              )}
              <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">Execution Log</h3>
              <div className="space-y-2">
                {result.logs.map((log) => {
                  const cfg = statusConfig[log.status] || statusConfig.success;
                  const Icon = cfg.icon;
                  return (
                    <div key={log.step} className={`flex items-start gap-3 p-3 rounded-xl border ${cfg.bg} ${cfg.border}`}>
                      <div className="flex items-center gap-2 flex-shrink-0 mt-0.5">
                        <span className="text-xs font-bold text-gray-400 w-5 text-right">{log.step}</span>
                        <Icon size={16} className={cfg.color} />
                      </div>
                      <p className={`text-sm ${cfg.color}`}>{log.message}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-100 flex gap-3">
          <button
            onClick={handleSimulate}
            disabled={isRunning || !canSimulate}
            className="flex-1 flex items-center justify-center gap-2 py-2.5 px-6 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-200 disabled:text-gray-400 text-white font-semibold rounded-xl transition-colors text-sm"
          >
            <Play size={16} />
            {isRunning ? 'Simulating…' : 'Run Simulation'}
          </button>
          {result && (
            <button
              onClick={() => setResult(null)}
              className="py-2.5 px-4 border border-gray-200 text-gray-600 hover:bg-gray-50 font-medium rounded-xl transition-colors text-sm"
            >
              Clear
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
