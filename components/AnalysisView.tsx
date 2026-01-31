import React from 'react';
import { AnalysisResult, InputType } from '../types';
import MoleculeViewer from './MoleculeViewer';
import MetricCard from './MetricCard';
import { AlertTriangle, BookOpen, CheckCircle, Share2, Activity, Microscope, Lightbulb } from 'lucide-react';
import { RadialBarChart, RadialBar, Legend, ResponsiveContainer, Tooltip } from 'recharts';

interface AnalysisViewProps {
  data: AnalysisResult;
  inputType: InputType;
  inputName: string;
}

const AnalysisView: React.FC<AnalysisViewProps> = ({ data, inputType, inputName }) => {

  const chartData = [
    { name: 'Binding', score: data.bindingAffinityScore, fill: '#10b981' },
    { name: 'Efficacy', score: data.efficacyScore, fill: '#3b82f6' },
    { name: 'Clinical', score: data.clinicalReadiness, fill: '#8b5cf6' },
  ];

  return (
    <div className="animate-fade-in pb-12">
      {/* Header Summary */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">{data.drugName}</h2>
          <p className="text-slate-500 flex items-center gap-2 mt-1">
            <span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded text-sm font-medium">Target: {data.targetProtein}</span>
            <span className="text-sm">Analyzed via Gemini 3 Flash</span>
          </p>
        </div>
        <div className="flex gap-2">
            <button className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-slate-600 text-sm font-medium hover:bg-slate-50 transition-colors flex items-center gap-2">
                <Share2 size={16} /> Export Report
            </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Left Column: Visuals */}
        <div className="lg:col-span-1 flex flex-col gap-6">
          <MoleculeViewer 
            input={inputName} 
            type={inputType} 
            formula={data.molecularFormula}
            className="h-full" 
          />
        </div>

        {/* Right Column: Metrics Grid */}
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
          <MetricCard 
            title="Binding Affinity" 
            value={data.bindingAffinityScore} 
            description="Predicted strength of the interaction between the drug and the target protein."
          />
          <MetricCard 
            title="Toxicity Risk" 
            value={data.toxicityRisk} 
            type="risk"
            description="Estimated risk of adverse effects based on chemical structure and known pathways."
          />
          <MetricCard 
            title="Efficacy Confidence" 
            value={data.efficacyScore} 
            description="Probability that the drug will produce the desired therapeutic effect."
          />
          <MetricCard 
            title="Clinical Readiness" 
            value={data.clinicalReadiness} 
            description="Assessment of how close this compound is to being suitable for clinical trials."
          />
        </div>
      </div>

      {/* Main Analysis Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Textual Analysis */}
        <div className="lg:col-span-2 space-y-6">
            
            {/* Mechanism */}
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <div className="flex items-center gap-2 mb-4">
                    <Activity className="text-teal-600" size={20} />
                    <h3 className="text-lg font-semibold text-slate-800">Mechanism of Action</h3>
                </div>
                <p className="text-slate-600 leading-relaxed">
                    {data.mechanismOfAction}
                </p>
            </div>

            {/* Toxicity Detail */}
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <div className="flex items-center gap-2 mb-4">
                    <AlertTriangle className="text-rose-500" size={20} />
                    <h3 className="text-lg font-semibold text-slate-800">Safety & Toxicity Profile</h3>
                </div>
                <p className="text-slate-600 leading-relaxed mb-4">
                    {data.toxicityExplanation}
                </p>
            </div>

            {/* Key Interactions */}
             <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <div className="flex items-center gap-2 mb-4">
                    <Microscope className="text-indigo-500" size={20} />
                    <h3 className="text-lg font-semibold text-slate-800">Key Molecular Interactions</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                    {data.keyInteractions.map((interaction, i) => (
                        <span key={i} className="bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full text-sm font-medium border border-indigo-100">
                            {interaction}
                        </span>
                    ))}
                </div>
            </div>

            {/* Optimization Suggestions */}
            <div className="bg-emerald-50 p-6 rounded-xl border border-emerald-100 shadow-sm">
                <div className="flex items-center gap-2 mb-4">
                    <Lightbulb className="text-emerald-600" size={20} />
                    <h3 className="text-lg font-semibold text-emerald-900">Optimization & Lead Improvement</h3>
                </div>
                <ul className="space-y-3">
                    {data.optimizationSuggestions.map((suggestion, i) => (
                        <li key={i} className="flex items-start gap-3 text-emerald-800 text-sm">
                            <span className="mt-1.5 w-1.5 h-1.5 bg-emerald-500 rounded-full flex-shrink-0" />
                            <span className="leading-relaxed">{suggestion}</span>
                        </li>
                    ))}
                </ul>
            </div>

        </div>

        {/* Sidebar: Limitations & Refs */}
        <div className="lg:col-span-1 space-y-6">
            <div className="bg-amber-50 p-6 rounded-xl border border-amber-100">
                <h3 className="text-sm font-bold text-amber-800 uppercase tracking-wide mb-3 flex items-center gap-2">
                    <AlertTriangle size={16} /> Limitations
                </h3>
                <ul className="space-y-2">
                    {data.limitations.map((lim, i) => (
                        <li key={i} className="text-sm text-amber-900 opacity-80 flex items-start gap-2">
                            <span className="mt-1.5 w-1.5 h-1.5 bg-amber-400 rounded-full flex-shrink-0" />
                            {lim}
                        </li>
                    ))}
                </ul>
            </div>

             <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
                <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wide mb-3 flex items-center gap-2">
                    <BookOpen size={16} /> Scientific References
                </h3>
                <ul className="space-y-3">
                    {data.scientificReferences.map((ref, i) => (
                        <li key={i} className="text-xs text-slate-500 border-b border-slate-200 pb-2 last:border-0">
                            {ref}
                        </li>
                    ))}
                </ul>
            </div>
            
            {/* Chart */}
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm h-64">
                <h4 className="text-sm font-medium text-slate-500 mb-2 text-center">Scoring Profile</h4>
                <ResponsiveContainer width="100%" height="100%">
                    <RadialBarChart cx="50%" cy="50%" innerRadius="10%" outerRadius="80%" barSize={10} data={chartData}>
                    <RadialBar
                        label={{ position: 'insideStart', fill: '#fff' }}
                        background
                        dataKey="score"
                    />
                    <Legend iconSize={10} layout="vertical" verticalAlign="middle" wrapperStyle={{right: 0}} />
                    <Tooltip />
                    </RadialBarChart>
                </ResponsiveContainer>
            </div>
        </div>
      </div>
    </div>
  );
};

export default AnalysisView;