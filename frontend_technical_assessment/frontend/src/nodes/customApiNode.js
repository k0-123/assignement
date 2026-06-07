// customApiNode.js

import React, { useState } from 'react';
import { BaseNode } from './BaseNode';
import { useStore } from '../store';

const updateFieldSelector = (state) => state.updateNodeField;

export const CustomApiNode = ({ id, data }) => {
  const updateNodeField = useStore(updateFieldSelector);

  const [method, setMethod] = useState(data?.method || 'POST');
  const [headers, setHeaders] = useState(data?.headers || '{"Content-Type": "application/json"}');

  const handleMethodChange = (e) => {
    const value = e.target.value;
    setMethod(value);
    updateNodeField(id, 'method', value);
  };

  const handleHeadersChange = (e) => {
    const value = e.target.value;
    setHeaders(value);
    updateNodeField(id, 'headers', value);
  };

  return (
    <BaseNode
      id={id}
      title="API Request"
      themeColor="#a855f7" // Purple
      icon={
        <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" width="16" height="16">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-.778.099-1.533.284-2.253m0 0A17.919 17.919 0 0 0 12 10.5c3.162 0 6.133.815 8.716 2.247" />
        </svg>
      }
      inputs={[
        { id: `${id}-urlInput`, label: 'URL' },
        { id: `${id}-payload`, label: 'Payload' },
      ]}
      outputs={[{ id: `${id}-response`, label: 'Response' }]}
    >
      <div className="node-control-group">
        <label className="node-label">
          HTTP Method
          <select className="node-select" value={method} onChange={handleMethodChange}>
            <option value="GET">GET</option>
            <option value="POST">POST</option>
            <option value="PUT">PUT</option>
            <option value="DELETE">DELETE</option>
          </select>
        </label>
        <label className="node-label">
          Headers (JSON)
          <input
            type="text"
            className="node-input"
            value={headers}
            onChange={handleHeadersChange}
          />
        </label>
      </div>
    </BaseNode>
  );
};
