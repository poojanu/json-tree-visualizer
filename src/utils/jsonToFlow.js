let idCounter = 1;

// Recursive function to build nodes & edges
export function buildFlowTree(data, parentId = null, parentKey = "root", x = 0, y = 0) {
  const nodes = [];
  const edges = [];

  const nodeId = String(idCounter++);
  const label = Array.isArray(data)
    ? `${parentKey} [Array]`
    : typeof data === "object" && data !== null
    ? `${parentKey} {Object}`
    : `${parentKey}: ${data}`;

  nodes.push({
    id: nodeId,
    data: { label },
    position: { x, y },
    style: {
      background:
        typeof data === "object"
          ? Array.isArray(data)
            ? "#86efac" // green for arrays
            : "#93c5fd" // blue for objects
          : "#fcd34d", // yellow for primitive values
      color: "#000",
      borderRadius: 8,
      padding: 5,
      fontSize: 12,
    },
  });

  if (parentId) {
    edges.push({ id: `${parentId}-${nodeId}`, source: parentId, target: nodeId });
  }

  if (typeof data === "object" && data !== null) {
    const keys = Object.keys(data);
    keys.forEach((key, index) => {
      const childY = y + 100;
      const childX = x + index * 200 - (keys.length * 100);
      const child = buildFlowTree(data[key], nodeId, key, childX, childY);
      nodes.push(...child.nodes);
      edges.push(...child.edges);
    });
  }

  return { nodes, edges };
}

