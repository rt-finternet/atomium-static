import { useState, useRef, useEffect } from "react";
import PortalLayout from "@/components/PortalLayout";
import { Button } from "@/components/ui/button";
import { usePinAuth } from "@/hooks/usePinAuth";
import { Link } from "wouter";
import {
  Sparkles,
  Lock,
  Send,
  Loader2,
  User,
  Bot,
  RotateCcw,
} from "lucide-react";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

const SUGGESTED_PROMPTS = [
  "What is EuroclearN and how does it differ from the current Euroclear infrastructure?",
  "Explain the UNITS protocol three-plane architecture",
  "How do Token Programs replace traditional securities lifecycle management?",
  "What is the difference between proxy mode and native mode tokenisation?",
  "How does UILP enable atomic cross-CSD settlement?",
  "Explain the six Verifiable Credential types and their roles",
  "How does Continuous Economic Entitlement eliminate manufactured dividends?",
  "What is the migration roadmap from legacy to EuroclearN?",
  "How do P-tokets compare to ETFs? What is the cost advantage?",
  "Explain the structured notes opportunity with EUR 1,000 minimum tickets",
  "How does VC-06 automate withholding tax across jurisdictions?",
  "What is the commercial framework and revenue model for EuroclearN?",
  "How does EuroclearN integrate with the digital euro?",
  "What is the Collateral Highway transformation under EuroclearN?",
  "How does the credential model enable compliance by construction?",
  "What are the 10 UNITS-enabled opportunities for structured note distributors?",
];

function MarkdownContent({ content }: { content: string }) {
  // Simple markdown rendering for bold, italic, headers, lists, code
  const html = content
    .replace(/### (.*?)$/gm, '<h3 class="text-base font-semibold mt-3 mb-1">$1</h3>')
    .replace(/## (.*?)$/gm, '<h2 class="text-lg font-semibold mt-4 mb-2">$1</h2>')
    .replace(/# (.*?)$/gm, '<h1 class="text-xl font-bold mt-4 mb-2">$1</h1>')
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/`(.*?)`/g, '<code class="bg-secondary/50 px-1.5 py-0.5 rounded text-xs">$1</code>')
    .replace(/^- (.*?)$/gm, '<li class="ml-4 list-disc text-sm">$1</li>')
    .replace(/^\d+\. (.*?)$/gm, '<li class="ml-4 list-decimal text-sm">$1</li>')
    .replace(/\n\n/g, '<br/><br/>')
    .replace(/\n/g, '<br/>');

  return (
    <div
      className="prose prose-sm max-w-none text-sm leading-relaxed font-sans"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

export default function AIChat() {
  const { isAuthenticated, user } = usePinAuth();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async (content: string) => {
    if (!content.trim() || loading) return;

    const userMessage: ChatMessage = { role: "user", content: content.trim() };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          message: content.trim(),
          history: messages.slice(-10),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to get response");
      }

      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: data.reply },
      ]);
    } catch (err: any) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: `I apologize, I encountered an error: ${err.message}. Please try again.`,
        },
      ]);
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  // Unauthenticated view
  if (!isAuthenticated) {
    return (
      <PortalLayout>
        <div className="container py-8 lg:py-12 max-w-3xl">
          <div className="mb-8">
            <h1 className="text-2xl lg:text-3xl font-bold text-foreground mb-2">
              AI Assistant
            </h1>
            <p className="text-muted-foreground font-sans">
              Ask anything about EuroclearN, UNITS Protocol, or the migration
              roadmap.
            </p>
            <div className="ec-divider mt-4" />
          </div>

          <div className="flex flex-col items-center justify-center py-16">
            <div className="w-16 h-16 rounded-2xl ec-red-gradient flex items-center justify-center mb-6 shadow-lg">
              <Lock className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-xl font-semibold text-foreground mb-3 font-sans">
              Sign In Required
            </h2>
            <p className="text-muted-foreground text-center max-w-md font-sans leading-relaxed mb-6">
              The AI Assistant is available to authenticated users. Sign in with
              your email to start a conversation about EuroclearN.
            </p>
            <Link href="/login">
              <Button className="ec-red-gradient text-white border-0 hover:opacity-90 font-sans rounded-full px-8">
                Sign In to Chat
              </Button>
            </Link>

            <div className="brand-card p-6 max-w-lg w-full mt-8">
              <p className="text-sm font-semibold text-foreground mb-3 font-sans flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#CC3333]" />
                Sample questions the AI can answer:
              </p>
              <div className="grid gap-2">
                {SUGGESTED_PROMPTS.slice(0, 6).map((prompt, i) => (
                  <div
                    key={i}
                    className="text-left p-3 rounded-lg bg-secondary/50 text-xs text-muted-foreground font-sans"
                  >
                    {prompt}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </PortalLayout>
    );
  }

  // Authenticated chat view
  return (
    <PortalLayout>
      <div className="container py-4 lg:py-6 max-w-3xl flex flex-col" style={{ minHeight: "calc(100vh - 180px)" }}>
        {/* Header */}
        <div className="mb-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl lg:text-2xl font-bold text-foreground font-sans">
                AI Assistant
              </h1>
              <p className="text-muted-foreground text-sm font-sans">
                Ask anything about EuroclearN
              </p>
            </div>
            {messages.length > 0 && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => setMessages([])}
                className="font-sans text-xs"
              >
                <RotateCcw className="w-3 h-3 mr-1" />
                New Chat
              </Button>
            )}
          </div>
          <div className="ec-divider mt-3" />
        </div>

        {/* Messages area */}
        <div className="flex-1 overflow-y-auto space-y-4 pb-4">
          {messages.length === 0 && (
            <div className="py-8">
              <div className="text-center mb-6">
                <div className="w-12 h-12 rounded-xl ec-red-gradient flex items-center justify-center mx-auto mb-3 shadow-md">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <p className="text-sm text-muted-foreground font-sans">
                  Hello{user?.name ? `, ${user.name}` : ""}! Choose a question
                  below or type your own.
                </p>
              </div>
              <div className="grid gap-2 sm:grid-cols-2">
                {SUGGESTED_PROMPTS.slice(0, 8).map((prompt, i) => (
                  <button
                    key={i}
                    onClick={() => sendMessage(prompt)}
                    className="text-left p-3 rounded-lg border border-border hover:border-[#CC3333]/30 hover:bg-[#CC3333]/5 transition-all text-xs text-muted-foreground hover:text-foreground font-sans"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((msg, i) => (
            <div
              key={i}
              className={`flex gap-3 ${msg.role === "user" ? "justify-end" : ""}`}
            >
              {msg.role === "assistant" && (
                <div className="w-7 h-7 rounded-lg ec-red-gradient flex items-center justify-center shrink-0 mt-0.5">
                  <Bot className="w-4 h-4 text-white" />
                </div>
              )}
              <div
                className={`max-w-[85%] rounded-xl px-4 py-3 ${
                  msg.role === "user"
                    ? "bg-[#002FA7] text-white"
                    : "bg-secondary/50 text-foreground"
                }`}
              >
                {msg.role === "assistant" ? (
                  <MarkdownContent content={msg.content} />
                ) : (
                  <p className="text-sm font-sans">{msg.content}</p>
                )}
              </div>
              {msg.role === "user" && (
                <div className="w-7 h-7 rounded-lg bg-[#002FA7]/10 flex items-center justify-center shrink-0 mt-0.5">
                  <User className="w-4 h-4 text-[#002FA7]" />
                </div>
              )}
            </div>
          ))}

          {loading && (
            <div className="flex gap-3">
              <div className="w-7 h-7 rounded-lg ec-red-gradient flex items-center justify-center shrink-0">
                <Bot className="w-4 h-4 text-white" />
              </div>
              <div className="bg-secondary/50 rounded-xl px-4 py-3">
                <div className="flex items-center gap-2 text-sm text-muted-foreground font-sans">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Thinking...
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input area */}
        <div className="border-t border-border pt-4 mt-auto">
          <form onSubmit={handleSubmit} className="flex gap-2">
            <textarea
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask about EuroclearN, UNITS Protocol, P-Tokets..."
              className="flex-1 resize-none rounded-xl border border-border bg-background px-4 py-3 text-sm font-sans focus:outline-none focus:ring-2 focus:ring-[#CC3333]/20 focus:border-[#CC3333]/40 min-h-[44px] max-h-[120px]"
              rows={1}
              disabled={loading}
            />
            <Button
              type="submit"
              disabled={loading || !input.trim()}
              className="ec-red-gradient text-white border-0 hover:opacity-90 rounded-xl px-4 self-end"
            >
              <Send className="w-4 h-4" />
            </Button>
          </form>
          <p className="text-[10px] text-muted-foreground text-center mt-2 font-sans">
            AI responses are generated based on the EuroclearN proposal. Always
            verify critical information.
          </p>
        </div>
      </div>
    </PortalLayout>
  );
}
