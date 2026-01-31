import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeDrugInteraction = async (
  drugInput: string,
  target: string,
  inputType: 'NAME' | 'SMILES'
): Promise<AnalysisResult> => {
  
  const prompt = `
    Perform a virtual screening analysis for the following potential drug candidate against the specified protein target.
    
    Drug Candidate (${inputType}): ${drugInput}
    Target Protein: ${target}

    Act as a senior computational biologist. Analyze the potential binding, toxicity, and efficacy based on chemical structure properties and known biological pathways.
    
    Strictly adhere to known scientific data where available. If the compound is theoretical, use structure-activity relationship (SAR) principles to predict properties.
    
    Be critical about toxicity and realistic about efficacy.

    Also provide specific, actionable suggestions for structural modifications or formulation strategies that could improve the drug's efficacy, specificity, or safety profile.
    
    Return the response in a structured JSON format.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            drugName: { type: Type.STRING, description: "Standardized name of the drug or 'Novel Compound'" },
            targetProtein: { type: Type.STRING, description: "Standardized name of the target protein" },
            molecularFormula: { type: Type.STRING, description: "Chemical formula of the drug candidate (e.g., C9H8O4)" },
            bindingAffinityScore: { type: Type.NUMBER, description: "Predicted binding affinity score from 0 to 100" },
            bindingAffinityExplanation: { type: Type.STRING, description: "Scientific rationale for the binding score" },
            toxicityRisk: { type: Type.STRING, enum: ["Low", "Moderate", "High"], description: "Predicted toxicity risk level" },
            toxicityExplanation: { type: Type.STRING, description: "Detailed explanation of potential toxicities (e.g., hepatotoxicity, cardiotoxicity)" },
            efficacyScore: { type: Type.NUMBER, description: "Predicted efficacy score from 0 to 100" },
            mechanismOfAction: { type: Type.STRING, description: "Hypothesized or known mechanism of action" },
            clinicalReadiness: { type: Type.NUMBER, description: "Score 0-100 representing how ready this is for clinical trials" },
            keyInteractions: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING }, 
              description: "List of key amino acid residues or domains involved in binding" 
            },
            optimizationSuggestions: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING }, 
              description: "List of concrete structural or chemical modifications to improve efficacy or reduce toxicity" 
            },
            limitations: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING }, 
              description: "List of scientific limitations, assumptions, or missing data in this prediction" 
            },
            scientificReferences: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING }, 
              description: "List of relevant papers, databases, or principles used for grounding" 
            }
          },
          required: [
            "drugName", "targetProtein", "molecularFormula", "bindingAffinityScore", "bindingAffinityExplanation",
            "toxicityRisk", "toxicityExplanation", "efficacyScore", "mechanismOfAction",
            "clinicalReadiness", "keyInteractions", "optimizationSuggestions", "limitations", "scientificReferences"
          ]
        }
      }
    });

    if (!response.text) {
        throw new Error("No response from AI model");
    }

    const result = JSON.parse(response.text) as AnalysisResult;
    return result;

  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw error;
  }
};