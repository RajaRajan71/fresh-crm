
import { useEffect, useState } from "react";
import { instagramService } from "../../services/instagram.service";
import type {
  InstagramConversation,
  InstagramMessage,
} from "../../types/instagram";
import Loading from "../../components/common/Loading";
import ErrorMessage from "../../components/common/ErrorMessage";

export default function Instagram() {
  const [conversations, setConversations] = useState<
    InstagramConversation[]
  >([]);

  const [selectedId, setSelectedId] = useState("");
  const [messages, setMessages] = useState<InstagramMessage[]>([]);
  const [reply, setReply] = useState("");
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  async function loadConversations() {
    try {
      setLoading(true);
      setError("");

      const data = await instagramService.getConversations();
      setConversations(data);

      if (data.length > 0) {
        setSelectedId((current) =>
          data.some((item) => item.customer_id === current)
            ? current
            : data[0].customer_id
        );
      } else {
        setSelectedId("");
        setMessages([]);
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to load Instagram conversations"
      );
    } finally {
      setLoading(false);
    }
  }

  async function loadMessages(conversationId: string) {
    try {
      setError("");
      const data =
        await instagramService.getMessages(conversationId);
      setMessages(data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to load messages"
      );
    }
  }

  useEffect(() => {
    void loadConversations();
  }, []);

  useEffect(() => {
    if (selectedId) {
      void loadMessages(selectedId);
    }
  }, [selectedId]);

  async function sendReply() {
    const message = reply.trim();

    if (!message || !selectedId || sending) return;

    try {
      setSending(true);
      setError("");

      await instagramService.sendReply(selectedId, { message });

      setReply("");
      await loadMessages(selectedId);
      await loadConversations();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to send Instagram reply"
      );
    } finally {
      setSending(false);
    }
  }

  if (loading) {
    return <Loading message="Loading Instagram inbox..." />;
  }

  return (
    <section className="instagram-page">
      <h2>Instagram Inbox</h2>
      <p>Manage customer conversations and replies.</p>

      {error && (
        <ErrorMessage
          message={error}
          onRetry={() =>
            selectedId
              ? void loadMessages(selectedId)
              : void loadConversations()
          }
        />
      )}

      <div className="instagram-inbox">
        <aside className="conversation-list">
          <h3>Conversations</h3>

          <button
            type="button"
            onClick={() => void loadConversations()}
          >
            Refresh
          </button>

          {conversations.map((conversation) => (
            <button
              key={conversation.customer_id}
              type="button"
              className={
                selectedId === conversation.customer_id
                  ? "conversation-item active"
                  : "conversation-item"
              }
              onClick={() =>
                setSelectedId(conversation.customer_id)
              }
            >
              <strong>{conversation.customer_name}</strong>
              <span>{conversation.last_message}</span>
              <small>
                {new Date(
                  conversation.updated_at
                ).toLocaleString()}
              </small>
            </button>
          ))}

          {conversations.length === 0 && (
            <p>No Instagram conversations available.</p>
          )}
        </aside>

        <div className="conversation-panel">
          {selectedId ? (
            <>
              <div className="message-list">
                {messages.map((message) => (
                  <article
                    key={message.id}
                    className={`message ${
                      message.role === "assistant"
                        ? "outgoing"
                        : "incoming"
                    }`}
                  >
                    <p>{message.content}</p>
                    <small>
                      {new Date(
                        message.created_at
                      ).toLocaleString()}
                    </small>
                  </article>
                ))}

                {messages.length === 0 && (
                  <p>No messages in this conversation.</p>
                )}
              </div>

              <form
                className="message-reply"
                onSubmit={(event) => {
                  event.preventDefault();
                  void sendReply();
                }}
              >
                <input
                  value={reply}
                  onChange={(event) =>
                    setReply(event.target.value)
                  }
                  placeholder="Write your reply..."
                  maxLength={2000}
                />

                <button
                  type="submit"
                  disabled={!reply.trim() || sending}
                >
                  {sending ? "Sending..." : "Send"}
                </button>
              </form>
            </>
          ) : (
            <p>Select a conversation to view messages.</p>
          )}
        </div>
      </div>
    </section>
  );
}
