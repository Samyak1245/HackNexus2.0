export interface AnalysisResult {
  drugName: string;
  targetProtein: string;
  molecularFormula: string;
  bindingAffinityScore: number; // 0-100
  bindingAffinityExplanation: string;
  toxicityRisk: 'Low' | 'Moderate' | 'High';
  toxicityExplanation: string;
  efficacyScore: number; // 0-100
  mechanismOfAction: string;
  clinicalReadiness: number; // 0-100
  keyInteractions: string[];
  optimizationSuggestions: string[];
  limitations: string[];
  scientificReferences: string[];
}

export interface HistoryItem {
  id: string;
  timestamp: number;
  drug: string;
  target: string;
  summary: string;
}

export enum InputType {
  NAME = 'NAME',
  SMILES = 'SMILES'
}