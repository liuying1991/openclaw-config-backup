import type { OpenClawPluginApi } from "./src/plugin-sdk.js";
import { preprocess, executeWithDefaults } from "./src/preprocessor.js";
import type { PreprocessResult, ExecuteResult } from "./src/types.js";
export { preprocess, executeWithDefaults };
export type { PreprocessResult, ExecuteResult };
declare const plugin: {
    id: string;
    name: string;
    description: string;
    configSchema: import("./src/plugin-sdk.js").PluginConfigSchema;
    register(api: OpenClawPluginApi): void;
};
export default plugin;
