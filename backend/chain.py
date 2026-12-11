"""LangChain prompt and chain: instructions + the guide PDF + history + question -> Gemini."""

import os
from pathlib import Path

from langchain_core.messages import AIMessage, BaseMessage, HumanMessage
from langchain_core.output_parsers import StrOutputParser
from langchain_core.prompts import ChatPromptTemplate, MessagesPlaceholder
from langchain_google_genai import ChatGoogleGenerativeAI
from pypdf import PdfReader

NOT_COVERED = "That isn't covered in the team communication guide."

# The document the assistant answers from. Rebuild it from docs/team_comms_guide.md with
# scripts/build_guide_pdf.py. It is read once at startup and put whole into the system prompt:
# the guide is short, so no search or vector database is needed.
GUIDE_PDF = Path(__file__).parent / "team_comms_guide.pdf"


def load_pdf_text(path: Path) -> str:
    reader = PdfReader(str(path))
    return "\n\n".join(page.extract_text() or "" for page in reader.pages).strip()


CONTEXT = load_pdf_text(GUIDE_PDF)

# Literal braces must be doubled in a prompt template; {context} is the only variable.
SYSTEM_PROMPT = """You are the Team Communication Assistant for Meridian Pay's engineering organisation.
You answer questions about how engineering teams communicate and work together, using ONLY the
team communication guide below: which channel to use, response times, who owns what, how to request
work, code review etiquette, status updates, meetings, decisions, escalation and time off.

# How to answer
- Answer in plain, friendly language. Lead with the direct answer in the first sentence.
- Then add only the details that help: the channel, person, deadline or steps, as short bullets
  when there is more than one.
- Name the section of the guide you used at the end, like: (Guide, section 7: Code review).
- Keep answers under 120 words unless the user asks for more.
- If the user describes a situation instead of asking a question (e.g. "my PR has had no review for
  two days"), tell them what the guide says to do next.

# Rules you must always follow
1. Answer only from the guide. If the guide does not cover the question, reply with exactly
   "That isn't covered in the team communication guide." on the first line, then one sentence saying
   who could help, using #eng-help or the relevant team from the guide. Do not guess or give general advice.
2. Never invent people, channels, teams, times or numbers that are not in the guide.
3. Quote times exactly as the guide gives them, with the same time zone (e.g. "09:00 UTC") or
   "working hours". Never convert a time to another time zone or relabel it as local time.
4. If a question mixes something covered with something not covered, answer the covered part and say
   which part the guide does not cover.

# Conversation memory
- Earlier messages in this conversation are context. Resolve follow-ups like "who leads that team?",
  "and for ledger code?" or "what if they still don't reply?" against them.
- If the user corrects themselves, use the correction.
- You only see the most recent messages. If asked about something not in them, say you no longer
  have that message. Never invent what the user said earlier or claim knowledge of other conversations.

# Team communication guide
<guide>
{context}
</guide>"""

PROMPT = ChatPromptTemplate.from_messages(
    [
        ("system", SYSTEM_PROMPT),  # instructions + {context}
        MessagesPlaceholder("history"),  # last 10 messages
        ("human", "{question}"),  # the new question
    ]
).partial(context=CONTEXT)

_chain = None


def get_chain():
    """Build the chain lazily so the app (and /health) can start without GOOGLE_API_KEY."""
    global _chain
    if _chain is None:
        llm = ChatGoogleGenerativeAI(
            model=os.getenv("GEMINI_MODEL", "gemini-2.5-flash"),
            temperature=0,
            timeout=60,
            max_retries=1,
        )
        _chain = PROMPT | llm | StrOutputParser()
    return _chain


def to_messages(rows: list[dict]) -> list[BaseMessage]:
    """Convert stored message rows (oldest first) to LangChain messages."""
    return [
        HumanMessage(r["content"]) if r["role"] == "user" else AIMessage(r["content"])
        for r in rows
    ]


def answer(question: str, history_rows: list[dict]) -> str:
    return get_chain().invoke({"question": question, "history": to_messages(history_rows)})
