// outputNode.js

import React, { useState } from 'react';
import { BaseNode } from './BaseNode';
import { useStore } from '../store';

const updateFieldSelector = (state) => state.updateNodeField;

export const OutputNode = ({ id, data }) => {
  const updateNodeField = useStore(updateFieldSelector);

  const [name, setName] = useState(data?.outputName || id.replace('customOutput-', 'output_'));
  const [type, setType] = useState(data?.outputType || 'Text');

  const handleNameChange = (e) => {
    const value = e.target.value;
    setName(value);
    updateNodeField(id, 'outputName', value);
  };

  const handleTypeChange = (e) => {
    const value = e.target.value;
    setType(value);
    updateNodeField(id, 'outputType', value);
  };

  return (
    <BaseNode
      id={id}
      title="Output"
      themeColor="#ea580c" // Orange
      icon={
        <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" width="16" height="16">
          <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
        </svg>
      }
      inputs={[{ id: `${id}-value`, label: 'Value' }]}
    >
      <div className="node-control-group">
        <label className="node-label">
          Name
          <input
            type="text"
            className="node-input"
            value={name}
            onChange={handleNameChange}
          />
        </label>
        <label className="node-label">
          Type
          <select className="node-select" value={type} onChange={handleTypeChange}>
            <option value="Text">Text</option>
            <option value="File">Image</option>
          </select>
        </label>
      </div>
    </BaseNode>
  );
};
