// ui.js
// Displays the drag-and-drop UI
// --------------------------------------------------

import { useState, useRef, useCallback } from 'react';
import ReactFlow, { Controls, Background, MiniMap } from 'reactflow';
import { useStore } from './store';
import { InputNode } from './nodes/inputNode';
import { LLMNode } from './nodes/llmNode';
import { OutputNode } from './nodes/outputNode';
import { TextNode } from './nodes/textNode';
import { FileNode } from './nodes/fileNode';
import { SlackNode } from './nodes/slackNode';
import { EmailNode } from './nodes/emailNode';
import { DatabaseNode } from './nodes/databaseNode';
import { CustomApiNode } from './nodes/customApiNode';

import 'reactflow/dist/style.css';

const gridSize = 12;
const proOptions = { hideAttribution: true };
const nodeTypes = {
  customInput: InputNode,
  llm: LLMNode,
  customOutput: OutputNode,
  text: TextNode,
  customFile: FileNode,
  slack: SlackNode,
  email: EmailNode,
  database: DatabaseNode,
  customApi: CustomApiNode,
};

export const PipelineUI = () => {
    const reactFlowWrapper = useRef(null);
    const [reactFlowInstance, setReactFlowInstance] = useState(null);

    const nodes = useStore((state) => state.nodes);
    const edges = useStore((state) => state.edges);
    const getNodeID = useStore((state) => state.getNodeID);
    const addNode = useStore((state) => state.addNode);
    const onNodesChange = useStore((state) => state.onNodesChange);
    const onEdgesChange = useStore((state) => state.onEdgesChange);
    const onConnect = useStore((state) => state.onConnect);

    const getInitNodeData = (nodeID, type) => {
      let nodeData = { id: nodeID, nodeType: `${type}` };
      if (type === 'customInput') {
        nodeData.inputName = nodeID.replace('customInput-', 'input_');
        nodeData.inputType = 'Text';
      } else if (type === 'customOutput') {
        nodeData.outputName = nodeID.replace('customOutput-', 'output_');
        nodeData.outputType = 'Text';
      } else if (type === 'text') {
        nodeData.text = '{{input}}';
      } else if (type === 'customFile') {
        nodeData.fileName = 'document.pdf';
        nodeData.fileType = 'PDF';
      } else if (type === 'slack') {
        nodeData.webhookUrl = '';
        nodeData.botName = 'VectorShift Bot';
      } else if (type === 'email') {
        nodeData.senderName = 'Auto Sender';
        nodeData.bodyFormat = 'HTML';
      } else if (type === 'database') {
        nodeData.namespace = 'default';
        nodeData.operation = 'Query';
      } else if (type === 'customApi') {
        nodeData.method = 'POST';
        nodeData.headers = '{"Content-Type": "application/json"}';
      }
      return nodeData;
    }

    const onDrop = useCallback(
        (event) => {
          event.preventDefault();
    
          const reactFlowBounds = reactFlowWrapper.current.getBoundingClientRect();
          if (event?.dataTransfer?.getData('application/reactflow')) {
            const appData = JSON.parse(event.dataTransfer.getData('application/reactflow'));
            const type = appData?.nodeType;
      
            // check if the dropped element is valid
            if (typeof type === 'undefined' || !type) {
              return;
            }
      
            const position = reactFlowInstance.project({
              x: event.clientX - reactFlowBounds.left,
              y: event.clientY - reactFlowBounds.top,
            });

            const nodeID = getNodeID(type);
            const newNode = {
              id: nodeID,
              type,
              position,
              data: getInitNodeData(nodeID, type),
            };
      
            addNode(newNode);
          }
        },
        [reactFlowInstance, addNode, getNodeID]
    );

    const onDragOver = useCallback((event) => {
        event.preventDefault();
        event.dataTransfer.dropEffect = 'move';
    }, []);

    return (
        <>
        <div ref={reactFlowWrapper} className="react-flow-wrapper" style={{width: '100vw', height: '100vh'}}>
            <ReactFlow
                nodes={nodes}
                edges={edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                onConnect={onConnect}
                onDrop={onDrop}
                onDragOver={onDragOver}
                onInit={setReactFlowInstance}
                nodeTypes={nodeTypes}
                proOptions={proOptions}
                snapGrid={[gridSize, gridSize]}
                connectionLineType='smoothstep'
            >
                <Background variant="lines" color="#e4e8f1" gap={gridSize} size={1} />
                <Controls />
                <MiniMap />
            </ReactFlow>
        </div>
        </>
    )
}
