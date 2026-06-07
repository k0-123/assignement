// inputNode.js

import React, { useState } from 'react';
import { BaseNode } from './BaseNode';
import { useStore } from '../store';

const updateFieldSelector = (state) => state.updateNodeField;

export const InputNode = ({ id, data }) => {
  const updateNodeField = useStore(updateFieldSelector);

  const [name, setName] = useState(data?.inputName || id.replace('customInput-', 'input_'));
  const [type, setType] = useState(data?.inputType || 'Text');

  const handleNameChange = (e) => {
    const value = e.target.value;
    setName(value);
    updateNodeField(id, 'inputName', value);
  };

  const handleTypeChange = (e) => {
    const value = e.target.value;
    setType(value);
    updateNodeField(id, 'inputType', value);
  };

  return (
    <BaseNode
      id={id}
      title="Input"
      themeColor="#3b82f6" // Blue
      icon={
        <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" width="16" height="16">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15M12 9l-3 3m0 0 3 3m-3-3h12.75" />
        </svg>
      }
      outputs={[{ id: `${id}-value`, label: 'Value' }]}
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
            <option value="File">File</option>
          </select>
        </label>
      </div>
    </BaseNode>
  );
};
