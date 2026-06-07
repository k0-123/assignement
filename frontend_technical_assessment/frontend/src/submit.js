// submit.js

import React, { useState } from 'react';
import { useStore } from './store';

export const SubmitButton = () => {
  const nodes = useStore((state) => state.nodes);
  const edges = useStore((state) => state.edges);
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleSubmit = async () => {
    setLoading(true);
    try {
      // Clean up nodes and edges to match the backend expectation
      const cleanNodes = nodes.map((n) => ({
        id: n.id,
        type: n.type,
        data: n.data || {},
      }));

      const cleanEdges = edges.map((e) => ({
        id: e.id,
        source: e.source,
        target: e.target,
      }));

      const response = await fetch('http://localhost:8000/pipelines/parse', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          nodes: cleanNodes,
          edges: cleanEdges,
        }),
      });

      if (!response.ok) {
        throw new Error('Server returned an error response');
      }

      const data = await response.json();
      setResult(data);
      setIsOpen(true);
    } catch (error) {
      console.error('Submit failed:', error);
      alert('Error parsing pipeline. Please check if the FastAPI backend is running locally at http://localhost:8000');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="submit-container">
        <button 
          type="button" 
          onClick={handleSubmit} 
          disabled={loading}
          className="submit-flow-btn"
        >
          {loading ? 'Validating Pipeline...' : 'Submit Pipeline'}
        </button>
      </div>

      {/* Modal Dialog */}
      {isOpen && result && (
        <div className="modal-backdrop">
          <div className="modal-dialog">
            <div className="modal-header">
              <h3 className="modal-title">Pipeline Analysis Result</h3>
              <button 
                type="button" 
                onClick={() => setIsOpen(false)} 
                className="modal-close"
              >
                &times;
              </button>
            </div>
            
            <div className="modal-body">
              <div className="modal-metrics-grid">
                <div className="modal-metric">
                  <span className="metric-label">Total Nodes</span>
                  <span className="metric-value">{result.num_nodes}</span>
                  <div className="metric-visual-bar-bg">
                    <div 
                      className="metric-visual-bar-fill" 
                      style={{ width: `${Math.min(100, (result.num_nodes / 20) * 100)}%` }}
                    />
                  </div>
                </div>
                <div className="modal-metric">
                  <span className="metric-label">Total Edges</span>
                  <span className="metric-value">{result.num_edges}</span>
                  <div className="metric-visual-bar-bg">
                    <div 
                      className="metric-visual-bar-fill" 
                      style={{ width: `${Math.min(100, (result.num_edges / 25) * 100)}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className={`dag-status-box ${result.is_dag ? 'status-dag' : 'status-cycle'}`}>
                <div className="status-icon">
                  {result.is_dag ? (
                    <svg fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" width="28" height="28">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                    </svg>
                  ) : (
                    <svg fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" width="28" height="28">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 7.5h.008v.008H12v-.008Z" />
                    </svg>
                  )}
                </div>
                <div className="status-text-content">
                  <h4 className="status-title">{result.is_dag ? 'Valid Pipeline' : 'Circular Reference Detected'}</h4>
                  <p className="status-desc">
                    {result.is_dag 
                      ? 'No cycles found. This pipeline represents a valid Directed Acyclic Graph.' 
                      : 'The connections contain loops. Please resolve the cycle to make the graph acyclic.'
                    }
                  </p>
                </div>
              </div>
            </div>

            <div className="modal-footer">
              <button 
                type="button" 
                onClick={() => setIsOpen(false)} 
                className="modal-action-btn"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
