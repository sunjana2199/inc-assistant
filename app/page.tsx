import Link from "next/link";

const topics = ["Which channel", "Reply times", "Who owns what", "Requesting work", "Code review", "Escalation"];

export default function Landing() {
  return (
    <main className="landing">
      <header className="topbar">
        <span className="brand">
          <span className="brand-mark" aria-hidden>
            ◆
          </span>
          Team Comms Assistant
        </span>
        <Link href="/login" className="btn btn-primary">
          Sign in
        </Link>
      </header>

      <section className="hero">
        <p className="eyebrow">For engineers at Meridian Pay</p>
        <h1>Not sure who to ask, or where? Ask here first.</h1>
        <p className="lead">
          Ask how the engineering teams work together: which channel to use, how fast people should reply, which team
          owns what, how to request work and when to escalate. Answers come only from the team communication guide,
          and you can ask follow-ups without repeating yourself.
        </p>
        <Link href="/login" className="btn btn-primary btn-lg">
          Sign in to ask a question
        </Link>
      </section>

      <section className="example card">
        <div className="example-q">
          <span className="role">You</span>
          My PR has had no review for two days. What do I do?
        </div>
        <div className="example-a">
          <span className="role">Assistant</span>
          <ul className="heading-list">
            {topics.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="facts">
        <div>
          <h3>Answers only from the guide</h3>
          <p>If the guide doesn&apos;t cover it, the assistant says so and points you to who can help, instead of guessing.</p>
        </div>
        <div>
          <h3>Remembers the conversation</h3>
          <p>Ask &ldquo;who leads that team?&rdquo; after a question and it knows which team you mean.</p>
        </div>
        <div>
          <h3>Shows its source</h3>
          <p>Every answer names the section of the guide it came from, so you can check it.</p>
        </div>
      </section>
    </main>
  );
}
