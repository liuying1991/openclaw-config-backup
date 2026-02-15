export declare const TYPO_MAP: Record<string, string>;
export declare const INTENT_PATTERNS: Array<{
    pattern: RegExp;
    intent: string;
    skill: string;
}>;
export interface PreprocessResult {
    success: boolean;
    originalInput: string;
    correctedText: string;
    typoCorrections: string[];
    intents: string[];
    complexity: 'simple' | 'medium' | 'complex';
    requiredSkills: string[];
    enhancedPrompt: string;
}
export interface ExecuteResult {
    success: boolean;
    source: string;
    results: Array<{
        task: string;
        success: boolean;
        result?: unknown;
        error?: string;
    }>;
    originalInput: string;
}
