"""Chat with the assistant in the terminal: same prompt, PDF and memory as the app, no login or database.

Run from the repo root:
    backend/.venv/bin/python scripts/chat.py

Type a question and press Enter. Follow-ups remember the last 10 messages, like the app.
Commands: /new starts a fresh conversation, /quit exits.
"""

import sys
from pathlib import Path

BACKEND = Path(__file__).resolve().parent.parent / "backend"
sys.path.insert(0, str(BACKEND))

from dotenv import load_dotenv  # noqa: E402

load_dotenv(BACKEND / ".env")

import chain  # noqa: E402
from history import HISTORY_LIMIT  # noqa: E402


def main() -> None:
    print("Team Comms Assistant (terminal). /new = fresh conversation, /quit = exit.\n")
    history: list[dict] = []
    while True:
        try:
            question = input("You: ").strip()
        except (EOFError, KeyboardInterrupt):
            print()
            break
        if not question:
            continue
        if question == "/quit":
            break
        if question == "/new":
            history = []
            print("-- new conversation --\n")
            continue
        try:
            answer = chain.answer(question, history[-HISTORY_LIMIT:])
        except Exception as e:  # show the error and keep the conversation going
            print(f"[AI call failed: {e}]\n")
            continue
        print(f"\nAssistant: {answer}\n")
        history += [{"role": "user", "content": question}, {"role": "assistant", "content": answer}]


if __name__ == "__main__":
    main()
