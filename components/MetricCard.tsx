import React from 'react';
import { Info } from 'lucide-react';

interface MetricCardProps {
  title: string;
  value: number | string;
  maxValue?: number;
  type?: 'score' | 'risk';
  description?: string;
}

const MetricCard: React.FC<MetricCardProps> = ({ title, value, maxValue = 100, type = 'score', description }) => {
  let colorClass = 'bg-slate-100 text-slate-800';
  let barColor = 'bg-slate-500';

  if (type === 'score') {
    const numVal = typeof value === 'number' ? value : 0;
    if (numVal >= 80) { colorClass = 'text-emerald-700'; barColor = 'bg-emerald-500'; }
    else if (numVal >= 50) { colorClass = 'text-amber-600'; barColor = 'bg-amber-500'; }
    else { colorClass = 'text-rose-600'; barColor = 'bg-rose-500'; }
  } else if (type === 'risk') {
    if (value === 'Low') { colorClass = 'text-emerald-700'; barColor = 'bg-emerald-500'; }
    else if (value === 'Moderate') { colorClass = 'text-amber-600'; barColor = 'bg-amber-500'; }
    else { colorClass = 'text-rose-600'; barColor = 'bg-rose-500'; }
  }

  return (
    <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between h-full">
      <div className="flex justify-between items-start mb-2">
        <h4 className="text-sm font-medium text-slate-500">{title}</h4>
        {description && (
            <div className="group relative">
                <Info size={14} className="text-slate-300 cursor-help" />
                <div className="absolute right-0 top-6 w-48 p-2 bg-slate-800 text-white text-xs rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity z-10 pointer-events-none">
                    {description}
                </div>
            </div>
        )}
      </div>
      
      <div>
        <div className={`text-2xl font-bold ${colorClass} mb-2`}>
            {value}
            {typeof value === 'number' && <span className="text-sm font-normal text-slate-400 ml-1">/ {maxValue}</span>}
        </div>

        {typeof value === 'number' && (
            <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                <div 
                    className={`h-full rounded-full transition-all duration-1000 ${barColor}`} 
                    style={{ width: `${(value / maxValue) * 100}%` }}
                />
            </div>
        )}
        
        {typeof value === 'string' && (type === 'risk') && (
            <div className="w-full flex gap-1 h-2">
                 <div className={`h-full flex-1 rounded-l-full ${value === 'Low' || value === 'Moderate' || value === 'High' ? (value === 'Low' ? 'bg-emerald-500' : 'bg-emerald-200') : 'bg-slate-100'}`} />
                 <div className={`h-full flex-1 ${value === 'Moderate' || value === 'High' ? (value === 'Moderate' ? 'bg-amber-500' : 'bg-amber-200') : 'bg-slate-100'}`} />
                 <div className={`h-full flex-1 rounded-r-full ${value === 'High' ? 'bg-rose-500' : 'bg-slate-100'}`} />
            </div>
        )}
      </div>
    </div>
  );
};

export default MetricCard;