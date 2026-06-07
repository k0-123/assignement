// slackNode.js

import React, { useState } from 'react';
import { BaseNode } from './BaseNode';
import { useStore } from '../store';

const updateFieldSelector = (state) => state.updateNodeField;

export const SlackNode = ({ id, data }) => {
  const updateNodeField = useStore(updateFieldSelector);

  const [webhookUrl, setWebhookUrl] = useState(data?.webhookUrl || '');
  const [botName, setBotName] = useState(data?.botName || 'VectorShift Bot');

  const handleWebhookChange = (e) => {
    const value = e.target.value;
    setWebhookUrl(value);
    updateNodeField(id, 'webhookUrl', value);
  };

  const handleBotNameChange = (e) => {
    const value = e.target.value;
    setBotName(value);
    updateNodeField(id, 'botName', value);
  };

  return (
    <BaseNode
      id={id}
      title="Slack"
      themeColor="#e01e5a" // Slack Pink
      icon={
        <svg fill="currentColor" viewBox="0 0 24 24" width="16" height="16">
          <path d="M5.042 15.165a2.528 2.528 0 0 1-2.52-2.523 2.528 2.528 0 0 1-2.522-2.523 2.528 2.528 0 0 1 2.522-2.52h2.52v2.52zm1.261 0a2.528 2.528 0 0 1 2.52-2.52h5.043a2.528 2.528 0 0 1 2.522 2.52v5.042a2.528 2.528 0 0 1-2.522 2.52H8.823a2.528 2.528 0 0 1-2.52-2.52v-5.042zM8.823 5.043a2.528 2.528 0 0 1-2.52-2.522A2.528 2.528 0 0 1 8.823 0a2.528 2.528 0 0 1 2.52 2.521v2.522h-2.52zM8.823 6.304a2.528 2.528 0 0 1 2.52 2.52v5.043a2.528 2.528 0 0 1-2.52 2.522H3.78a2.528 2.528 0 0 1-2.522-2.522V8.824a2.528 2.528 0 0 1 2.522-2.52h5.043zm10.135 3.783a2.528 2.528 0 0 1 2.52-2.522 2.528 2.528 0 0 1 2.522 2.522 2.528 2.528 0 0 1-2.522 2.52h-2.52v-2.52zm-1.262 0a2.528 2.528 0 0 1-2.52 2.52h-5.043a2.528 2.528 0 0 1-2.522-2.52V5.043a2.528 2.528 0 0 1 2.522-2.52h5.043a2.528 2.528 0 0 1 2.52 2.52v5.043zm-2.52 10.135a2.528 2.528 0 0 1 2.52 2.522 2.528 2.528 0 0 1-2.52 2.522 2.528 2.528 0 0 1-2.522-2.522v-2.522h2.522zm0-1.261a2.528 2.528 0 0 1-2.522-2.52v-5.043a2.528 2.528 0 0 1 2.522-2.52h5.043a2.528 2.528 0 0 1 2.52 2.52v5.043a2.528 2.528 0 0 1-2.52 2.52h-5.043z"/>
        </svg>
      }
      inputs={[
        { id: `${id}-channel`, label: 'Channel' },
        { id: `${id}-message`, label: 'Message' },
      ]}
      outputs={[{ id: `${id}-status`, label: 'Status' }]}
    >
      <div className="node-control-group">
        <label className="node-label">
          Webhook URL
          <input
            type="password"
            className="node-input"
            value={webhookUrl}
            onChange={handleWebhookChange}
            placeholder="https://hooks.slack.com/services/..."
          />
        </label>
        <label className="node-label">
          Bot Username
          <input
            type="text"
            className="node-input"
            value={botName}
            onChange={handleBotNameChange}
          />
        </label>
      </div>
    </BaseNode>
  );
};
