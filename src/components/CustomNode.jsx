import { memo } from 'react';
import { Handle, Position } from 'reactflow';

const CustomNode = memo(({ data, isConnectable }) => {
  const { label, value, type } = data;
  
  const displayValue = value !== undefined ? 
    JSON.stringify(value).slice(0, 30) + (JSON.stringify(value).length > 30 ? '...' : '') : 
    '';

  return (
    <div className={`px-4 py-2 shadow-lg rounded min-w-[100px] bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 node-${type} ${type === 'primitive' ? 'text-green-600 dark:text-green-400' : type === 'array' ? 'text-blue-600 dark:text-blue-400' : 'text-purple-600 dark:text-purple-400'}`}>
      <Handle
        type="target"
        position={Position.Top}
        isConnectable={isConnectable}
        className="!bg-gray-400 dark:!bg-gray-600"
      />
      
      <div className="font-medium">
        {label}
        {type === 'primitive' && ': '}
        {type === 'primitive' && (
          <span className="font-normal text-gray-600 dark:text-gray-400">
            {displayValue}
          </span>
        )}
      </div>

      <Handle
        type="source"
        position={Position.Bottom}
        isConnectable={isConnectable}
        className="!bg-gray-400 dark:!bg-gray-600"
      />
    </div>
  );
});

CustomNode.displayName = 'CustomNode';

export default CustomNode;