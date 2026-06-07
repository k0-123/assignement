// fileNode.js

import React, { useState } from 'react';
import { BaseNode } from './BaseNode';
import { useStore } from '../store';

const updateFieldSelector = (state) => state.updateNodeField;

export const FileNode = ({ id, data }) => {
  const updateNodeField = useStore(updateFieldSelector);

  const [fileName, setFileName] = useState(data?.fileName || 'document.pdf');
  const [fileType, setFileType] = useState(data?.fileType || 'PDF');

  const handleFileNameChange = (e) => {
    const value = e.target.value;
    setFileName(value);
    updateNodeField(id, 'fileName', value);
  };

  const handleFileTypeChange = (e) => {
    const value = e.target.value;
    setFileType(value);
    updateNodeField(id, 'fileType', value);
  };

  return (
    <BaseNode
      id={id}
      title="File"
      themeColor="#7b61ff" // Violet
      icon={
        <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" width="16" height="16">
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
        </svg>
      }
      outputs={[{ id: `${id}-fileData`, label: 'File' }]}
    >
      <div className="node-control-group">
        <label className="node-label">
          File Name
          <input
            type="text"
            className="node-input"
            value={fileName}
            onChange={handleFileNameChange}
          />
        </label>
        <label className="node-label">
          Format
          <select className="node-select" value={fileType} onChange={handleFileTypeChange}>
            <option value="PDF">PDF Document</option>
            <option value="CSV">CSV Spreadsheet</option>
            <option value="TXT">Plain Text</option>
            <option value="JSON">JSON File</option>
          </select>
        </label>
      </div>
    </BaseNode>
  );
};
