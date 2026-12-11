"use client";

import { supabase } from "@/lib/supabase";

type Props = {
  email?: string;
  onLogin: () => void;
};

export default function TopBar({ email, onLogin }: Props) {
  return (
    <header className="topbar">
      <span className="brand">
        <span className="brand-mark" aria-hidden>
          ◆
        </span>
        Team Comms Assistant
      </span>
      <div className="topbar-right">
        {email ? (
          <>
            <span className="muted small hide-sm">{email}</span>
            <button className="btn btn-ghost" onClick={() => supabase.auth.signOut()}>
              Log out
            </button>
          </>
        ) : (
          <button className="btn btn-ghost" onClick={onLogin}>
            Log in
          </button>
        )}
      </div>
    </header>
  );
}
