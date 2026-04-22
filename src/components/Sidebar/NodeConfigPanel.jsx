import { useEffect, useState } from 'react';
import { X, Plus, Trash2 } from 'lucide-react';
import { useWorkflowStore } from '../../store/workflowStore';
import { getAutomations } from '../../api/mockApi';

export default function NodeConfigPanel() {
  const { selectedNode, updateNodeData, deleteNode, setSelectedNode } = useWorkflowStore();
  const [automations, setAutomations] = useState([]);

  useEffect(() => {
    getAutomations().then(setAutomations);
  }, []);

  if (!selectedNode) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center text-gray-400 p-6">
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        </div>
        <p className="font-medium text-gray-500 text-sm">No Node Selected</p>
        <p className="text-xs mt-1">Click a node on the canvas to configure it</p>
      </div>
    );
  }

  const { id, type, data } = selectedNode;

  const update = (key, value) => updateNodeData(id, { [key]: value });

  const handleClose = () => setSelectedNode(null);
  const handleDelete = () => { deleteNode(id); };

  const InputField = ({ label, field, type: inputType = 'text', placeholder = '' }) => (
    <div className="mb-4">
      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">{label}</label>
      <input
        type={inputType}
        value={data[field] || ''}
        onChange={(e) => update(field, e.target.value)}
        placeholder={placeholder}
        className="w-full px-3 py-2 text-sm bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
      />
    </div>
  );

  const TextAreaField = ({ label, field, placeholder = '' }) => (
    <div className="mb-4">
      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">{label}</label>
      <textarea
        value={data[field] || ''}
        onChange={(e) => update(field, e.target.value)}
        placeholder={placeholder}
        rows={3}
        className="w-full px-3 py-2 text-sm bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
      />
    </div>
  );

  const KeyValueField = ({ label, field }) => {
    const pairs = Object.entries(data[field] || {});
    const addPair = () => update(field, { ...data[field], '': '' });
    const updateKey = (oldKey, newKey) => {
      const updated = {};
      Object.entries(data[field] || {}).forEach(([k, v]) => { updated[k === oldKey ? newKey : k] = v; });
      update(field, updated);
    };
    const updateValue = (key, value) => update(field, { ...data[field], [key]: value });
    const removePair = (key) => {
      const updated = { ...data[field] };
      delete updated[key];
      update(field, updated);
    };

    return (
      <div className="mb-4">
        <div className="flex justify-between items-center mb-2">
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide">{label}</label>
          <button onClick={addPair} className="flex items-center gap-1 text-xs text-blue-600 hover:text-blue-800 transition-colors">
            <Plus size={12} /> Add
          </button>
        </div>
        <div className="space-y-2">
          {pairs.map(([key, value], idx) => (
            <div key={idx} className="flex gap-2 items-center">
              <input
                value={key}
                onChange={(e) => updateKey(key, e.target.value)}
                placeholder="Key"
                className="w-1/2 px-2 py-1.5 text-xs border border-gray-200 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-400"
              />
              <input
                value={value}
                onChange={(e) => updateValue(key, e.target.value)}
                placeholder="Value"
                className="w-1/2 px-2 py-1.5 text-xs border border-gray-200 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-400"
              />
              <button onClick={() => removePair(key)} className="text-red-400 hover:text-red-600 transition-colors flex-shrink-0">
                <Trash2 size={14} />
              </button>
            </div>
          ))}
          {pairs.length === 0 && <p className="text-xs text-gray-400 italic">No entries yet.</p>}
        </div>
      </div>
    );
  };

  const nodeColorMap = {
    startNode: 'bg-green-500',
    taskNode: 'bg-blue-500',
    approvalNode: 'bg-purple-500',
    automatedStepNode: 'bg-yellow-500',
    endNode: 'bg-red-500',
  };

  const nodeLabelMap = {
    startNode: 'Start Node',
    taskNode: 'Task Node',
    approvalNode: 'Approval Node',
    automatedStepNode: 'Automated Step',
    endNode: 'End Node',
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-100">
        <div className="flex items-center gap-2">
          <div className={`w-3 h-3 rounded-full ${nodeColorMap[type]}`} />
          <h2 className="font-bold text-gray-800 text-sm">{nodeLabelMap[type]}</h2>
        </div>
        <button onClick={handleClose} className="text-gray-400 hover:text-gray-600 transition-colors">
          <X size={16} />
        </button>
      </div>

      {/* Form body */}
      <div className="flex-1 overflow-y-auto p-4">
        {/* START NODE */}
        {type === 'startNode' && (
          <>
            <InputField label="Workflow Title" field="title" placeholder="e.g. Employee Onboarding" />
            <KeyValueField label="Metadata" field="metadata" />
          </>
        )}

        {/* TASK NODE */}
        {type === 'taskNode' && (
          <>
            <InputField label="Task Title" field="title" placeholder="e.g. Collect Documents" />
            <TextAreaField label="Description" field="description" placeholder="What does this task involve?" />
            <InputField label="Assignee" field="assignee" placeholder="e.g. HR Team" />
            <InputField label="Due Date" field="dueDate" type="date" />
            <KeyValueField label="Custom Fields" field="customFields" />
          </>
        )}

        {/* APPROVAL NODE */}
        {type === 'approvalNode' && (
          <>
            <InputField label="Step Title" field="title" placeholder="e.g. Manager Review" />
            <div className="mb-4">
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Approver Role</label>
              <select
                value={data.approverRole || 'Manager'}
                onChange={(e) => update('approverRole', e.target.value)}
                className="w-full px-3 py-2 text-sm bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option>Manager</option>
                <option>HRBP</option>
                <option>Director</option>
                <option>CEO</option>
              </select>
            </div>
            <InputField label="Auto-Approve Threshold" field="autoApproveThreshold" type="number" placeholder="e.g. 3 (days)" />
          </>
        )}

        {/* AUTOMATED STEP NODE */}
        {type === 'automatedStepNode' && (
          <>
            <InputField label="Step Title" field="title" placeholder="e.g. Send Welcome Email" />
            <div className="mb-4">
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Action</label>
              <select
                value={data.actionId || ''}
                onChange={(e) => update('actionId', e.target.value)}
                className="w-full px-3 py-2 text-sm bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">-- Select an action --</option>
                {automations.map((a) => (
                  <option key={a.id} value={a.id}>{a.label}</option>
                ))}
              </select>
            </div>
            {data.actionId && (
              <div className="mb-4 bg-blue-50 p-3 rounded-lg border border-blue-100">
                <p className="text-xs font-semibold text-blue-700 mb-2">Action Parameters</p>
                {(automations.find(a => a.id === data.actionId)?.params || []).map((param) => (
                  <div key={param} className="mb-2">
                    <label className="text-xs text-gray-500 block mb-0.5 capitalize">{param}</label>
                    <input
                      value={(data.actionParams || {})[param] || ''}
                      onChange={(e) => update('actionParams', { ...(data.actionParams || {}), [param]: e.target.value })}
                      placeholder={`Enter ${param}`}
                      className="w-full px-2 py-1.5 text-xs border border-blue-200 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-400 bg-white"
                    />
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {/* END NODE */}
        {type === 'endNode' && (
          <>
            <TextAreaField label="End Message" field="endMessage" placeholder="e.g. Workflow completed successfully." />
            <div className="mb-4">
              <label className="flex items-center gap-3 cursor-pointer">
                <div className="relative">
                  <input
                    type="checkbox"
                    className="sr-only"
                    checked={data.summaryFlag || false}
                    onChange={(e) => update('summaryFlag', e.target.checked)}
                  />
                  <div className={`w-10 h-5 rounded-full transition-colors ${data.summaryFlag ? 'bg-blue-500' : 'bg-gray-200'}`} />
                  <div className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform ${data.summaryFlag ? 'translate-x-5' : ''}`} />
                </div>
                <span className="text-sm font-medium text-gray-700">Generate Summary</span>
              </label>
              <p className="text-xs text-gray-400 mt-1 ml-14">Send a summary email when workflow ends.</p>
            </div>
          </>
        )}
      </div>

      {/* Footer - Delete */}
      <div className="p-4 border-t border-gray-100">
        <button
          onClick={handleDelete}
          className="w-full flex items-center justify-center gap-2 py-2 px-4 text-sm font-medium text-red-600 bg-red-50 hover:bg-red-100 border border-red-200 rounded-lg transition-colors"
        >
          <Trash2 size={14} />
          Delete Node
        </button>
      </div>
    </div>
  );
}
