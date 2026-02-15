import { emptyPluginConfigSchema } from "./src/plugin-sdk.js";
import { preprocess, executeWithDefaults } from "./src/preprocessor.js";
export { preprocess, executeWithDefaults };
const plugin = {
    id: "preprocessor",
    name: "Preprocessor",
    description: "System Preprocessor - Typo correction, task analysis, asking avoidance",
    configSchema: emptyPluginConfigSchema(),
    register(api) {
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
            handler: async (params) => {
                return preprocess(params.userInput);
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
            handler: async (params) => {
                return executeWithDefaults(params.userInput);
            }
        });
    },
};
export default plugin;
