export const DEFAULT_CHAT_MODEL = "openai/gpt-oss-20b:free";

export type ChatModel = {
  id: string;
  name: string;
};

export const chatModels: ChatModel[] = [
  {
    id: "openai/gpt-oss-20b:free",
    name: "OpenAI: gpt-oss-20b (free)",
  },
  {
    id: "deepseek/deepseek-r1-0528:free",
    name: "DeepSeek: R1 0528 (free)",
  },
];
