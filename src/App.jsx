import { useState } from 'react';
import { Play, RotateCcw, Download, Upload, ChevronLeft, ChevronRight } from 'lucide-react';
import WorkflowCanvas from './components/Canvas/WorkflowCanvas';
import NodePalette from './components/Sidebar/NodePalette';
import NodeConfigPanel from './components/Sidebar/NodeConfigPanel';
import SandboxPanel from './components/Sandbox/SandboxPanel';
import { useWorkflowStore } from './store/workflowStore';
import './index.css';

const SAMPLE_WORKFLOW = {
  nodes: [
    { id: 'n1', type: 'startNode', position: { x: 60, y: 200 }, data: { title: 'Start Onboarding', metadata: { department: 'Engineering' } } },
    { id: 'n2', type: 'taskNode', position: { x: 360, y: 100 }, data: { title: 'Collect Documents', description: 'Gather ID, degree certs etc.', assignee: 'HR Team', dueDate: '2025-05-01', customFields: {} } },
    { id: 'n3', type: 'approvalNode', position: { x: 660, y: 100 }, data: { title: 'HR Approval', approverRole: 'HRBP', autoApproveThreshold: '3' } },
    { id: 'n4', type: 'automatedStepNode', position: { x: 660, y: 310 }, data: { title: 'Send Welcome Email', actionId: 'send_email', actionParams: { to: 'new_hire@company.com', subject: 'Welcome!' } } },
    { id: 'n5', type: 'endNode', position: { x: 360, y: 310 }, data: { endMessage: 'Onboarding completed successfully!', summaryFlag: true } },
  ],
  edges: [
    { id: 'e1', source: 'n1', target: 'n2', animated: true },
    { id: 'e2', source: 'n2', target: 'n3', animated: true },
    { id: 'e3', source: 'n3', target: 'n4', animated: true },
    { id: 'e4', source: 'n4', target: 'n5', animated: true },
  ],
};

export default function App() {
  const { setNodes, setEdges, nodes, edges } = useWorkflowStore();
  const [showSandbox, setShowSandbox] = useState(false);
  const [leftCollapsed, setLeftCollapsed] = useState(false);
  const [rightCollapsed, setRightCollapsed] = useState(false);

  const handleReset = () => {
    if (window.confirm('Clear all nodes and edges?')) {
      setNodes([]);
      setEdges([]);
    }
  };

  const handleLoadSample = () => {
    setNodes(SAMPLE_WORKFLOW.nodes);
    setEdges(SAMPLE_WORKFLOW.edges);
  };

  const handleExport = () => {
    const blob = new Blob([JSON.stringify({ nodes, edges }, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'workflow.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        try {
          const parsed = JSON.parse(ev.target.result);
          if (parsed.nodes && parsed.edges) {
            setNodes(parsed.nodes);
            setEdges(parsed.edges);
          } else {
            alert('Invalid workflow file.');
          }
        } catch {
          alert('Could not parse file.');
        }
      };
      reader.readAsText(file);
    };
    input.click();
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', background: '#f8fafc' }}>
      {/* ── Top Navbar ── */}
      <header style={{
        background: '#fff', borderBottom: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 20px', height: 56, flexShrink: 0, zIndex: 10
      }}>
        {/* Brand */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
            display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
              <circle cx="6" cy="12" r="2" /><circle cx="18" cy="6" r="2" /><circle cx="18" cy="18" r="2" />
              <path d="M8 12h6" /><path d="M16 7.5l-4 3" /><path d="M16 16.5l-4-3" />
            </svg>
          </div>
          <div>
            <div style={{ fontWeight: 700, color: '#1e293b', fontSize: 15, lineHeight: 1.2 }}>HR Workflow Designer</div>
            <div style={{ fontSize: 11, color: '#94a3b8', lineHeight: 1.2 }}>Tredence Analytics — AI Agentic Platform</div>
          </div>
        </div>

        {/* Action buttons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {[
            { label: '📋 Load Sample', onClick: handleLoadSample, style: { background: '#f1f5f9', color: '#475569' } },
            { label: '⬆ Import', onClick: handleImport, style: { background: '#f1f5f9', color: '#475569' } },
            { label: '⬇ Export', onClick: handleExport, style: { background: '#f1f5f9', color: '#475569' } },
            { label: '↺ Reset', onClick: handleReset, style: { background: '#fef2f2', color: '#dc2626' } },
          ].map(({ label, onClick, style }) => (
            <button key={label} onClick={onClick} style={{
              ...style, border: 'none', borderRadius: 8, padding: '6px 14px',
              fontSize: 12, fontWeight: 600, cursor: 'pointer', transition: 'opacity .15s'
            }}
              onMouseOver={e => e.currentTarget.style.opacity = '.8'}
              onMouseOut={e => e.currentTarget.style.opacity = '1'}
            >{label}</button>
          ))}
          <button onClick={() => setShowSandbox(true)} style={{
            display: 'flex', alignItems: 'center', gap: 6,
            background: '#2563eb', color: '#fff', border: 'none', borderRadius: 8,
            padding: '7px 18px', fontSize: 13, fontWeight: 700, cursor: 'pointer',
            boxShadow: '0 2px 8px rgba(37,99,235,0.3)', transition: 'background .15s'
          }}
            onMouseOver={e => e.currentTarget.style.background = '#1d4ed8'}
            onMouseOut={e => e.currentTarget.style.background = '#2563eb'}
          >
            <Play size={15} /> Simulate
          </button>
        </div>
      </header>

      {/* ── Main 3-column layout ── */}
      <div style={{ display: 'flex', flex: 1, overflow: 'hidden', position: 'relative' }}>

        {/* Left sidebar — Node Palette */}
        <div style={{
          width: leftCollapsed ? 0 : 260,
          minWidth: leftCollapsed ? 0 : 260,
          background: '#fff',
          borderRight: '1px solid #e2e8f0',
          overflow: 'hidden',
          transition: 'width .25s, min-width .25s',
          display: 'flex', flexDirection: 'column'
        }}>
          <div style={{ padding: 16, overflowY: 'auto', flex: 1 }}>
            <NodePalette />
          </div>
        </div>

        {/* Left collapse toggle */}
        <button
          onClick={() => setLeftCollapsed(v => !v)}
          style={{
            position: 'absolute', left: leftCollapsed ? 0 : 260,
            top: '50%', transform: 'translateY(-50%)',
            zIndex: 20, background: '#fff', border: '1px solid #e2e8f0',
            borderLeft: 'none', borderRadius: '0 6px 6px 0',
            padding: '6px 4px', cursor: 'pointer', transition: 'left .25s',
            boxShadow: '2px 0 6px rgba(0,0,0,0.06)'
          }}
        >
          {leftCollapsed ? <ChevronRight size={14} color="#64748b" /> : <ChevronLeft size={14} color="#64748b" />}
        </button>

        {/* Canvas */}
        <div style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
          <WorkflowCanvas />
          {nodes.length === 0 && (
            <div style={{
              position: 'absolute', inset: 0, display: 'flex', alignItems: 'center',
              justifyContent: 'center', pointerEvents: 'none', flexDirection: 'column',
              color: '#94a3b8', textAlign: 'center'
            }}>
              <div style={{ fontSize: 56, marginBottom: 12 }}>🗺️</div>
              <p style={{ fontWeight: 600, fontSize: 18, margin: 0 }}>Canvas is empty</p>
              <p style={{ fontSize: 14, margin: '4px 0 0' }}>Drag nodes from the left panel, or click <strong>Load Sample</strong></p>
            </div>
          )}
        </div>

        {/* Right collapse toggle */}
        <button
          onClick={() => setRightCollapsed(v => !v)}
          style={{
            position: 'absolute', right: rightCollapsed ? 0 : 288,
            top: '50%', transform: 'translateY(-50%)',
            zIndex: 20, background: '#fff', border: '1px solid #e2e8f0',
            borderRight: 'none', borderRadius: '6px 0 0 6px',
            padding: '6px 4px', cursor: 'pointer', transition: 'right .25s',
            boxShadow: '-2px 0 6px rgba(0,0,0,0.06)'
          }}
        >
          {rightCollapsed ? <ChevronLeft size={14} color="#64748b" /> : <ChevronRight size={14} color="#64748b" />}
        </button>

        {/* Right sidebar — Config Panel */}
        <div style={{
          width: rightCollapsed ? 0 : 288,
          minWidth: rightCollapsed ? 0 : 288,
          background: '#fff',
          borderLeft: '1px solid #e2e8f0',
          overflow: 'hidden',
          transition: 'width .25s, min-width .25s',
          display: 'flex', flexDirection: 'column'
        }}>
          <NodeConfigPanel />
        </div>
      </div>

      {/* Sandbox Modal */}
      {showSandbox && <SandboxPanel onClose={() => setShowSandbox(false)} />}
    </div>
  );
}
