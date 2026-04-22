/**
 * Mock API layer for HR Workflow Designer
 */

const mockAutomations = [
  { id: "send_email", label: "Send Email", params: ["to", "subject", "body"] },
  { id: "generate_doc", label: "Generate Document", params: ["template", "recipient"] },
  { id: "update_db", label: "Update Employee Record", params: ["employeeId", "field", "value"] },
  { id: "notify_slack", label: "Slack Notification", params: ["channel", "message"] },
];

export const getAutomations = async () => {
  // Simulate network delay
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockAutomations);
    }, 500);
  });
};

export const simulateWorkflow = async (nodes, edges) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      try {
        const startNode = nodes.find((n) => n.type === 'startNode');
        if (!startNode) {
          throw new Error("Workflow must have a Start Node.");
        }

        const endNodes = nodes.filter((n) => n.type === 'endNode');
        if (endNodes.length === 0) {
          throw new Error("Workflow must have at least one End Node.");
        }

        const logs = [];
        let currentNodeId = startNode.id;
        let step = 1;

        // Traverse the graph
        const visited = new Set();
        
        while (currentNodeId) {
          if (visited.has(currentNodeId)) {
             logs.push({ step: step++, nodeId: currentNodeId, message: "Error: Cycle detected in workflow.", status: 'error' });
             break;
          }
          visited.add(currentNodeId);

          const node = nodes.find((n) => n.id === currentNodeId);
          if (!node) {
            logs.push({ step: step++, nodeId: currentNodeId, message: `Error: Node not found.`, status: 'error' });
            break;
          }

          // Process node based on type
          switch (node.type) {
            case 'startNode':
              logs.push({ step: step++, nodeId: node.id, message: `Workflow Started: ${node.data.title || 'Start'}`, status: 'success' });
              break;
            case 'taskNode':
              logs.push({ step: step++, nodeId: node.id, message: `Task Created: ${node.data.title} (Assignee: ${node.data.assignee || 'Unassigned'})`, status: 'success' });
              break;
            case 'approvalNode':
              logs.push({ step: step++, nodeId: node.id, message: `Pending Approval from: ${node.data.approverRole || 'Manager'}`, status: 'success' });
              // Mock approval logic (always approves for now)
              logs.push({ step: step++, nodeId: node.id, message: `Approved by ${node.data.approverRole || 'Manager'}`, status: 'success' });
              break;
            case 'automatedStepNode':
              logs.push({ step: step++, nodeId: node.id, message: `Executing Automation: ${node.data.actionId || 'Unknown'}`, status: 'success' });
              break;
            case 'endNode':
              logs.push({ step: step++, nodeId: node.id, message: `Workflow Ended: ${node.data.endMessage || 'Completed successfully'}`, status: 'success' });
              if (node.data.summaryFlag) {
                 logs.push({ step: step++, nodeId: node.id, message: `Summary generated and sent.`, status: 'success' });
              }
              break;
            default:
              logs.push({ step: step++, nodeId: node.id, message: `Unknown node type processed.`, status: 'warning' });
          }

          // Find next node
          if (node.type === 'endNode') {
            currentNodeId = null; // Workflow ends here
          } else {
            const outgoingEdges = edges.filter((e) => e.source === currentNodeId);
            if (outgoingEdges.length === 0) {
              logs.push({ step: step++, nodeId: node.id, message: `Warning: Node has no outgoing connections but is not an End Node. Workflow stopped.`, status: 'warning' });
              currentNodeId = null;
            } else if (outgoingEdges.length > 1) {
              logs.push({ step: step++, nodeId: node.id, message: `Warning: Multiple outgoing edges not fully supported in this simple simulation. Following first path.`, status: 'warning' });
              currentNodeId = outgoingEdges[0].target;
            } else {
              currentNodeId = outgoingEdges[0].target;
            }
          }
        }

        resolve({ success: true, logs });

      } catch (error) {
        resolve({ success: false, error: error.message, logs: [] });
      }
    }, 1000); // 1s simulation delay
  });
};
