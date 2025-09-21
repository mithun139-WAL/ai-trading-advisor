
import React from 'react';
import { Modal } from './ui/Modal';
import { Signal } from '../types';
import { Spinner } from './ui/Spinner';

interface SignalExplanationModalProps {
  isOpen: boolean;
  onClose: () => void;
  signal: Signal;
  explanation: string;
  isLoading: boolean;
}

export const SignalExplanationModal: React.FC<SignalExplanationModalProps> = ({ isOpen, onClose, signal, explanation, isLoading }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`AI Explanation for ${signal.symbol}`}>
      {isLoading ? (
        <div className="flex flex-col items-center justify-center h-48">
            <Spinner />
            <p className="mt-4 text-text-secondary">Generating AI insights...</p>
        </div>
      ) : (
        <div className="text-text-secondary space-y-4 whitespace-pre-wrap">
          <p>{explanation}</p>
          <div className="border-t border-gray-700 pt-4 mt-4 text-xs">
            <p><strong>Model Version:</strong> {signal.modelVersion}</p>
            <p><strong>Confidence Score:</strong> {(signal.confidence * 100).toFixed(1)}%</p>
            <p className="italic mt-2">This is an AI-generated explanation and should not be considered financial advice. Always do your own research.</p>
          </div>
        </div>
      )}
    </Modal>
  );
};
