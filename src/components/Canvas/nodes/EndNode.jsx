import { Handle, Position } from '@xyflow/react';
import { Square } from 'lucide-react';

export default function EndNode({ data, selected }) {
  return (
    <div className={`custom-node ${selected ? 'custom-node-selected' : ''}`}>
      <Handle type="target" position={Position.Left} className="w-3 h-3 bg-red-500" />
      <div className="custom-node-header bg-red-50 border-b border-red-100">
        <div className="flex items-center gap-2 text-red-700 font-semibold">
          <Square size={16} />
          <span>Workflow End</span>
        </div>
      </div>
      <div className="custom-node-body text-sm text-gray-700">
        <p className="italic text-gray-500 mb-2">{data.endMessage || 'Workflow completed.'}</p>
        {data.summaryFlag && (
          <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-100 text-blue-800">
            Summary Required
          </span>
        )}
      </div>
    </div>
  );
}
