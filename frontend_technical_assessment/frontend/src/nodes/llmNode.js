// llmNode.js

import React from 'react';
import { BaseNode } from './BaseNode';

export const LLMNode = ({ id }) => {
  return (
    <BaseNode
      id={id}
      title="LLM"
      themeColor="#ea4b71" // Pink
      icon={
        <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" width="16" height="16">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 21m0 0-.75-2.285M9 21h3.75M12 3h.008v.008H12V3Zm2.25 0h.008v.008H14.25V3ZM12 5.25h.008v.008H12V5.25Zm2.25 0h.008v.008H14.25V5.25ZM16.5 7.5h.008v.008H16.5V7.5Zm2.25 0h.008v.008H18.75V7.5ZM16.5 9.75h.008v.008H16.5V9.75Zm2.25 0h.008v.008H18.75V9.75ZM20.25 12h.008v.008H20.25V12Zm0 2.25h.008v.008H20.25V12m0 2.25v.008H20.25V14.25Zm-2.25 2.25h.008v.008H17.25V16.5Zm-2.25 2.25h.008v.008H15V18.75Zm-2.25 2.25h.008v.008H12.75V21Zm-2.25 0h.008v.008H10.5V21ZM3.75 18.75H12M3.75 16.5h12M3.75 14.25h15m-15-2.25h16.5M3.75 9.75h15m-15-2.25h12m-12-2.25h6m-6-2.25H12" />
        </svg>
      }
      inputs={[
        { id: `${id}-system`, label: 'System' },
        { id: `${id}-prompt`, label: 'Prompt' },
      ]}
      outputs={[{ id: `${id}-response`, label: 'Response' }]}
    >
      <div className="node-info-text">
        Executes instructions using a large language model.
      </div>
    </BaseNode>
  );
};
