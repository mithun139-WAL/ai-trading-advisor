
import React from 'react';
import { Signal, SignalAction } from '../types';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Badge } from './ui/Badge';

interface SignalCardProps {
  signal: Signal;
  onViewExplanation: (signal: Signal) => void;
  isSelected: boolean;
}

const actionColors: Record<SignalAction, 'success' | 'danger' | 'warning'> = {
  [SignalAction.BUY]: 'success',
  [SignalAction.SELL]: 'danger',
  [SignalAction.HOLD]: 'warning',
};

export const SignalCard: React.FC<SignalCardProps> = ({ signal, onViewExplanation, isSelected }) => {
  const confidenceColor = signal.confidence > 0.75 ? 'text-success' : signal.confidence > 0.5 ? 'text-yellow-400' : 'text-danger';

  return (
    <Card className={`cursor-pointer transition-all duration-300 ${isSelected ? 'ring-2 ring-primary' : 'hover:bg-gray-800'}`}>
      <div className="p-4">
        <div className="flex justify-between items-start mb-3">
          <div>
            <h3 className="font-bold text-lg text-text-primary">{signal.symbol}</h3>
            <p className="text-xs text-text-secondary">{new Date(signal.createdAt).toLocaleString()}</p>
          </div>
          <Badge color={actionColors[signal.action]}>{signal.action}</Badge>
        </div>
        
        <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm mb-4">
          <div className="text-text-secondary">Price</div>
          <div className="text-right font-mono text-text-primary">{signal.price ? `₹${signal.price.toFixed(2)}` : 'N/A'}</div>
          
          <div className="text-text-secondary">Stop Loss</div>
          <div className="text-right font-mono text-danger">{signal.stopLoss ? `₹${signal.stopLoss.toFixed(2)}` : 'N/A'}</div>

          <div className="text-text-secondary">Take Profit</div>
          <div className="text-right font-mono text-success">{signal.takeProfit ? `₹${signal.takeProfit.toFixed(2)}` : 'N/A'}</div>

          <div className="text-text-secondary">Confidence</div>
          <div className={`text-right font-mono font-bold ${confidenceColor}`}>
            {(signal.confidence * 100).toFixed(1)}%
          </div>
        </div>

        <div className="flex space-x-2 mt-4">
          <Button onClick={() => onViewExplanation(signal)} className="w-full">
            View AI Explanation
          </Button>
        </div>
      </div>
    </Card>
  );
};
