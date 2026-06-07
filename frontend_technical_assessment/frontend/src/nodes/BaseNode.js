// BaseNode.js - A unified container for React Flow nodes

import React from 'react';
import { Handle, Position } from 'reactflow';
import { useStore } from '../store';

const deleteSelector = (state) => state.deleteNode;

export const BaseNode = ({
  id,
  title,
  icon,
  themeColor = '#4f46e5', // default Indigo color
  inputs = [],
  outputs = [],
  children,
}) => {
  const deleteNode = useStore(deleteSelector);

  const handleDelete = () => {
    deleteNode(id);
  };

  return (
    <div className="custom-flow-node" style={{ '--node-theme-color': themeColor, borderColor: themeColor }}>
      {/* Node Header */}
      <div className="node-header" style={{ borderBottom: `1px solid ${themeColor}22` }}>
        <div className="node-title-group">
          <span className="node-icon" style={{ color: themeColor }}>{icon}</span>
          <span className="node-title">{title}</span>
        </div>
        <button onClick={handleDelete} className="node-delete-btn" aria-label="Delete Node">
          <svg fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" width="10" height="10">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* Target Handles (Inputs) on the Left */}
      {inputs.map((input, idx) => {
        const topPercent = input.top !== undefined 
          ? input.top 
          : `${((idx + 1) * 100) / (inputs.length + 1)}%`;
        
        return (
          <div key={input.id || idx} className="handle-container input-handle-container" style={{ top: topPercent }}>
            <Handle
              type="target"
              position={input.position || Position.Left}
              id={input.id}
              className="react-flow-handle"
              style={{ backgroundColor: themeColor, ...input.style }}
            />
            {input.label && <span className="handle-label input-handle-label">{input.label}</span>}
          </div>
        );
      })}

      {/* Node Content / Children */}
      <div className="node-body">
        {children}
      </div>

      {/* Source Handles (Outputs) on the Right */}
      {outputs.map((output, idx) => {
        const topPercent = output.top !== undefined 
          ? output.top 
          : `${((idx + 1) * 100) / (outputs.length + 1)}%`;

        return (
          <div key={output.id || idx} className="handle-container output-handle-container" style={{ top: topPercent }}>
            <Handle
              type="source"
              position={output.position || Position.Right}
              id={output.id}
              className="react-flow-handle"
              style={{ backgroundColor: themeColor, ...output.style }}
            />
            {output.label && <span className="handle-label output-handle-label">{output.label}</span>}
          </div>
        );
      })}
    </div>
  );
};
