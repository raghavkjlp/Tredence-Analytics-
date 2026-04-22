# 🏢 HR Workflow Designer
### Tredence Analytics — Full Stack Engineering Internship Case Study

> A visual, drag-and-drop HR Workflow Builder built with **React + React Flow + Zustand**. HR admins can design, configure, and simulate internal HR processes like onboarding, leave approval, and document verification — all without writing a single line of code.

---

## 📸 Preview

| Empty Canvas | Sample Workflow | Simulation Result |
|---|---|---|
| Drag nodes from left sidebar | 5 connected nodes on canvas | Step-by-step execution log |

---

## 🚀 How to Run

### Prerequisites
Make sure you have the following installed:
- **Node.js** v18 or higher → [Download](https://nodejs.org/)
- **npm** v9 or higher (comes with Node.js)

### Step 1 — Navigate to the project folder
```bash
cd e:\fullstack\hr-workflow-designer-react
```

### Step 2 — Install dependencies
```bash
npm install
```

### Step 3 — Start the development server
```bash
npm run dev
```

### Step 4 — Open in browser
```
http://localhost:5173
```

That's it! The app will be running. ✅

---

## 📁 Project Structure

```
hr-workflow-designer-react/
│
├── public/                    # Static assets
├── src/
│   ├── api/
│   │   └── mockApi.js         # GET /automations + POST /simulate
│   │
│   ├── components/
│   │   ├── Canvas/
│   │   │   ├── WorkflowCanvas.jsx      # Main React Flow canvas
│   │   │   └── nodes/
│   │   │       ├── StartNode.jsx       # 🟢 Workflow entry point
│   │   │       ├── TaskNode.jsx        # 🔵 Human task node
│   │   │       ├── ApprovalNode.jsx    # 🟣 Approval step node
│   │   │       ├── AutomatedStepNode.jsx # 🟡 System-triggered node
│   │   │       └── EndNode.jsx         # 🔴 Workflow end node
│   │   │
│   │   ├── Sidebar/
│   │   │   ├── NodePalette.jsx         # Draggable node list (left panel)
│   │   │   └── NodeConfigPanel.jsx     # Dynamic config forms (right panel)
│   │   │
│   │   └── Sandbox/
│   │       └── SandboxPanel.jsx        # Simulation modal + execution logs
│   │
│   ├── store/
│   │   └── workflowStore.js   # Zustand global state (nodes, edges, selection)
│   │
│   ├── App.jsx                # Root layout — navbar + sidebars + canvas
│   ├── main.jsx               # React entry point
│   └── index.css              # Global styles (Tailwind CSS v4)
│
├── index.html                 # HTML template with Inter font
├── vite.config.js             # Vite config with Tailwind plugin
├── package.json               # Dependencies and scripts
└── README.md                  # This file
```

---

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| **React** | 19.x | UI framework |
| **Vite** | 8.x | Build tool & dev server |
| **@xyflow/react** (React Flow) | Latest | Drag-and-drop canvas |
| **Zustand** | Latest | Global state management |
| **Tailwind CSS** | v4 | Utility-first styling |
| **Lucide React** | Latest | Icon library |
| **uuid** | Latest | Unique node ID generation |

---

## ✨ Features

### 1. 🖥️ Drag & Drop Workflow Canvas
- Drag nodes from the **left sidebar** onto the canvas
- **Connect** nodes by dragging between their handles (dots on sides)
- **Move** nodes anywhere on the canvas
- Press **Delete** key to remove a selected node
- **MiniMap** (bottom-right) for bird's-eye view
- **Zoom In/Out** controls (bottom-left)

### 2. 🟢🔵🟣🟡🔴 5 Custom Node Types

| Node | Color | Purpose |
|---|---|---|
| **Start Node** | 🟢 Green | Entry point — Title + Metadata key-value pairs |
| **Task Node** | 🔵 Blue | Human task — Title, Description, Assignee, Due Date, Custom Fields |
| **Approval Node** | 🟣 Purple | Manager approval — Role (Manager/HRBP/Director/CEO), Auto-approve threshold |
| **Automated Step** | 🟡 Yellow | System action — Pick from mock API actions, set parameters dynamically |
| **End Node** | 🔴 Red | Workflow end — End message, Summary flag toggle |

### 3. 📝 Dynamic Node Configuration Panel (Right Sidebar)
- **Click any node** → right panel shows its editable form
- Forms change dynamically based on node type
- **Key-Value editors** for metadata and custom fields (add/remove pairs)
- **Delete Node** button removes node and all its connections
- Close button to deselect

### 4. 🧪 Sandbox / Simulation Panel
- Click **"Simulate"** button in top navbar
- Shows **workflow summary**: total nodes, connections, Start ✅, End ✅
- **Validation**: warns if Start or End node is missing
- Click **"Run Simulation"** → triggers mock API
- Shows **step-by-step execution log** with status:
  - ✅ Success (green)
  - ⚠️ Warning (yellow)
  - ❌ Error (red)

### 5. 🔌 Mock API Layer
```
GET  /automations  →  Returns available system actions
POST /simulate     →  Accepts workflow graph, returns execution log
```
Available automations:
- `send_email` — Send Email (params: to, subject, body)
- `generate_doc` — Generate Document (params: template, recipient)
- `update_db` — Update Employee Record (params: employeeId, field, value)
- `notify_slack` — Slack Notification (params: channel, message)

### 6. ⭐ Bonus Features
| Feature | How to Use |
|---|---|
| **Load Sample** | Click "📋 Load Sample" — loads a pre-built onboarding workflow |
| **Export JSON** | Click "⬇ Export" — downloads `workflow.json` to your computer |
| **Import JSON** | Click "⬆ Import" — loads a previously exported workflow file |
| **Reset Canvas** | Click "↺ Reset" — clears everything (asks for confirmation) |
| **Collapsible Sidebars** | Click the `<` `>` arrows to collapse/expand left or right panels |

---

## 💡 How to Use — Step by Step

### Option A: Quick Start with Sample
1. Click **"📋 Load Sample"** in the top navbar
2. A complete Employee Onboarding workflow appears on canvas
3. Click any node to configure it in the right panel
4. Click **"Simulate"** → **"Run Simulation"** to see execution logs

### Option B: Build Your Own Workflow
1. **Drag** a **Start Node** from the left panel onto the canvas
2. **Drag** a **Task Node** and drop it to the right of Start
3. **Connect** them: hover over the Start node's right handle (green dot) → drag to Task node's left handle
4. Add more nodes (Approval, Automated Step, End) and connect them
5. **Click each node** to configure it in the right panel
6. Click **"Simulate"** to test your workflow

---

## 🏗️ Architecture & Design Decisions

### State Management — Zustand
Chose **Zustand** over Redux because:
- Zero boilerplate — no actions, reducers, or providers needed
- React Flow's `applyNodeChanges` / `applyEdgeChanges` integrate cleanly
- Simple `set()` API is intuitive for a time-boxed prototype

### React Flow Integration
- Canvas state (nodes/edges) lives in Zustand store
- `onNodesChange`, `onEdgesChange`, `onConnect` are wired to store
- Node `data` object is the single source of truth for each node's form values

### Mock API Design
```js
// Simulates real async behavior with setTimeout delays
getAutomations()    // 500ms delay
simulateWorkflow()  // 1000ms delay — traverses graph & builds log
```
Easily swappable with real API calls by replacing the `setTimeout` with `fetch()`.

### Extensibility — Adding New Node Types
To add a new node type (e.g., `notificationNode`):
1. Create `src/components/Canvas/nodes/NotificationNode.jsx`
2. Add it to `nodeTypes` in `WorkflowCanvas.jsx`
3. Add a card to `NodePalette.jsx`
4. Add a form block in `NodeConfigPanel.jsx`
5. Add traversal logic in `mockApi.js` `simulateWorkflow()`

---

## 📦 Available Scripts

```bash
npm run dev      # Start development server at localhost:5173
npm run build    # Build production bundle to /dist
npm run preview  # Preview production build locally
npm run lint     # Run ESLint
```

---

## 🔮 What I Would Add With More Time

- **Undo/Redo** — using Zustand `temporal` middleware
- **Auto-layout** — using `dagre` or `elkjs` for automatic node positioning
- **Visual validation errors** — red border on nodes with missing required fields
- **Node templates** — save and reuse common workflow patterns
- **Multi-path branches** — parallel edges + merge nodes for complex flows
- **Backend persistence** — save workflows to PostgreSQL / Firestore
- **Authentication** — HR admin login with role-based access
- **Node version history** — track changes to each node over time

---

## 👤 Submission Info

- **GitHub Repo**: [Your GitHub Link Here]
- **Tech**: React (Vite), React Flow, Zustand, Tailwind CSS v4
- **Time taken**: ~4 hours
- **Case Study**: Tredence Analytics — Full Stack Engineering Internship 2025

---

> Built with ❤️ for the Tredence Analytics AI Agentic Platform Team
