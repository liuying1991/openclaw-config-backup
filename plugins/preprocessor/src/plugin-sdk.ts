export interface ToolParameter {
  type: string;
  properties?: Record<string, { type: string; description?: string }>;
  required?: string[];
}

export interface Tool {
  name: string;
  description: string;
  parameters: ToolParameter;
  handler: (params: Record<string, unknown>) => Promise<unknown>;
}

export interface OpenClawPluginApi {
  registerTool: (tool: Tool) => void;
  registerChannel: (config: unknown) => void;
  runtime: {
    workspace: string;
    log: (message: string) => void;
  };
}

export interface PluginConfigSchema {
  type: string;
  additionalProperties: boolean;
  properties: Record<string, unknown>;
}

export function emptyPluginConfigSchema(): PluginConfigSchema {
  return {
    type: 'object',
    additionalProperties: false,
    properties: {}
  };
}
