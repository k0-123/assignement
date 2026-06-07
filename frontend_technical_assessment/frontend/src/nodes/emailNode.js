// emailNode.js

import React, { useState } from 'react';
import { BaseNode } from './BaseNode';
import { useStore } from '../store';

const updateFieldSelector = (state) => state.updateNodeField;

export const EmailNode = ({ id, data }) => {
  const updateNodeField = useStore(updateFieldSelector);

  const [senderName, setSenderName] = useState(data?.senderName || 'Auto Sender');
  const [bodyFormat, setBodyFormat] = useState(data?.bodyFormat || 'HTML');

  const handleSenderChange = (e) => {
    const value = e.target.value;
    setSenderName(value);
    updateNodeField(id, 'senderName', value);
  };

  const handleFormatChange = (e) => {
    const value = e.target.value;
    setBodyFormat(value);
    updateNodeField(id, 'bodyFormat', value);
  };

  return (
    <BaseNode
      id={id}
      title="Email"
      themeColor="#f59e0b" // Amber
      icon={
        <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" width="16" height="16">
          <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
        </svg>
      }
      inputs={[
        { id: `${id}-to`, label: 'To' },
        { id: `${id}-subject`, label: 'Subject' },
        { id: `${id}-body`, label: 'Body' },
      ]}
      outputs={[{ id: `${id}-status`, label: 'Status' }]}
    >
      <div className="node-control-group">
        <label className="node-label">
          Sender Name
          <input
            type="text"
            className="node-input"
            value={senderName}
            onChange={handleSenderChange}
          />
        </label>
        <label className="node-label">
          Body Format
          <select className="node-select" value={bodyFormat} onChange={handleFormatChange}>
            <option value="HTML">HTML Email</option>
            <option value="Plain">Plain Text</option>
          </select>
        </label>
      </div>
    </BaseNode>
  );
};
