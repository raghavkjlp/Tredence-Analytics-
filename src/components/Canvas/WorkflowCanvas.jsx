import { useCallback, useRef } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  BackgroundVariant,
  ConnectionMode,
  MarkerType,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { v4 as uuidv4 } from 'uuid';
import { useWorkflowStore } from '../../store/workflowStore';
import StartNode from './nodes/StartNode';
import TaskNode from './nodes/TaskNode';
import ApprovalNode from './nodes/ApprovalNode';
import AutomatedStepNode from './nodes/AutomatedStepNode';
import EndNode from './nodes/EndNode';

const nodeTypes = {
  startNode: StartNode,
  taskNode: TaskNode,
  approvalNode: ApprovalNode,
  automatedStepNode: AutomatedStepNode,
  endNode: EndNode,
};

const defaultEdgeOptions = {
  animated: true,
  markerEnd: { type: MarkerType.ArrowClosed },
  style: { stroke: '#94a3b8', strokeWidth: 2 },
};

const defaultNodeData = {
  startNode: { title: 'Start', metadata: {} },
  taskNode: { title: 'New Task', description: '', assignee: '', dueDate: '', customFields: {} },
  approvalNode: { title: 'Approval Step', approverRole: 'Manager', autoApproveThreshold: '' },
  automatedStepNode: { title: 'Automated Action', actionId: '', actionParams: {} },
  endNode: { endMessage: 'Workflow completed.', summaryFlag: false },
};

export default function WorkflowCanvas() {
  const reactFlowWrapper = useRef(null);
  const { nodes, edges, onNodesChange, onEdgesChange, onConnect, addNode, setSelectedNode } = useWorkflowStore();

  const onDragOver = useCallback((event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event) => {
      event.preventDefault();
      const type = event.dataTransfer.getData('application/reactflow');
      if (!type) return;

      const reactFlowBounds = reactFlowWrapper.current.getBoundingClientRect();
      const position = {
        x: event.clientX - reactFlowBounds.left - 125,
        y: event.clientY - reactFlowBounds.top - 40,
      };

      const newNode = {
        id: uuidv4(),
        type,
        position,
        data: { ...(defaultNodeData[type] || {}) },
      };

      addNode(newNode);
    },
    [addNode]
  );

  const onNodeClick = useCallback(
    (_, node) => {
      setSelectedNode(node);
    },
    [setSelectedNode]
  );

  const onPaneClick = useCallback(() => {
    setSelectedNode(null);
  }, [setSelectedNode]);

  return (
    <div ref={reactFlowWrapper} className="w-full h-full">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onDrop={onDrop}
        onDragOver={onDragOver}
        onNodeClick={onNodeClick}
        onPaneClick={onPaneClick}
        nodeTypes={nodeTypes}
        defaultEdgeOptions={defaultEdgeOptions}
        connectionMode={ConnectionMode.Loose}
        fitView
        deleteKeyCode="Delete"
        className="bg-slate-50"
      >
        <Background variant={BackgroundVariant.Dots} gap={20} size={1} color="#cbd5e1" />
        <Controls className="bg-white border border-gray-200 shadow-md rounded-lg" />
        <MiniMap
          nodeColor={(node) => {
            switch (node.type) {
              case 'startNode': return '#22c55e';
              case 'taskNode': return '#3b82f6';
              case 'approvalNode': return '#a855f7';
              case 'automatedStepNode': return '#f59e0b';
              case 'endNode': return '#ef4444';
              default: return '#94a3b8';
            }
          }}
          className="bg-white border border-gray-200 shadow-md rounded-lg"
        />
      </ReactFlow>
    </div>
  );
}
