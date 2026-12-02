import { InterviewQuestion } from '../../core/models/content.models';

/** Agents, production AI engineering, MLOps and system design. */
export const engineeringQuestions: InterviewQuestion[] = [
  {
    id: 'ag-definition',
    question: 'What makes an agent different from a workflow that has a language model in it?',
    category: 'AI Agents',
    difficulty: 'intermediate',
    kind: 'conceptual',
    answer:
      'In a workflow, you write the order of steps. In an agent, the model picks the next action from a set of tools and keeps going until the goal is met or a limit stops it. Workflows are predictable and easier to debug, so prefer them when you know the steps in advance.',
    followUps: ['When do you really need an open-ended loop?', 'What limits must a loop always have?'],
  },
  {
    id: 'ag-compounding',
    question: 'An agent takes 12 tool steps, and each step works 92% of the time. How often does the whole task succeed?',
    category: 'AI Agents',
    difficulty: 'advanced',
    kind: 'mathematical',
    answer:
      '0.92¹² ≈ 0.37. Because errors multiply like this, agents in production are kept short, save progress along the way, and check each step instead of trusting a long chain.',
    followUps: ['What raises per-step reliability cheaply?', 'How would you save progress in a long task?'],
  },
  {
    id: 'ag-tool-design',
    question: 'What makes a tool definition usable by a model?',
    category: 'AI Agents',
    difficulty: 'intermediate',
    kind: 'architecture',
    answer:
      'A specific name, a description of what it does, when to use it and what it returns, parameters with types and limits (a fixed list of choices instead of free text), and a small number of tools overall. Write them for a capable new colleague who cannot see your code.',
    mistake: 'Offering one general `execute(command)` tool, which makes things as unclear as possible and gives the most room for damage.',
    followUps: ['How do you handle tool errors inside the loop?', 'Why register only the tools for the current step?'],
  },
  {
    id: 'ag-memory',
    question: 'Where should an agent\'s state be kept?',
    category: 'AI Agents',
    difficulty: 'advanced',
    kind: 'architecture',
    answer:
      'The working state for the current decision goes in the context window. Conversation history goes in a database, cut down to recent turns or summarised. Lasting task progress and outputs go in your own storage, so a crash can be resumed and a run can be audited.',
    mistake: 'Treating the context window as the official record.',
    followUps: ['How do you summarise history without losing decisions?', 'What would you log for an audit trail?'],
  },
  {
    id: 'ag-human-loop',
    question: 'Which agent actions require human approval?',
    category: 'AI Agents',
    difficulty: 'advanced',
    kind: 'scenario',
    answer:
      'Anything that cannot be undone or that people outside will see: moving money, messaging customers, deleting data, changing permissions, publishing. Reading data, and internal changes that can be reversed, can run on their own.',
    followUps: ['How do you design an approval queue that does not ruin the user experience?', 'How does this relate to prompt injection?'],
  },
  {
    id: 'eng-serving-choice',
    question: 'Hosted model API or self-hosted inference. How do you decide?',
    category: 'AI Engineering',
    difficulty: 'advanced',
    kind: 'scenario',
    answer:
      'A hosted API wins for low or bursty volume, shipping fast, and having little to run. Self-hosting wins at high, steady volume, when data cannot leave your network, or when you need a particular open model. Work out where tokens per month cost the same as renting GPUs by the hour, and include engineering time.',
    followUps: ['What extra running work does self-hosting bring?', 'How would you keep a backup route if it fails?'],
  },
  {
    id: 'eng-batching',
    question: 'What is continuous batching and why does it matter?',
    category: 'AI Engineering',
    difficulty: 'expert',
    kind: 'conceptual',
    answer:
      'New requests join the batch that is already running as earlier sequences finish, instead of waiting for a whole fixed batch to complete. It keeps the GPU busy while tokens are produced one by one, and often multiplies throughput on the same hardware.',
    followUps: ['Why is decode memory-bandwidth bound?', 'What limits how many sequences fit at once?'],
  },
  {
    id: 'eng-cost',
    question: 'Your language model feature costs three times the budget. Where do you look, and in what order?',
    category: 'AI Engineering',
    difficulty: 'advanced',
    kind: 'scenario',
    answer:
      'Token logs for each request first: which endpoints and which customers use the most. Then trim the input: oversized retrieved context, the full history resent each turn, repeated instructions. Then caching (exact matches and shared prompt starts), then sending easy tasks to a smaller model, then batching work that does not need an instant answer.',
    mistake: 'Switching provider or model before knowing where the tokens go.',
    followUps: ['Which four fields must be logged for every request?', 'When is a cache that matches similar questions a bad idea?'],
  },
  {
    id: 'eng-latency',
    question: 'Which latency number matters for a streaming chat endpoint?',
    category: 'AI Engineering',
    difficulty: 'intermediate',
    kind: 'conceptual',
    answer:
      'Time to first token, at p95: that is what users feel as responsiveness. Total time matters for cost and for callers that do not stream, and the two are improved in different ways.',
    followUps: ['How does prompt length affect the time to first token?', 'Why report p95 instead of the average?'],
  },
  {
    id: 'eng-observability',
    question: 'What do you need logged to debug a bad answer reported three days later?',
    category: 'AI Engineering',
    difficulty: 'advanced',
    kind: 'debugging',
    answer:
      'A trace id, the ids and scores of the retrieved chunks, which chunks made it into the prompt, the prompt\'s name and version, the model and settings, token counts and time taken, and enough of the input to reproduce it, with personal data removed and a set time after which logs are deleted.',
    followUps: ['How do you remove personal data and still be able to reproduce the problem?', 'How does user feedback turn into a test case?'],
  },
  {
    id: 'eng-injection',
    question: 'Explain direct and indirect prompt injection.',
    category: 'AI Engineering',
    difficulty: 'expert',
    kind: 'conceptual',
    answer:
      'Direct injection is a user typing instructions to override the system prompt. Indirect injection is instructions hidden in content your system retrieves (a document, a web page, an email), which the model then reads as part of its context. Indirect is more dangerous, because the attacker never touches your interface.',
    explanation: 'No prompt can fully fix it. The defence is limiting what tools can do and enforcing permissions in code.',
    followUps: ['Why assume the system prompt is public?', 'What does egress filtering catch?'],
  },
  {
    id: 'eng-pii',
    question: 'How do you handle personal data in prompts and logs?',
    category: 'AI Engineering',
    difficulty: 'advanced',
    kind: 'scenario',
    answer:
      'Send only the fields the task needs, remove personal identifiers where the task allows, check how long the provider keeps data and whether it trains on it, set how long logs are kept and limit who can see them, and make deletion requests reach the vector index and traces as well as the main database.',
    followUps: ['What goes wrong if you delete from the database but not from the index?', 'How would you meet rules about which country data must stay in?'],
  },
  {
    id: 'mlops-tracking',
    question: 'What do you log per training run, and why does it matter later?',
    category: 'MLOps',
    difficulty: 'intermediate',
    kind: 'conceptual',
    answer:
      'Settings, the list of features, the random seed, scores, output files, the git commit, the data snapshot id and library versions. Without them, \'which setup produced the model in production?\' becomes impossible to answer within weeks.',
    followUps: ['What does a model registry add?', 'How do you version the data?'],
  },
  {
    id: 'mlops-skew',
    question: 'What is training/serving skew, and how do you prevent it?',
    category: 'MLOps',
    difficulty: 'advanced',
    kind: 'debugging',
    answer:
      'Features are worked out differently in training and in production, so the live model sees different data from what it was trained on. Prevent it by sharing the transformation code between the two, or by using a feature store with a single definition.',
    explanation: 'A classic example is a total worked out over the full history in training, but over only part of it in production.',
    followUps: ['How would you detect it in production?', 'What does a feature store actually promise?'],
  },
  {
    id: 'mlops-drift',
    question: 'How do you monitor a model when the true labels arrive months later?',
    category: 'MLOps',
    difficulty: 'advanced',
    kind: 'scenario',
    answer:
      'Watch stand-in signals: how the input features compare with the training data (PSI or KL), how the predicted scores are spread, how often each feature is missing or set to a default, and any instant behaviour signal like how often people override it or click. Raise an alert when these shift, then confirm once the late labels arrive.',
    followUps: ['Data drift versus concept drift?', 'What would you use as the trigger to retrain?'],
  },
  {
    id: 'mlops-rollout',
    question: 'How do you deploy a new model version safely?',
    category: 'MLOps',
    difficulty: 'advanced',
    kind: 'architecture',
    answer:
      'Register the model file, run it in shadow on live traffic to compare without serving its answers, send a small share of traffic to it, A/B test it against the business metric, then roll it out fully, keeping the old version ready for an instant rollback.',
    mistake: 'Treating a better offline score as enough evidence to replace the current model.',
    followUps: ['What gate would block promotion?', 'When is blue/green deployment better than a gradual canary rollout?'],
  },
  {
    id: 'sd-support-assistant',
    question: 'Design a customer support assistant over 50,000 internal documents.',
    category: 'AI System Design',
    difficulty: 'expert',
    kind: 'system-design',
    answer:
      'Ahead of time: read the documents while keeping their structure, cut them at headings into chunks of 400 to 800 tokens with some overlap, embed them, and store the vectors with details (document id, heading path, version, access level) in a vector store, next to a BM25 keyword index. At question time: embed the question, fetch about 30 results from each index, merge them with RRF, rerank with a cross-encoder, keep the top four, build a prompt that requires citations and allows the model to decline, generate at temperature 0, check that cited ids are real, and stream the answer. Around all this: tracing for every request, a labelled test set measuring recall@k and faithfulness on every change, caching of responses and prompt starts, rate limits for each customer, filtered search so permissions are enforced during retrieval, and a feedback button that turns failures into test cases.',
    explanation:
      'Interviewers listen for: the split between ahead-of-time and question-time work, keyword plus vector search with reranking, sticking to sources with permission to decline, evaluation, and retrieval that respects permissions.',
    followUps: ['How do you handle a document update?', 'How do you stop one customer from seeing another\'s data?', 'How do you roll back if quality drops?'],
  },
  {
    id: 'sd-realtime-classifier',
    question: 'Design a live fraud classifier that handles 5,000 requests a second, each within 50 ms.',
    category: 'AI System Design',
    difficulty: 'expert',
    kind: 'system-design',
    answer:
      'Gradient-boosted trees instead of a deep network. Features worked out in advance and kept in a fast store, with only cheap calculations at request time. The model loaded inside a service that scales out across machines. A careful threshold tuned for recall, with a review queue for the unclear middle cases, and fixed rules as a backup if the model service is down. Log every request with its features and score so it can be labelled later, watch how scores and features drift, and retrain on a schedule with a check before any new model goes live.',
    explanation:
      'The hard limits are speed and how many cases the review team can handle, which is why choosing the threshold is a capacity decision as much as a modelling one.',
    followUps: ['Why not a neural network here?', 'How do you get labels?', 'What happens if the feature store goes down?'],
  },
  {
    id: 'sd-agent-platform',
    question: 'Design an internal agent that can query databases and file tickets.',
    category: 'AI System Design',
    difficulty: 'expert',
    kind: 'system-design',
    answer:
      'A narrow tool with types for each ability. Read tools run on their own, and write tools need clear approval. Every tool checks permissions against the user who asked. The loop has limits on steps, tokens, time and spending. Task progress is saved after each step. Every decision and tool result is traced in full. All arguments are checked against a schema. A test suite scores the path taken as well as the final answer. Start with a router plus a fixed workflow, and only add an open-ended loop where the number of steps really varies.',
    followUps: ['How do you prevent SQL injection through the queries the model writes?', 'How do you judge whether the path the agent took was a good one?', 'How much damage could be done if injected text took control of the model?'],
  },
  {
    id: 'sd-semantic-search',
    question: 'Design search by meaning for a catalogue of 10 million documents.',
    category: 'AI System Design',
    difficulty: 'expert',
    kind: 'system-design',
    answer:
      'An HNSW or IVF index (checking every vector does not scale), with quantisation if memory is tight. An embedding model sized to fit the time budget, a keyword index for exact ids, RRF to merge results, and reranking only on the top candidates. Batch jobs to embed new documents, and versioned indexes so changing models is a blue/green swap instead of downtime. Measure recall@k on a labelled set of queries before and after every change.',
    followUps: ['How do you rebuild the index without downtime?', 'How much recall do you lose by using an approximate index?', 'How do you handle questions in many languages?'],
  },
];
