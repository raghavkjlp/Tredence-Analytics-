import { Handle, Position } from '@xyflow/react';
import { Zap, Settings } from 'lucide-react';

export default function AutomatedStepNode({ data, selected }) {
  return (
    <div className={`custom-node ${selected ? 'custom-node-selected' : ''}`}>
      <Handle type="target" position={Position.Left} className="w-3 h-3 bg-yellow-500" />
      <div className="custom-node-header bg-yellow-50 border-b border-yellow-100">
        <div className="flex items-center gap-2 text-yellow-700 font-semibold">
          <Zap size={16} />
          <span>{data.title || 'Automated Action'}</span>
        </div>
      </div>
      <div className="custom-node-body text-sm text-gray-700">
        <div className="flex items-center gap-2 bg-gray-50 p-2 rounded border border-gray-100">
          <Settings size={14} className="text-gray-400" />
          <span className="font-medium text-gray-800">{data.actionId || 'Not Configured'}</span>
        </div>
        {data.actionParams && Object.keys(data.actionParams).length > 0 && (
          <div className="mt-2 pt-2 border-t border-gray-100">
            {Object.entries(data.actionParams).map(([key, value]) => (
              <div key={key} className="flex justify-between text-xs mb-1">
                <span className="text-gray-500">{key}:</span>
                <span className="truncate max-w-[120px] ml-2" title={value}>{value}</span>
              </div>
            ))}
          </div>
        )}
      </div>
      <Handle type="source" position={Position.Right} className="w-3 h-3 bg-yellow-500" />
    </div>
  );
}
