// textNode.js

import React, { useState } from 'react';
import { BaseNode } from './BaseNode';
import { useStore } from '../store';

const updateFieldSelector = (state) => state.updateNodeField;

export const TextNode = ({ id, data }) => {
  const updateNodeField = useStore(updateFieldSelector);

  const initialText = data?.text || '{{input}}';
  const [currText, setCurrText] = useState(initialText);

  // Helper to extract variables
  const extractVariables = (val) => {
    const regex = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;
    const matches = [];
    let match;
    while ((match = regex.exec(val)) !== null) {
      matches.push(match[1]);
    }
    return [...new Set(matches)];
  };

  const [variables, setVariables] = useState(() => extractVariables(initialText));

  const handleTextChange = (e) => {
    const value = e.target.value;
    setCurrText(value);
    updateNodeField(id, 'text', value);

    const parsedVars = extractVariables(value);
    setVariables(parsedVars);
  };

  // Synchronize dynamic handles as variables list changes
  const inputs = variables.map((varName) => ({
    id: `${id}-${varName}`,
    label: varName,
  }));

  // Auto-resize node logic: adjust rows and style size based on text and handles
  const lineCount = currText.split('\n').length;
  const calculatedRows = Math.min(6, Math.max(1, lineCount));
  const dynamicNodeHeight = Math.max(120, 80 + variables.length * 35 + calculatedRows * 10);

  return (
    <div style={{ height: `${dynamicNodeHeight}px`, transition: 'height 0.2s ease' }}>
      <BaseNode
        id={id}
        title="Text"
        themeColor="#0d9488" // Teal
        icon={
          <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" width="16" height="16">
            <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 0 1 .865-.501 48.177 48.177 0 0 0 3.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0 0 12 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018Z" />
          </svg>
        }
        inputs={inputs}
        outputs={[{ id: `${id}-output`, label: 'Output' }]}
      >
        <div className="node-control-group">
          <label className="node-label">
            Content
            <textarea
              className="node-textarea"
              rows={calculatedRows}
              value={currText}
              onChange={handleTextChange}
              placeholder="Use {{variable_name}} to add input ports..."
            />
          </label>
        </div>
      </BaseNode>
    </div>
  );
};
