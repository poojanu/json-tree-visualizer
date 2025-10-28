import { useState } from "react";
import TreeView from "./components/TreeView";
import { buildFlowTree } from "./utils/jsonToFlow";

function App() {
  const [jsonInput, setJsonInput] = useState("");
  const [error, setError] = useState("");
  const [nodes, setNodes] = useState([]);
  const [edges, setEdges] = useState([]);
  const [searchPath, setSearchPath] = useState("");
  const [searchMessage, setSearchMessage] = useState("");
  const [focusId, setFocusId] = useState(null); // for auto-zoom

  const handleVisualize = () => {
    try {
      const parsed = JSON.parse(jsonInput);
      setError("");
      const { nodes, edges } = buildFlowTree(parsed);
      setNodes(nodes);
      setEdges(edges);
      setSearchMessage("");
      setFocusId(null);
    } catch (e) {
      setError("❌ Invalid JSON: " + e.message);
    }
  };

  const handleClear = () => {
    setJsonInput("");
    setNodes([]);
    setEdges([]);
    setError("");
    setSearchMessage("");
    setFocusId(null);
  };

  const handleSearch = () => {
    if (!searchPath.trim()) return;

    // highlight matching nodes
    const updatedNodes = nodes.map((node) => {
      if (node.data.label.toLowerCase().includes(searchPath.trim().toLowerCase())) {
        return {
          ...node,
          style: {
            ...node.style,
            border: "3px solid #ec4899",
            boxShadow: "0 0 15px rgba(236,72,153,0.7)",
          },
        };
      } else {
        return { ...node, style: { ...node.style, border: "none", boxShadow: "none" } };
      }
    });

    const matchedNode = updatedNodes.find((node) =>
      node.data.label.toLowerCase().includes(searchPath.trim().toLowerCase())
    );

    setNodes(updatedNodes);
    setFocusId(matchedNode ? matchedNode.id : null); // zoom to match
    setSearchMessage(matchedNode ? "✅ Match found!" : "❌ No match found.");
  };

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col items-center justify-start py-10 px-4 text-white">
      {/* Title */}
      <h1 className="text-4xl font-bold mb-8 text-center text-indigo-400 drop-shadow-[0_0_10px_rgba(99,102,241,0.7)]">
        JSON Tree Visualizer
      </h1>

      {/* JSON Input Area */}
      <div className="w-full max-w-3xl flex flex-col items-center mb-6">
        <textarea
          className="w-[600px] h-[300px] bg-gray-800 text-white border border-gray-700 rounded-2xl p-5 font-mono text-base 
          focus:outline-none focus:ring-4 focus:ring-indigo-500 shadow-[0_0_20px_rgba(99,102,241,0.4)] 
          hover:shadow-[0_0_25px_rgba(99,102,241,0.6)] transition-all duration-300 ease-in-out resize-none"
          placeholder="Paste your JSON here..."
          value={jsonInput}
          onChange={(e) => setJsonInput(e.target.value)}
        />
      </div>

      {/* Buttons */}
      <div className="flex items-center justify-center gap-6 mb-6">
        <button
          onClick={handleVisualize}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-2xl font-semibold 
          shadow-[0_0_10px_rgba(99,102,241,0.4)] hover:shadow-[0_0_25px_rgba(99,102,241,0.7)] 
          transition-all duration-300 ease-in-out transform hover:scale-105"
        >
          Visualize
        </button>
        <button
          onClick={handleClear}
          className="bg-gray-600 hover:bg-gray-700 text-white px-8 py-3 rounded-2xl font-semibold 
          shadow-[0_0_10px_rgba(156,163,175,0.4)] hover:shadow-[0_0_25px_rgba(156,163,175,0.7)] 
          transition-all duration-300 ease-in-out transform hover:scale-105"
        >
          Clear
        </button>
      </div>

      {error && <p className="text-red-400 mb-4">{error}</p>}

      {/* Search Box */}
      {nodes.length > 0 && (
        <div className="flex flex-col items-center w-full max-w-lg mb-6">
          <div className="flex flex-col items-center gap-4 w-[400px]">
            <input
              type="text"
              className="w-[300px] h-[50px] bg-gray-800 text-white border border-gray-700 rounded-2xl p-4 text-center text-base font-medium 
              focus:outline-none focus:ring-4 focus:ring-pink-500 shadow-[0_0_20px_rgba(236,72,153,0.4)] 
              hover:shadow-[0_0_25px_rgba(236,72,153,0.6)] transition-all duration-300 ease-in-out"
              placeholder="Enter JSON path (e.g., $.user.name)"
              value={searchPath}
              onChange={(e) => setSearchPath(e.target.value)}
            />
            <button
              onClick={handleSearch}
              className="w-[150px] h-[45px] bg-pink-500 hover:bg-pink-600 text-white rounded-2xl font-semibold 
              shadow-[0_0_10px_rgba(236,72,153,0.4)] hover:shadow-[0_0_25px_rgba(236,72,153,0.7)] 
              transition-all duration-300 ease-in-out transform hover:scale-105"
            >
              Search
            </button>
          </div>

          {searchMessage && (
            <p
              className={`mt-3 text-sm ${
                searchMessage.includes("✅") ? "text-green-400" : "text-red-400"
              }`}
            >
              {searchMessage}
            </p>
          )}
        </div>
      )}

      {/* Visualization area */}
      {nodes.length > 0 && (
        <div className="w-full max-w-6xl h-[600px] bg-gray-800 rounded-2xl border border-gray-700 shadow-lg">
          <TreeView nodes={nodes} edges={edges} focusId={focusId} />
        </div>
      )}
    </div>
  );
}

export default App;
