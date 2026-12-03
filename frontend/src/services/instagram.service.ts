
import { apiRequest } from "./api";

import type {
  InstagramConversation,
  InstagramConversationsResponse,
  InstagramMessagesResponse,
  InstagramMessage,
  SendInstagramMessageRequest,
  SendInstagramMessageResponse,
} from "../types/instagram";

export const instagramService = {
  async getConversations(): Promise<InstagramConversation[]> {
    const response =
      await apiRequest<InstagramConversationsResponse>(
        "/api/v1/messages/"
      );

    return response.conversations;
  },

  async getMessages(
    conversationId: string
  ): Promise<InstagramMessage[]> {
    const response =
      await apiRequest<InstagramMessagesResponse>(
        `/api/v1/messages/${encodeURIComponent(conversationId)}`
      );

    return response.messages;
  },

  async sendReply(
    conversationId: string,
    payload: SendInstagramMessageRequest
  ): Promise<SendInstagramMessageResponse> {
    return apiRequest<SendInstagramMessageResponse>(
      `/api/v1/messages/${encodeURIComponent(conversationId)}`,
      {
        method: "POST",
        body: JSON.stringify(payload),
      }
    );
  },
};
