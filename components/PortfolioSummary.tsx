
import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { PortfolioSummaryData } from '../types';
import { Card } from './ui/Card';

interface PortfolioSummaryProps {
  data: PortfolioSummaryData;
}

const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899'];

const PnLText: React.FC<{ value: number }> = ({ value }) => (
    <span className={value >= 0 ? 'text-success' : 'text-danger'}>
        {value >= 0 ? '+' : ''}₹{value.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
    </span>
);

export const PortfolioSummary: React.FC<PortfolioSummaryProps> = ({ data }) => {
  return (
    <Card>
        <h2 className="text-xl font-bold text-text-primary p-4 border-b border-gray-700">Portfolio Overview</h2>
        <div className="p-4 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-1 h-48 md:h-auto">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={data.holdings}
                            cx="50%"
                            cy="50%"
                            labelLine={false}
                            outerRadius={80}
                            fill="#8884d8"
                            dataKey="value"
                            nameKey="name"
                        >
                            {data.holdings.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Pie>
                        <Tooltip
                            contentStyle={{ backgroundColor: '#1F2937', border: '1px solid #374151', borderRadius: '0.5rem' }}
                            itemStyle={{ color: '#F9FAFB' }}
                        />
                    </PieChart>
                </ResponsiveContainer>
            </div>
            <div className="md:col-span-2 flex flex-col justify-center space-y-4">
                <div>
                    <p className="text-sm text-text-secondary">Total Value</p>
                    <p className="text-3xl font-bold text-text-primary">
                        ₹{data.totalValue.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </p>
                </div>
                 <div className="flex space-x-6">
                    <div>
                        <p className="text-sm text-text-secondary">Today's P&L</p>
                        <p className="text-lg font-semibold"><PnLText value={data.dailyPnL} /></p>
                    </div>
                    <div>
                        <p className="text-sm text-text-secondary">Total P&L</p>
                        <p className="text-lg font-semibold"><PnLText value={data.totalPnL} /></p>
                    </div>
                </div>
            </div>
        </div>
    </Card>
  );
};
