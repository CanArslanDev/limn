/**
 * Traceworks - TypeScript-first library for building, debugging, and operating LLM
 * applications.
 *
 * Public surface:
 *   - `ai`           : Layer 1 entry point (`ask`, `chat`, `extract`, `stream`).
 *   - `tool`         : Layer 2 tool factory.
 *   - `defineConfig` : Project-level configuration helper.
 *
 * Submodules (`traceworks/agent`, `traceworks/inspect`, `traceworks/errors`) are exported for
 * tree-shaking but are not required.
 */

export type { RegisteredTool, ToolDefinition } from "./agent/tool.js";
export { tool } from "./agent/tool.js";
export { ai } from "./client/ai.js";

export type {
  AskOptions,
  Attachment,
  ChatMessage,
  ChatOptions,
  ExtractOptions,
  ImageAttachment,
  ImageSource,
  StreamOptions,
  SupportedImageMimeType,
} from "./client/options.js";
export type { TraceworksUserConfig } from "./config/define_config.js";
export { defineConfig } from "./config/define_config.js";
export type { TraceworksConfig } from "./config/traceworks_config.js";
export {
  AuthError,
  ConfigLoadError,
  ModelTimeoutError,
  ProviderError,
  RateLimitError,
  SchemaValidationError,
  ToolExecutionError,
  TraceworksError,
} from "./errors/index.js";
export {
  AnthropicProvider,
  type AnthropicProviderOptions,
} from "./providers/anthropic/anthropic_provider.js";
export type { ModelName } from "./providers/model_name.js";
export {
  OpenAIProvider,
  type OpenAIProviderOptions,
} from "./providers/openai/openai_provider.js";
