import { Handle, Position } from '@xyflow/react';
import { Play } from 'lucide-react';

export default function StartNode({ data, selected }) {
  return (
    <div className={`custom-node ${selected ? 'custom-node-selected' : ''}`}>
      <div className="custom-node-header bg-green-50 border-b border-green-100">
        <div className="flex items-center gap-2 text-green-700 font-semibold">
          <Play size={16} />
          <span>{data.title || 'Start'}</span>
        </div>
      </div>
      <div className="custom-node-body text-sm text-gray-600">
        <p>Entry point of the workflow.</p>
        {data.metadata && Object.keys(data.metadata).length > 0 && (
          <div className="mt-2 pt-2 border-t border-gray-100">
            <p className="text-xs font-semibold text-gray-500 mb-1">Metadata:</p>
            {Object.entries(data.metadata).map(([key, value]) => (
              <div key={key} className="flex justify-between text-xs">
                <span className="font-medium">{key}:</span>
                <span>{value}</span>
              </div>
            ))}
          </div>
        )}
      </div>
      <Handle type="source" position={Position.Right} className="w-3 h-3 bg-green-500" />
    </div>
  );
}
