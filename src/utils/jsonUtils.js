export const jsonToNodesEdges = (
  json,
  parentId,
  path = '$',
) => {
  const nodes = [];
  const edges = [];
  let currentId = path;

  const getValue = (value) => {
    if (value === null) return 'primitive';
    if (Array.isArray(value)) return 'array';
    if (typeof value === 'object') return 'object';
    return 'primitive';
  };

  const type = getValue(json);
  
  // Create current node
  nodes.push({
    id: currentId,
    type: 'customNode',
    position: { x: 0, y: 0 }, // Initial position, will be set by layout
    data: {
      label: parentId ? path.split('.').pop() : 'root',
      value: type === 'primitive' ? json : undefined,
      type,
      path,
    },
  });

  // Create edge from parent if it exists
  if (parentId) {
    edges.push({
      id: `${parentId}-${currentId}`,
      source: parentId,
      target: currentId,
    });
  }

  // Process children
  if (type === 'object') {
    Object.entries(json).forEach(([key, value]) => {
      const childPath = `${path}.${key}`;
      const { nodes: childNodes, edges: childEdges } = jsonToNodesEdges(
        value,
        currentId,
        childPath,
      );
      nodes.push(...childNodes);
      edges.push(...childEdges);
    });
  } else if (type === 'array') {
    json.forEach((value, index) => {
      const childPath = `${path}[${index}]`;
      const { nodes: childNodes, edges: childEdges } = jsonToNodesEdges(
        value,
        currentId,
        childPath,
      );
      nodes.push(...childNodes);
      edges.push(...childEdges);
    });
  }

  return { nodes, edges };
};

export const findNodesByJsonPath = (path, nodes) => {
  // Convert the path to a regex pattern
  const pattern = path
    .replace(/\./g, '\\.')  // Escape dots
    .replace(/\[(\d+)\]/g, '\\[$1\\]')  // Escape array indices
    .replace(/\$/g, '\\$'); // Escape dollar sign

  const regex = new RegExp(`^${pattern}$`);
  return nodes.filter(node => regex.test(node.data.path));
};

export const isValidJson = (json) => {
  try {
    JSON.parse(json);
    return true;
  } catch {
    return false;
  }
};