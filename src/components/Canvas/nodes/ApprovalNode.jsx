import { Handle, Position } from '@xyflow/react';
import { CheckCircle } from 'lucide-react';

export default function ApprovalNode({ data, selected }) {
  return (
    <div className={`custom-node ${selected ? 'custom-node-selected' : ''}`}>
      <Handle type="target" position={Position.Left} className="w-3 h-3 bg-purple-500" />
      <div className="custom-node-header bg-purple-50 border-b border-purple-100">
        <div className="flex items-center gap-2 text-purple-700 font-semibold">
          <CheckCircle size={16} />
          <span>{data.title || 'Approval Step'}</span>
        </div>
      </div>
      <div className="custom-node-body text-sm text-gray-700">
        <div className="bg-gray-50 p-2 rounded border border-gray-100">
          <span className="text-xs font-semibold text-gray-500 block mb-1">Approver Role:</span>
          <span>{data.approverRole || 'Manager'}</span>
        </div>
        {data.autoApproveThreshold && (
          <div className="mt-2 text-xs text-gray-500">
            Auto-approve below: {data.autoApproveThreshold}
          </div>
        )}
      </div>
      <Handle type="source" position={Position.Right} className="w-3 h-3 bg-purple-500" />
    </div>
  );
}
