"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { Session as AuthSession } from "@supabase/supabase-js";
import AuthModal from "@/components/AuthModal";
import TopBar from "@/components/TopBar";
import { api, ApiError, type Message } from "@/lib/api";
import { supabase } from "@/lib/supabase";

const MAX = 4000;

const EXAMPLES = [
  "Which team owns login and sign-up?",
  "My PR has had no review for two days. What do I do?",
  "Should this be a Slack message or a meeting?",
];

export default function ChatHome() {
  // Login state, from Supabase Auth.
  const [auth, setAuth] = useState<AuthSession | null>(null);
  const [authKnown, setAuthKnown] = useState(false);
  const [showAuth, setShowAuth] = useState(false);

  // The user's conversation: their most recent session, created on their first message.
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [historyLoaded, setHistoryLoaded] = useState(false);

  // A question typed before logging in; sent automatically once they log in.
  const [pending, setPending] = useState<string | null>(null);

  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const userId = auth?.user.id;

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setAuth(data.session);
      setAuthKnown(true);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_event, s) => setAuth(s));
    return () => sub.subscription.unsubscribe();
  }, []);

  // When someone logs in, load their latest conversation. When they log out, clear the screen.
  useEffect(() => {
    setSessionId(null);
    setMessages([]);
    setHistoryLoaded(false);
    setError(null);
    if (!userId) return;
    let cancelled = false;
    (async () => {
      try {
        const sessions = await api.listSessions();
        const latest = sessions[0];
        if (latest && !cancelled) {
          const rows = await api.getMessages(latest.id);
          if (cancelled) return;
          setSessionId(latest.id);
          setMessages(rows);
        }
      } catch (e) {
        if (!cancelled) setError((e as ApiError).message);
      } finally {
        if (!cancelled) setHistoryLoaded(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [userId]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, sending]);

  const ask = useCallback(
    async (question: string) => {
      setError(null);
      setSending(true);
      setInput("");
      setMessages((m) => [...m, { role: "user", content: question }]);
      try {
        let id = sessionId;
        if (!id) {
          id = (await api.createSession()).id;
          setSessionId(id);
        }
        const res = await api.chat(id, question);
        setMessages((m) => [...m, { role: "assistant", content: res.answer, created_at: res.created_at }]);
      } catch (e) {
        const err = e as ApiError;
        // Not saved on the server, so remove the message and give the text back.
        setMessages((m) => m.slice(0, -1));
        setInput(question);
        if (err.status === 401) {
          setPending(question);
          setShowAuth(true);
        } else {
          setError(err.message);
        }
      } finally {
        setSending(false);
        inputRef.current?.focus();
      }
    },
    [sessionId],
  );

  // Send the question typed before login, once the user's history has loaded.
  useEffect(() => {
    if (pending && userId && historyLoaded && !sending) {
      const q = pending;
      setPending(null);
      ask(q);
    }
  }, [pending, userId, historyLoaded, sending, ask]);

  function send(text: string) {
    const question = text.trim();
    if (!question) return;
    if (question.length > MAX) {
      setError("Question must be 1 to 4000 characters.");
      return;
    }
    if (sending) return;
    if (!auth) {
      setInput(question);
      setPending(question);
      setShowAuth(true);
      return;
    }
    ask(question);
  }

  // Stable so the popup doesn't reset its messages on every render.
  const closeAuth = useCallback(() => {
    setShowAuth(false);
    setPending(null);
  }, []);

  const tooLong = input.length > MAX;
  const loadingHistory = !!userId && !historyLoaded;

  return (
    <div className="chat-shell">
      <TopBar email={auth?.user.email} onLogin={() => setShowAuth(true)} />

      <main className="chat-scroll">
        <div className="chat-inner">
          {loadingHistory && <p className="muted center">Loading your conversation…</p>}

          {!loadingHistory && messages.length === 0 && (
            <div className="chat-empty">
              <h1>Not sure who to ask, or where?</h1>
              <p className="muted">
                Ask how Meridian Pay&apos;s engineering teams work together: channels, reply times, who owns what,
                requesting work, code review, meetings and escalation. Answers come only from the team communication
                guide.
              </p>
              <div className="examples">
                {EXAMPLES.map((ex) => (
                  <button key={ex} className="chip" onClick={() => send(ex)} disabled={sending}>
                    {ex}
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((m, i) => (
            <div key={m.id ?? `local-${i}`} className={`msg msg-${m.role}`}>
              {m.role === "user" ? (
                <div className="bubble">{m.content}</div>
              ) : (
                <div className="answer card">
                  <div className="md">
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>{m.content}</ReactMarkdown>
                  </div>
                </div>
              )}
            </div>
          ))}

          {sending && (
            <div className="msg msg-assistant">
              <div className="answer card thinking">Checking the guide…</div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>
      </main>

      <form
        className="composer"
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
      >
        <div className="composer-inner">
          {error && <p className="error">{error}</p>}
          <div className="composer-row">
            <textarea
              ref={inputRef}
              value={input}
              placeholder="Ask a question…"
              rows={2}
              autoFocus
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  send(input);
                }
              }}
            />
            <button className="btn btn-primary" type="submit" disabled={sending || !input.trim() || tooLong}>
              Send
            </button>
          </div>
          <p className={`small ${tooLong ? "error-text" : "muted"}`}>
            {input.length}/{MAX} · Enter to send, Shift+Enter for a new line
            {authKnown && !auth && " · You'll be asked to log in when you send"}
          </p>
        </div>
      </form>

      <AuthModal
        open={showAuth}
        reason={pending ? "Log in or sign up to send your question. It will be sent as soon as you're in." : undefined}
        onClose={closeAuth}
        onAuthed={() => setShowAuth(false)}
      />
    </div>
  );
}
