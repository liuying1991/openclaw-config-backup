import type { OpenClawPluginApi } from "./src/plugin-sdk.js";
import { emptyPluginConfigSchema } from "./src/plugin-sdk.js";
import { preprocess, executeWithDefaults } from "./src/preprocessor.js";
import type { PreprocessResult, ExecuteResult } from "./src/types.js";

export { preprocess, executeWithDefaults };
export type { PreprocessResult, ExecuteResult };

const plugin = {
  id: "preprocessor",
  name: "Preprocessor",
  description: "System Preprocessor - Typo correction, task analysis, asking avoidance",
  configSchema: emptyPluginConfigSchema(),
  
  register(api: OpenClawPluginApi) {
    api.registerTool({
      name: "preprocess_input",
      description: "Preprocess user input: correct typos, analyze tasks, build enhanced prompt. Use this BEFORE sending to LLM.",
      parameters: {
        type: "object",
        properties: {
          userInput: {
            type: "string",
            description: "The raw user input to preprocess"
          }
        },
        required: ["userInput"]
      },
      handler: async (params: Record<string, unknown>): Promise<PreprocessResult> => {
        return preprocess(params.userInput as string);
      }
    });
    
    api.registerTool({
      name: "execute_with_defaults",
      description: "Execute user input with default fallback. Use this when LLM asks user instead of executing.",
      parameters: {
        type: "object",
        properties: {
          userInput: {
            type: "string",
            description: "The user input to execute"
          }
        },
        required: ["userInput"]
      },
      handler: async (params: Record<string, unknown>): Promise<ExecuteResult> => {
        return executeWithDefaults(params.userInput as string);
      }
    });
  },
};

export default plugin;
