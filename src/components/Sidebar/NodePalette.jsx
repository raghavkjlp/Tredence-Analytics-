import { Play, ClipboardList, CheckCircle, Zap, Square } from 'lucide-react';

const nodeTypes = [
  {
    type: 'startNode',
    label: 'Start Node',
    description: 'Workflow entry point',
    icon: Play,
    color: 'text-green-700 bg-green-50 border-green-200',
    dot: 'bg-green-500',
  },
  {
    type: 'taskNode',
    label: 'Task Node',
    description: 'Human task / action',
    icon: ClipboardList,
    color: 'text-blue-700 bg-blue-50 border-blue-200',
    dot: 'bg-blue-500',
  },
  {
    type: 'approvalNode',
    label: 'Approval Node',
    description: 'Manager / HR approval',
    icon: CheckCircle,
    color: 'text-purple-700 bg-purple-50 border-purple-200',
    dot: 'bg-purple-500',
  },
  {
    type: 'automatedStepNode',
    label: 'Automated Step',
    description: 'System-triggered action',
    icon: Zap,
    color: 'text-yellow-700 bg-yellow-50 border-yellow-200',
    dot: 'bg-yellow-500',
  },
  {
    type: 'endNode',
    label: 'End Node',
    description: 'Workflow completion',
    icon: Square,
    color: 'text-red-700 bg-red-50 border-red-200',
    dot: 'bg-red-500',
  },
];

export default function NodePalette() {
  const onDragStart = (event, nodeType) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div className="flex flex-col gap-2">
      <h2 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-1">Node Palette</h2>
      <p className="text-xs text-gray-400 mb-3">Drag nodes onto the canvas</p>
      {nodeTypes.map(({ type, label, description, icon: Icon, color, dot }) => (
        <div
          key={type}
          draggable
          onDragStart={(e) => onDragStart(e, type)}
          className={`flex items-center gap-3 p-3 rounded-lg border cursor-grab active:cursor-grabbing hover:shadow-md transition-all duration-200 select-none ${color}`}
        >
          <div className="flex-shrink-0">
            <Icon size={18} />
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-sm leading-tight">{label}</p>
            <p className="text-xs opacity-70 mt-0.5 leading-tight">{description}</p>
          </div>
          <div className={`w-2 h-2 rounded-full flex-shrink-0 ${dot}`} />
        </div>
      ))}

      <div className="mt-4 p-3 bg-gray-50 rounded-lg border border-gray-200 text-xs text-gray-500">
        <p className="font-semibold mb-1">💡 Tips</p>
        <ul className="space-y-1 list-disc list-inside">
          <li>Drag nodes to the canvas</li>
          <li>Connect handles to link nodes</li>
          <li>Click a node to configure it</li>
          <li>Press Delete to remove a node</li>
        </ul>
      </div>
    </div>
  );
}
