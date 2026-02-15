import { type PreprocessResult, type ExecuteResult } from './types.js';
export declare function correctTypos(text: string): {
    text: string;
    changes: string[];
};
export declare function analyzeInput(text: string): {
    intents: string[];
    requiredSkills: string[];
    complexity: 'simple' | 'medium' | 'complex';
};
export declare function autoDetectContext(): {
    openFile: string | null;
    openDirectory: string | null;
    workspace: string;
};
export declare function buildEnhancedPrompt(correctedText: string, analysis: {
    intents: string[];
    requiredSkills: string[];
    complexity: string;
}, context: {
    openFile: string | null;
    openDirectory: string | null;
}): string;
export declare function preprocess(userInput: string): PreprocessResult;
export declare function generateDefaultCode(text: string): string;
export declare function executeWithDefaults(userInput: string): ExecuteResult;
