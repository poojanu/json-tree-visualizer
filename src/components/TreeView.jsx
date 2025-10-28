import { useEffect } from "react";
import ReactFlow, {
  MiniMap,
  Controls,
  Background,
  useReactFlow,
  ReactFlowProvider,
} from "reactflow";
import "reactflow/dist/style.css";

function TreeContent({ nodes, edges, focusId }) {
  const reactFlowInstance = useReactFlow();

  // Auto center on matched node
  useEffect(() => {
    if (!focusId || !reactFlowInstance) return;

    const node = nodes.find((n) => n.id === focusId);
    if (node) {
      const x = node.position.x + 100;
      const y = node.position.y + 50;
      const zoom = 1.5;

      reactFlowInstance.setCenter(x, y, {
        zoom,
        duration: 800,
      });
    }
  }, [focusId, nodes, reactFlowInstance]);

  return (
    <ReactFlow nodes={nodes} edges={edges} fitView>
      <MiniMap />
      <Controls />
      <Background />
    </ReactFlow>
  );
}

function TreeView({ nodes, edges, focusId }) {
  return (
    <div style={{ width: "100%", height: "100%" }}>
      <ReactFlowProvider>
        <TreeContent nodes={nodes} edges={edges} focusId={focusId} />
      </ReactFlowProvider>
    </div>
  );
}

export default TreeView;
