// toolbar.js

import { DraggableNode } from './draggableNode';

export const PipelineToolbar = () => {
    return (
        <div className="pipeline-toolbar">
            <h2 className="toolbar-heading">Workflow Components</h2>
            <div className="toolbar-nodes-grid">
                <DraggableNode type='customInput' label='Input' />
                <DraggableNode type='llm' label='LLM' />
                <DraggableNode type='customOutput' label='Output' />
                <DraggableNode type='text' label='Text' />
                <DraggableNode type='customFile' label='File' />
                <DraggableNode type='slack' label='Slack' />
                <DraggableNode type='email' label='Email' />
                <DraggableNode type='database' label='Vector DB' />
                <DraggableNode type='customApi' label='API Request' />
            </div>
        </div>
    );
};
