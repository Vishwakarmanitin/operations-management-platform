import { useState } from "react";
import { apiRequest } from "../services/api";

interface Message {
  role: "user" | "assistant";
  content: string;
}
interface ChatProps {
  messages: Message[];
  setMessages: React.Dispatch<React.SetStateAction<Message[]>>;
}

function Chat({ messages, setMessages }: ChatProps) {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSend = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const message = input.trim();

    if (!message || loading) return;

    const updatedMessages: Message[] = [
      ...messages,
      { role: "user", content: message },
    ];

    setMessages(updatedMessages);
    setInput("");
    setError("");
    setLoading(true);

    try {
      const response = await apiRequest<{
        reply: string;
        history: Message[];
      }>("/chat", {
        method: "POST",
        body: JSON.stringify({
          message,
          history: messages,
        }),
      });

      setMessages(response.data.history);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to connect to the AI assistant."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="page-container">
      <div className="page-heading">
        <div>
          <h1>AI Operations Assistant</h1>
          <p>Ask questions about customers, shipments and operations.</p>
        </div>
      </div>

      <div className="chat-container">
        <div className="chat-messages">
          {messages.length === 0 && (
            <div className="chat-empty">
              <div className="chat-empty-icon">✦</div>
              <h2>How can I help you?</h2>
              <p>
                Ask me about shipment tracking, customer management or
                logistics operations.
              </p>
              <div className="chat-suggestions">
                <button
                  type="button"
                  onClick={() => setInput("How can I track a shipment?")}
                >
                  How can I track a shipment?
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setInput("What are the different shipment statuses?")
                  }
                >
                  Explain shipment statuses
                </button>
              </div>
            </div>
          )}

          {messages.map((message, index) => (
            <div
              key={index}
              className={`chat-message ${
                message.role === "user" ? "user-message" : "assistant-message"
              }`}
            >
              <div className="chat-avatar">
                {message.role === "user" ? "You" : "AI"}
              </div>
              <div className="chat-bubble">{message.content}</div>
            </div>
          ))}

          {loading && (
            <div className="chat-message assistant-message">
              <div className="chat-avatar">AI</div>
              <div className="chat-bubble">Thinking...</div>
            </div>
          )}
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        <form className="chat-input-form" onSubmit={handleSend}>
          <input
            type="text"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Ask something about your operations..."
            disabled={loading}
          />
          <button
            type="submit"
            className="primary-button"
            disabled={loading || !input.trim()}
          >
            Send
          </button>
        </form>

        <p className="chat-disclaimer">
          AI responses may require an active provider API subscription.
        </p>
      </div>
    </section>
  );
}

export default Chat;
