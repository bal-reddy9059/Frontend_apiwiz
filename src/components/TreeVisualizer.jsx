import { useEffect, useCallback } from 'react';
import ReactFlow, {
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  BackgroundVariant,
} from 'reactflow';
import dagre from 'dagre';
import 'reactflow/dist/style.css';

import CustomNode from './CustomNode';
import { jsonToNodesEdges, findNodesByJsonPath } from '../utils/jsonUtils';

const nodeWidth = 150;
const nodeHeight = 50;

const nodeTypes = {
  customNode: CustomNode,
};

const getLayoutedElements = (nodes, edges) => {
  const dagreGraph = new dagre.graphlib.Graph();
  dagreGraph.setDefaultEdgeLabel(() => ({}));
  dagreGraph.setGraph({ rankdir: 'TB' });

  nodes.forEach((node) => {
    dagreGraph.setNode(node.id, { width: nodeWidth, height: nodeHeight });
  });

  edges.forEach((edge) => {
    dagreGraph.setEdge(edge.source, edge.target);
  });

  dagre.layout(dagreGraph);

  const layoutedNodes = nodes.map((node) => {
    const nodeWithPosition = dagreGraph.node(node.id);
    return {
      ...node,
      position: {
        x: nodeWithPosition.x - nodeWidth / 2,
        y: nodeWithPosition.y - nodeHeight / 2,
      },
    };
  });

  return { nodes: layoutedNodes, edges };
};

const TreeVisualizer = ({ jsonData, searchQuery, isDarkMode }) => {
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);

  // Parse JSON and create nodes/edges
  useEffect(() => {
    try {
      const parsedJson = JSON.parse(jsonData);
      const elements = jsonToNodesEdges(parsedJson);
      const { nodes: layoutedNodes, edges: layoutedEdges } = getLayoutedElements(
        elements.nodes,
        elements.edges,
      );

      setNodes(layoutedNodes);
      setEdges(layoutedEdges);
    } catch (error) {
      console.error('Error parsing JSON:', error);
    }
  }, [jsonData]);

  // Handle search - Memoized update function
  const updateNodesWithSearch = useCallback((currentNodes, query) => {
    if (!query) {
      return currentNodes.map((node) => ({ ...node, className: undefined }));
    }

    const matchedNodes = findNodesByJsonPath(query, currentNodes);
    return currentNodes.map((node) => ({
      ...node,
      className: matchedNodes.some((n) => n.id === node.id)
        ? 'matched'
        : undefined,
    }));
  }, []);

  // Apply search effect
  useEffect(() => {
    setNodes((currentNodes) => updateNodesWithSearch(currentNodes, searchQuery));
  }, [searchQuery, updateNodesWithSearch, setNodes]);

  return (
    <div className="h-full w-full">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        nodeTypes={nodeTypes}
        fitView
        className={isDarkMode ? 'dark' : ''}
      >
        <Background 
          variant={BackgroundVariant.Dots} 
          gap={12} 
          size={1}
          className="bg-gray-50 dark:bg-gray-900"
        />
        <Controls className="dark:bg-gray-800 dark:text-white" />
      </ReactFlow>
    </div>
  );
};

export default TreeVisualizer;