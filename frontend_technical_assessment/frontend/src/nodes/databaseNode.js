// databaseNode.js

import React, { useState } from 'react';
import { BaseNode } from './BaseNode';
import { useStore } from '../store';

const updateFieldSelector = (state) => state.updateNodeField;

export const DatabaseNode = ({ id, data }) => {
  const updateNodeField = useStore(updateFieldSelector);

  const [namespace, setNamespace] = useState(data?.namespace || 'default');
  const [operation, setOperation] = useState(data?.operation || 'Query');

  const handleNamespaceChange = (e) => {
    const value = e.target.value;
    setNamespace(value);
    updateNodeField(id, 'namespace', value);
  };

  const handleOperationChange = (e) => {
    const value = e.target.value;
    setOperation(value);
    updateNodeField(id, 'operation', value);
  };

  return (
    <BaseNode
      id={id}
      title="Vector DB"
      themeColor="#10b981" // Emerald
      icon={
        <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" width="16" height="16">
          <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 0v3.75m-16.5-3.75v3.75m16.5 0c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125M3.75 10.125v3.75m16.5-3.75v3.75m-16.5 0c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125M3.75 13.875v3.75" />
        </svg>
      }
      inputs={[
        { id: `${id}-vector`, label: 'Vector' },
        { id: `${id}-filters`, label: 'Filters' },
      ]}
      outputs={[{ id: `${id}-results`, label: 'Results' }]}
    >
      <div className="node-control-group">
        <label className="node-label">
          Namespace
          <input
            type="text"
            className="node-input"
            value={namespace}
            onChange={handleNamespaceChange}
          />
        </label>
        <label className="node-label">
          Operation
          <select className="node-select" value={operation} onChange={handleOperationChange}>
            <option value="Query">Query Vector</option>
            <option value="Upsert">Upsert Record</option>
            <option value="Delete">Delete Record</option>
          </select>
        </label>
      </div>
    </BaseNode>
  );
};
