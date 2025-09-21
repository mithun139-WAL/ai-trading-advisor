
import React, { useState, useEffect, useCallback } from 'react';
import { Signal, MarketData } from '../types';
import { fetchInitialSignals, generateNewSignal, fetchMarketData } from '../services/mockApiService';
import { SignalCard } from './SignalCard';
import { MarketChart } from './MarketChart';
import { SignalExplanationModal } from './SignalExplanationModal';
import { Card } from './ui/Card';
import { generateSignalExplanation } from '../services/geminiService';

export function Dashboard() {
  const [signals, setSignals] = useState<Signal[]>([]);
  const [marketData, setMarketData] = useState<MarketData[]>([]);
  const [selectedSymbol, setSelectedSymbol] = useState<string>('RELIANCE.NSE');
  const [selectedSignal, setSelectedSignal] = useState<Signal | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [explanation, setExplanation] = useState('');
  const [isLoadingExplanation, setIsLoadingExplanation] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      const initialSignals = await fetchInitialSignals();
      setSignals(initialSignals);
      // Load market data for the first signal
      if (initialSignals.length > 0) {
        setSelectedSymbol(initialSignals[0].symbol);
      }
    };
    loadData();

    const intervalId = setInterval(() => {
        const newSignal = generateNewSignal();
        setSignals(prevSignals => [newSignal, ...prevSignals]);
    }, 15000); // Generate a new signal every 15 seconds

    return () => clearInterval(intervalId);

  }, []);

  const loadMarketData = useCallback(async (symbol: string) => {
      setSelectedSymbol(symbol);
      const data = await fetchMarketData(symbol);
      setMarketData(data);
  }, []);

  useEffect(() => {
      if(selectedSymbol){
        loadMarketData(selectedSymbol);
      }
      // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedSymbol]);
  
  const handleViewExplanation = useCallback(async (signal: Signal) => {
    setSelectedSignal(signal);
    setIsModalOpen(true);
    setIsLoadingExplanation(true);
    setExplanation('');
    try {
      const generatedExplanation = await generateSignalExplanation(signal);
      setExplanation(generatedExplanation);
    } catch (error) {
      console.error("Failed to generate explanation:", error);
      setExplanation('Sorry, we could not generate an explanation at this time. Please check your API key and try again.');
    } finally {
      setIsLoadingExplanation(false);
    }
  }, []);

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedSignal(null);
  };
  
  const handleCardClick = (symbol: string) => {
    if (symbol !== selectedSymbol) {
      loadMarketData(symbol);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
      <div className="lg:col-span-3">
        <Card>
            <h2 className="text-xl font-bold text-text-primary p-4 border-b border-gray-700">Market Chart: {selectedSymbol}</h2>
            <div className="p-4">
                {marketData.length > 0 ? <MarketChart data={marketData} /> : <div className="text-center p-8 text-text-secondary">Select a signal to view its chart.</div>}
            </div>
        </Card>
      </div>
      <div className="lg:col-span-2 space-y-4">
        <h2 className="text-2xl font-bold text-text-primary">Live Trading Signals</h2>
        <div className="space-y-4 max-h-[calc(100vh-160px)] overflow-y-auto pr-2">
            {signals.map(signal => (
            <div key={signal.signalId} onClick={() => handleCardClick(signal.symbol)}>
                <SignalCard 
                    signal={signal} 
                    onViewExplanation={handleViewExplanation} 
                    isSelected={signal.symbol === selectedSymbol}
                />
            </div>
            ))}
        </div>
      </div>
      {isModalOpen && selectedSignal && (
        <SignalExplanationModal
          isOpen={isModalOpen}
          onClose={closeModal}
          signal={selectedSignal}
          explanation={explanation}
          isLoading={isLoadingExplanation}
        />
      )}
    </div>
  );
}
