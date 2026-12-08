import { Module } from '../../core/models/content.models';

export const aiAgentsModule: Module = {
  slug: 'ai-agents',
  title: 'AI Agents',
  short: 'Agents',
  stage: 15,
  level: 'advanced',
  tagline: 'Loops, tools, memory, coordination, and the problem of making them reliable.',
  description:
    'An agent is a model in a loop with tools and a goal. The concepts are simple; making one ' +
    'dependable is not. This stage covers the engineering: state, error handling, limits, ' +
    'evaluation and guardrails, rather than promoting any particular framework.',
  topics: [
    {
      slug: 'what-is-an-agent',
      title: 'What an agent actually is',
      module: 'ai-agents',
      level: 'advanced',
      minutes: 9,
      summary: 'The agent loop, the difference between a workflow and an agent, and when to use each.',
      why: 'Much of what gets sold as an \'agent\' is a fixed pipeline with a language model inside it, and that is often the better design. Knowing the difference stops you adding unpredictability you did not need.',
      prerequisites: ['structured-output-and-tools'],
      outcomes: [
        'Describe the perceive–decide–act loop',
        'Choose between a fixed workflow and a loop that decides for itself',
        'Set the limits every loop needs before it runs',
      ],
      tags: ['agents', 'loops', 'workflows'],
      blocks: [
        { kind: 'visual', id: 'agent-loop', caption: 'The loop: look, decide, act, then look again.' },
        {
          kind: 'text',
          body: 'An agent gets a goal, decides on an action, carries it out through a tool, looks at the result, and repeats until it thinks the goal is met or a limit stops it. The model makes the decisions. Your code does everything else, and everything else is where reliability comes from.',
        },
        {
          kind: 'text',
          body: 'One run makes this less abstract. A customer asks a support agent, "Why was I charged twice in March?" The model\'s first decision is to call the billing tool for that customer\'s March invoices. Two identical charges come back, on the 3rd and the 4th. The model reads that and decides it needs to know whether either was refunded, so it calls the refunds tool. Nothing comes back. Now it has enough to answer: the second charge looks like a duplicate, and it offers to raise a refund. That was three model calls and two tool calls. Nobody wrote "check refunds after invoices" anywhere. The model picked that step because of what the first tool returned, and that choice is the whole difference between an agent and a script.',
        },
        {
          kind: 'table',
          head: ['', 'Workflow', 'Agent'],
          rows: [
            ['Control flow', 'You write it', 'The model chooses it'],
            ['Predictability', 'High', 'Low'],
            ['Debugging', 'Straightforward', 'Hard, because the path is different every run'],
            ['Cost per request', 'Known', 'Variable'],
            ['Fits', 'Known task shapes', 'Open-ended tasks where you cannot know the steps in advance'],
          ],
        },
        {
          kind: 'note',
          tone: 'tip',
          title: 'Use the most restricted design that solves the problem',
          body: 'Classify, then retrieve, then answer is a workflow, and it will be cheaper, faster and easier to debug than an agent given three tools and told to work it out. Use a loop that decides for itself only when the number of steps really depends on what turns up along the way.',
        },
        {
          kind: 'code',
          lang: 'python',
          caption: 'A loop with the limits that make it safe to run',
          code: `MAX_STEPS = 8
MAX_TOKENS_BUDGET = 60_000


def run(goal: str) -> str:
    messages = [{"role": "user", "content": goal}]
    spent = 0

    for step in range(MAX_STEPS):
        reply = llm(messages, tools=TOOLS)
        spent += reply.usage.total_tokens

        if spent > MAX_TOKENS_BUDGET:
            return "Stopped: token budget exhausted."
        if not reply.tool_calls:
            return reply.text

        messages.append(reply.as_message())
        for call in reply.tool_calls:
            # Every tool result, including failures, goes back as an observation.
            result = execute(call)          # validates args and authorisation
            messages.append({"role": "tool", "tool_call_id": call.id, "content": result})

    return "Stopped: step limit reached without a final answer."`,
        },
        {
          kind: 'text',
          body: 'Both limits are there because of things that really happen. A model that keeps getting the same error back will often try the same call again, and without a step limit it can keep going until something times out, with you paying for every attempt. One long, wandering conversation can cost more than a hundred ordinary ones, and the token budget stops that. Notice too that a failed tool call goes back to the model as a normal result. Hiding the error does not make the problem go away. It just leaves the model guessing about what happened.',
        },
        {
          kind: 'quiz',
          quiz: {
            id: 'ag-1',
            prompt: 'An agent repeats the same failing tool call until it times out. What is missing?',
            options: [
              'A larger model',
              'A step limit, plus feeding the error back as something the model has to respond to differently',
              'A higher temperature',
              'More tools',
            ],
            answer: 1,
            explanation:
              'Loops need hard stops and useful failure messages. A bare \'error\' just invites another retry. The error text plus a visible count of attempts gives the model something to act on, and the limit makes sure the loop ends either way.',
          },
        },
      ],
      resources: [
        { label: 'Anthropic: building effective agents', url: 'https://www.anthropic.com/research/building-effective-agents', kind: 'docs' },
        { label: 'ReAct paper', url: 'https://arxiv.org/abs/2210.03629', kind: 'paper' },
      ],
      related: ['tool-calling', 'agent-reliability'],
    },
    {
      slug: 'tool-calling',
      title: 'Tools: design, execution and errors',
      module: 'ai-agents',
      level: 'advanced',
      minutes: 11,
      summary: 'What makes a tool easy for a model to use, and how to handle failures inside a loop.',
      why: 'Tools are the only way an agent can change anything. How they are designed decides whether the agent succeeds, and how they are built decides whether a mistake can be undone.',
      prerequisites: ['what-is-an-agent'],
      outcomes: [
        'Write tool definitions that a model picks correctly',
        'Return errors that lead to a fix rather than endless retries',
        'Decide which actions need a person to approve them',
      ],
      tags: ['tools', 'function calling', 'errors'],
      blocks: [
        { kind: 'flow', id: 'tool-calling' },

        {
          kind: 'text',
          body: 'A language model cannot look anything up, cannot do arithmetic reliably, and cannot change anything in the world. Tool calling fixes this: you describe the functions available, and instead of answering in words the model can answer with a structured request to run one.',
        },
        {
          kind: 'text',
          body: 'The key thing to understand is that **the model never runs anything itself**. It outputs a name and a JSON object of arguments. Your code decides whether to run it, runs it, and passes the result back. Every security guarantee in the system lives on your side of that line. The model only suggests. It does not act.',
        },
        {
          kind: 'steps',
          items: [
            { title: 'Describe the tools', body: 'Each tool gets a name, a description and a JSON schema for its arguments. The description is really part of the prompt, not documentation: it is how the model decides when the tool fits.' },
            { title: 'The model proposes a call', body: 'It returns a request to use a tool instead of text, with arguments it thinks match the schema.' },
            { title: 'You validate and execute', body: 'Check the arguments, apply permissions, and run the function. Never pass the arguments straight into a shell command, a database query or a file path.' },
            { title: 'Return the result', body: 'Add the output to the conversation and call the model again. It now writes an answer or asks for another tool.' },
          ],
        },
        {
          kind: 'heading',
          text: 'What makes tools work, or fail',
        },
        {
          kind: 'text',
          body: 'Failures are nearly always problems with the descriptions, not the model. Two tools with overlapping descriptions get mixed up. A tool with vague parameters gets called with made-up values. A tool with fifteen optional parameters gets called wrongly more often than one with three required ones. Write each description for a capable stranger who knows nothing else about your system.',
        },
        {
          kind: 'note',
          tone: 'warn',
          title: 'Arguments are untrusted input',
          body: 'The arguments are generated text, and the text that shaped them may have come from a web page or a document. Treat every field as hostile: check it against the schema, limit number ranges, allow only known ids, and never paste values straight into SQL, shell commands or file paths. A tool that deletes or sends anything should ask for confirmation, however confident the call looks.',
        },
        {
          kind: 'list',
          items: [
            '**One clear job each.** `search_orders` and `refund_order` beat a single `manage_orders(action)`.',
            '**Descriptions written for a new colleague.** What it does, when to use it, what it returns, and what it will not do.',
            '**Typed, restricted parameters.** Fixed lists of options instead of free text, and exact formats for dates and ids.',
            '**Not too many.** Twenty tools in one prompt makes the model worse at choosing. Group them by stage and only offer what the current step needs.',
            '**Safe to repeat where possible.** A retry must not create a second refund.',
          ],
        },
        {
          kind: 'code',
          lang: 'python',
          caption: 'A tool definition, and an error worth sending back',
          code: `TOOL = {
    "name": "get_order_status",
    "description": (
        "Look up the current status of a customer order. "
        "Use when the user asks where an order is or whether it shipped. "
        "Returns status, carrier and estimated delivery date. "
        "Does not modify the order."
    ),
    "input_schema": {
        "type": "object",
        "properties": {
            "order_id": {"type": "string", "pattern": "^ORD-[0-9]{6}$"},
        },
        "required": ["order_id"],
    },
}


def get_order_status(order_id: str, user_id: str) -> dict:
    order = db.orders.find(order_id)
    if order is None:
        # Actionable: tells the model what to do next, not just that it failed.
        return {"error": "not_found",
                "message": f"No order {order_id}. Ask the user to confirm the id, "
                           f"or use search_orders with their email."}
    if order.user_id != user_id:
        # Authorisation is enforced here, never in the prompt.
        return {"error": "forbidden", "message": "This order belongs to another account."}
    return {"status": order.status, "carrier": order.carrier, "eta": order.eta}`,
        },
        {
          kind: 'note',
          tone: 'warn',
          title: 'Draw the line at actions that cannot be undone',
          body: 'Reading can happen on its own. Anything that moves money, sends messages, deletes data or changes permissions should need clear confirmation, or be prepared as a proposal for a person to approve. An agent that can email customers without supervision is one prompt injection away from an incident.',
        },
        {
          kind: 'quiz',
          quiz: {
            id: 'tool-2',
            prompt: 'Which tool set will an agent use most accurately?',
            options: [
              'One `execute(command)` tool that can do anything',
              'Four narrow tools with typed parameters and clear descriptions',
              'Twenty-five tools covering every endpoint',
              'Tools with no descriptions, named after the API endpoints',
            ],
            answer: 1,
            explanation:
              'The model picks tools less accurately as the choice grows and as descriptions get vaguer. A small set of clear, well-described tools is the most reliable setup, and the easiest to secure.',
          },
        },
      ],
      resources: [
        { label: 'Anthropic tool use', url: 'https://docs.anthropic.com/en/docs/agents-and-tools/tool-use/overview', kind: 'docs' },
        { label: 'Model Context Protocol', url: 'https://modelcontextprotocol.io/', kind: 'docs' },
      ],
      related: ['agent-memory-and-state', 'security-and-privacy'],
    },
    {
      slug: 'agent-memory-and-state',
      title: 'Memory, state and orchestration',
      module: 'ai-agents',
      level: 'advanced',
      minutes: 9,
      summary: 'What an agent remembers, where that is kept, and how work with many steps is coordinated.',
      why: 'Context windows have a limit and loops can run long. Where the state is kept decides whether an agent can be resumed, audited and debugged, or whether one crash loses everything.',
      prerequisites: ['what-is-an-agent'],
      outcomes: [
        'Separate working memory, session memory and long-term memory',
        'Keep lasting state outside the context window',
        'Choose between one agent and several agents working together',
      ],
      tags: ['memory', 'state', 'multi-agent', 'orchestration'],
      blocks: [
        {
          kind: 'text',
          body: 'A language model has no memory between calls. Each request starts from nothing, and whatever you send in the context window is all it knows. So when people talk about an agent "remembering", what they really mean is that your code saved something and put it back into a later prompt. The design question is what to save, where, and for how long.',
        },
        {
          kind: 'table',
          head: ['Kind', 'Holds', 'Lives in', 'Lifetime'],
          rows: [
            ['Working', 'The current loop\'s messages and tool results', 'The context window', 'One request'],
            ['Session', 'Conversation history', 'A database, windowed or summarised', 'One conversation'],
            ['Long-term', 'Facts and preferences worth recalling', 'A store, retrieved when relevant', 'Indefinite'],
            ['Task state', 'Progress so far, files produced, and what has already run', 'Your database', 'Until the task completes'],
          ],
        },
        {
          kind: 'text',
          body: 'A useful rule: the further down this table you go, the more carefully you must choose what goes in. Working memory can hold everything for one request. Long-term memory should hold only facts worth recalling months later, because every wrong or out-of-date fact saved there will keep being fed back to the model as if it were true.',
        },
        {
          kind: 'note',
          tone: 'tip',
          title: 'The context window is not a database',
          body: 'Anything that has to survive a crash, a restart or an audit belongs in permanent storage. The context window should hold only what the current decision needs. This is also what lets you look inside a long-running agent while it works.',
        },
        { kind: 'heading', text: 'Orchestration patterns' },
        {
          kind: 'text',
          body: 'Once one agent works, the next temptation is to add more. Most of the time the answer is not more agents but a better shape: send each request to the right handler, or break the job into fixed steps. The list goes from simplest to most complex, and each step down costs more to debug.',
        },
        {
          kind: 'list',
          items: [
            '**One agent, many tools**: the simplest thing that works. Start here.',
            '**Chain**: a fixed sequence of specialised calls. Predictable and easy to test.',
            '**Router**: one classifying call sends the request to a specialised handler. Cheap and very effective.',
            '**Orchestrator and workers**: a planner splits up the work, workers do the pieces in parallel, and the results are combined. Good for research and tasks across many documents.',
            '**Reflection**: a second pass reviews the first. Improves writing and code, and roughly doubles the cost.',
          ],
        },
        {
          kind: 'note',
          tone: 'warn',
          title: 'Multi-agent multiplies failure modes',
          body: 'Every handover is a chance to lose context and double the cost. Add a second agent when one agent clearly cannot do the job, not because the architecture diagram looks better with more boxes.',
        },
        {
          kind: 'quiz',
          quiz: {
            id: 'mem-1',
            prompt: 'A long-running agent crashes at step 40 of 60 and restarts from scratch. What was missing?',
            options: [
              'A larger context window',
              'Task state saved outside the context, so finished steps and their outputs can be picked up again',
              'More tools',
              'A different model',
            ],
            answer: 1,
            explanation:
              'Progress kept only in the message history disappears when the process dies. Saving each finished step to permanent storage means the run can be resumed and checked afterwards.',
          },
        },
      ],
      resources: [
        { label: 'LangGraph documentation', url: 'https://langchain-ai.github.io/langgraph/', kind: 'docs' },
        { label: 'LlamaIndex agents', url: 'https://docs.llamaindex.ai/en/stable/use_cases/agents/', kind: 'docs' },
      ],
      related: ['agent-reliability', 'observability-and-evals'],
    },
    {
      slug: 'agent-reliability',
      title: 'Reliability, guardrails and evaluation',
      module: 'ai-agents',
      level: 'expert',
      minutes: 11,
      summary: 'Making an unpredictable loop safe to put in front of real users.',
      why: 'The gap between an agent demo and an agent product is all about reliability. A 90% success rate per step becomes a 35% success rate over ten steps.',
      prerequisites: ['agent-memory-and-state', 'tool-calling'],
      outcomes: [
        'Reason about compounding step failure',
        'Put guardrails at the right level',
        'Judge an agent on the path it took, not just on its final answer',
      ],
      tags: ['reliability', 'guardrails', 'evaluation', 'agents'],
      blocks: [

        {
          kind: 'text',
          body: 'An agent multiplies the failure rate of its steps. One call that is right 95% of the time is usually fine. Ten calls in a row at 95% each succeed from start to finish only about 60% of the time. Most reliability work on agents is about not letting that pile up unchecked.',
        },
        {
          kind: 'math',
          expr: '0.95¹⁰ ≈ 0.60',
          note: 'These numbers are why long chains of independent steps are impractical. Either make each step more reliable, shorten the chain, or add checks that catch a bad step before it spreads.',
        },
        {
          kind: 'heading',
          text: 'The ways agents fail that are worth designing against',
        },
        {
          kind: 'text',
          body: 'Agents fail in familiar ways. They **loop**, calling the same tool with the same arguments forever. They **drift**, slowly losing track of the original goal over a long context. They **make up tool results** when a call fails and the error is not shown clearly. They **over-plan**, building elaborate sequences for something that needed one step. And they **give up quietly**, returning a believable summary of work they never did.',
        },
        {
          kind: 'list',
          items: [
            '**Limit everything.** A maximum number of steps, a time budget and a token budget, enforced in your loop code instead of just asked for in the prompt.',
            '**Spot repeats.** Hash the tool name and arguments, and if the same call keeps coming back, break out instead of letting it spin.',
            '**Make errors readable.** Return a short, specific error the model can act on. A stack trace invites guessing, while \'file not found: report.csv\' invites a fix.',
            '**Repeat the goal.** Keep the original goal fixed in the context so a long run cannot drift away from it.',
            '**Save progress.** Record what worked so a failure resumes instead of starting over, which matters once steps have real effects.',
          ],
        },
        {
          kind: 'note',
          tone: 'warn',
          title: 'A person approving beats a clever prompt',
          body: 'For anything that cannot be undone (sending, paying, deleting, publishing), no prompt makes running it automatically safe, because the possible damage has no limit while the time saved is one click. Put a confirmation step in the way and say plainly what is about to happen.',
        },
        {
          kind: 'text',
          body: 'The most effective reliability measure is usually about structure, not cleverness: limit the agent to the shortest chain that solves the problem. A workflow with three fixed steps and one model call in the middle beats a free-running agent on almost every production task, and you can test it.',
        },
        {
          kind: 'math',
          expr: '0.95¹⁰ ≈ 0.60',
          note: 'A step that works 95% of the time, done ten times, is a task that works 60% of the time. Long agent chains need each step to be far more reliable than feels necessary.',
        },
        {
          kind: 'list',
          items: [
            '**Shorten the chain.** Fewer steps is the most effective reliability measure you have.',
            '**Check every tool result** before it goes back into the loop, instead of trusting it later on.',
            '**Make actions safe to repeat** and send an idempotency key, so a retry cannot charge someone twice.',
            '**Limit everything**: steps, tokens, time and spending per task.',
            '**Checkpoint** after each successful step.',
            '**Fail loudly.** A clear \'I could not finish this\' beats a confident made-up result.',
          ],
        },
        {
          kind: 'table',
          head: ['Guardrail', 'Placement', 'Catches'],
          rows: [
            ['Input validation', 'Before the model', 'Injection attempts, oversized input and the wrong language'],
            ['Schema validation', 'On every tool call', 'Malformed or out-of-range arguments'],
            ['Authorisation', 'Inside the tool', 'Access the current user is not allowed'],
            ['Output filtering', 'After generation', 'Leaked secrets, PII, unsafe content'],
            ['Human approval', 'Before irreversible actions', 'Everything else that got through'],
            ['Budget limits', 'Around the loop', 'Runaway cost'],
          ],
        },
        { kind: 'heading', text: 'Evaluating an agent' },
        {
          kind: 'text',
          body: 'Checking only the final answer hides how it was reached. Check the **path** too: did it pick the right tools, in a sensible order, without needless steps, and did it recover from errors? Log every run as a trace you can replay, and turn each failure in production into a test case.',
        },
        {
          kind: 'quiz',
          quiz: {
            id: 'rel-1',
            prompt: 'An agent completes 12 tool steps with 92% per-step reliability. Rough end-to-end success rate?',
            options: ['About 92%', 'About 37%', 'About 80%', 'About 60%'],
            answer: 1,
            explanation:
              '0.92¹² ≈ 0.37. This compounding is why production agents are short, save their progress and check every step, instead of being long and trusting.',
          },
        },
      ],
      resources: [
        { label: 'OWASP Top 10 for LLM Applications', url: 'https://owasp.org/www-project-top-10-for-large-language-model-applications/', kind: 'docs' },
        { label: 'LangSmith tracing and evaluation', url: 'https://docs.smith.langchain.com/', kind: 'tool' },
      ],
      related: ['security-and-privacy', 'observability-and-evals'],
    },
    {
      slug: 'orchestration-frameworks',
      title: 'Orchestration frameworks: LangChain, LangGraph and MCP',
      module: 'ai-agents',
      level: 'advanced',
      minutes: 9,
      summary:
        'What the frameworks actually give you (joining steps together, state, saving progress and a standard way to offer tools), and when plain code is better.',
      why: 'Frameworks save real time on plumbing and waste real time when you end up fighting them. Knowing which problem each one solves lets you choose on purpose instead of by whichever tutorial you read.',
      prerequisites: ['agent-memory-and-state', 'structured-output-and-tools'],
      outcomes: [
        'Explain what LCEL composition gives you compared with calling an API directly',
        'Build an agent as a graph with explicit state and saved progress',
        'Decide when a framework is the wrong answer',
      ],
      tags: ['langchain', 'langgraph', 'mcp', 'orchestration'],
      blocks: [
        {
          kind: 'table',
          head: ['Layer', 'Problem it solves', 'What you give up'],
          rows: [
            ['LangChain (LCEL)', 'Joining prompt, model and parser into one runnable unit, with streaming and batching included', 'An extra layer on top of a call you could write yourself'],
            ['LangGraph', 'Explicit state, branches, loops and saved progress for work with many steps', 'You have to model your agent as a graph, whether or not it really is one'],
            ['LlamaIndex', 'Loading documents, splitting them into pieces, and ways of retrieving them', 'Opinionated document model'],
            ['MCP', 'One tool interface, written once, that many clients can use', 'A server you have to run and keep versioned'],
            ['Plain code', 'Full control, with no abstraction to debug through', 'You write the retries, streaming and state handling yourself'],
          ],
        },
        { kind: 'heading', text: 'Composition' },
        {
          kind: 'text',
          body: 'LCEL turns a chain into a single object with `invoke`, `batch` and `stream`. The value is not the syntax. It is that batching and streaming work at every step without extra code, and that you can swap a whole chain in tests.',
        },
        {
          kind: 'code',
          lang: 'python',
          caption: 'A composed chain, then the same thing as a node in a graph',
          code: `from langchain_core.output_parsers import JsonOutputParser
from langchain_core.prompts import ChatPromptTemplate

prompt = ChatPromptTemplate.from_template(
    "Classify this ticket. Return JSON with category and severity.\\n\\n{ticket}"
)
chain = prompt | model | JsonOutputParser()

chain.invoke({"ticket": "checkout 502s on mobile"})
chain.batch([{"ticket": t} for t in backlog])     # batching, unchanged code
for piece in chain.stream({"ticket": text}):      # streaming, unchanged code
    ...`,
        },
        { kind: 'heading', text: 'State and persistence' },
        {
          kind: 'text',
          body: 'LangGraph makes what matters explicit: a typed state object, nodes that update it, edges that decide what runs next, and a checkpointer that saves the state after every node. That last part is what lets a long run be resumed and audited. It is what separates an agent you can run in production from one you can only demo.',
        },
        {
          kind: 'code',
          lang: 'python',
          caption: 'State, nodes, a conditional edge and a checkpointer',
          code: `from typing import Annotated, TypedDict

from langgraph.checkpoint.sqlite import SqliteSaver
from langgraph.graph import END, StateGraph
from langgraph.graph.message import add_messages


class State(TypedDict):
    messages: Annotated[list, add_messages]   # reducer: append, do not replace
    attempts: int


builder = StateGraph(State)
builder.add_node("decide", decide)
builder.add_node("act", run_tools)
builder.set_entry_point("decide")
builder.add_conditional_edges("decide", lambda s: "act" if pending(s) else END)
builder.add_edge("act", "decide")

# Every node transition is checkpointed against a thread id, so a crash
# resumes where it stopped instead of restarting the task.
graph = builder.compile(checkpointer=SqliteSaver.from_conn_string("runs.db"))
graph.invoke({"messages": [("user", goal)], "attempts": 0},
             config={"configurable": {"thread_id": "ticket-4821"}})`,
        },
        {
          kind: 'note',
          tone: 'tip',
          title: 'Write it plainly first',
          body: 'Build the loop with the provider\'s SDK and a dictionary for state. When the plumbing (streaming, retries, saving progress, branching) starts to take over the file, adopt the framework that solves that particular problem. Adopting one first means debugging your own logic through someone else\'s abstraction from day one.',
        },
        {
          kind: 'note',
          tone: 'warn',
          title: 'Frameworks change faster than your code',
          body: 'These libraries often make changes that break existing code. Pin their versions, keep model calls behind your own thin interface, and make sure switching frameworks does not mean rewriting the whole application.',
        },
        {
          kind: 'quiz',
          quiz: {
            id: 'orch-1',
            prompt: 'Your agent must survive a process restart mid-task and be auditable afterwards. What does that require?',
            options: [
              'A larger context window',
              'State saved after every step under a thread id',
              'A faster model',
              'More tools',
            ],
            answer: 1,
            explanation:
              'Surviving crashes is about storage, not about the model. Saving after each node gives you both the ability to resume and a step-by-step record of what happened.',
          },
        },
      ],
      resources: [
        { label: 'LangGraph documentation', url: 'https://langchain-ai.github.io/langgraph/', kind: 'docs' },
        { label: 'LangChain Expression Language', url: 'https://python.langchain.com/docs/concepts/lcel/', kind: 'docs' },
        { label: 'Model Context Protocol', url: 'https://modelcontextprotocol.io/', kind: 'docs' },
      ],
      related: ['agent-memory-and-state', 'tool-calling'],
    },
  ],
};
