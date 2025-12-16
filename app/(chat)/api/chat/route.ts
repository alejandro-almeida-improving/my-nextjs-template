import { streamText, UIMessage, convertToModelMessages } from "ai";
import { getLanguageModel } from "@/lib/ai/providers";

export async function POST(request: Request) {
  const {
    messages,
    selectedChatModel,
  }: {
    messages: UIMessage[];
    selectedChatModel: string;
  } = await request.json();

  const result = streamText({
    model: getLanguageModel(selectedChatModel),
    messages: convertToModelMessages(messages),
  });

  return result.toUIMessageStreamResponse();
}
