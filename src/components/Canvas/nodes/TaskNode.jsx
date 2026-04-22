import { Handle, Position } from '@xyflow/react';
import { ClipboardList, Calendar, User } from 'lucide-react';

export default function TaskNode({ data, selected }) {
  return (
    <div className={`custom-node ${selected ? 'custom-node-selected' : ''}`}>
      <Handle type="target" position={Position.Left} className="w-3 h-3 bg-blue-500" />
      <div className="custom-node-header bg-blue-50 border-b border-blue-100">
        <div className="flex items-center gap-2 text-blue-700 font-semibold">
          <ClipboardList size={16} />
          <span>{data.title || 'Human Task'}</span>
        </div>
      </div>
      <div className="custom-node-body text-sm text-gray-700 space-y-2">
        {data.description && <p className="text-xs text-gray-500">{data.description}</p>}
        <div className="flex items-center gap-2">
          <User size={14} className="text-gray-400" />
          <span>{data.assignee || 'Unassigned'}</span>
        </div>
        {data.dueDate && (
          <div className="flex items-center gap-2 text-xs text-orange-600">
            <Calendar size={14} />
            <span>Due: {data.dueDate}</span>
          </div>
        )}
      </div>
      <Handle type="source" position={Position.Right} className="w-3 h-3 bg-blue-500" />
    </div>
  );
}
