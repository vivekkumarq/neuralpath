import { Level, Project } from '../core/models/content.models';

/**
 * Fifteen projects in increasing order of difficulty. Each one is specified
 * enough to start without being a tutorial to copy: architecture, steps,
 * expected outcome and where to take it next.
 */
export const PROJECTS: Project[] = [
  {
    slug: 'house-price-predictor',
    title: 'House price predictor',
    level: 'beginner',
    effort: '1 week',
    summary:
      'A price-prediction baseline done properly: honest splits, a real preprocessing pipeline, and the error reported in money a manager understands.',
    prerequisites: ['pandas-dataframes', 'linear-and-logistic-regression', 'regression-metrics'],
    concepts: ['Regression', 'Feature engineering', 'Pipelines', 'MAE vs RMSE', 'Cross-validation'],
    stack: ['Python', 'pandas', 'scikit-learn', 'matplotlib'],
    architecture: [
      'CSV loaded into pandas, with column types and value ranges checked',
      'ColumnTransformer: fill gaps with the median and scale the number columns, one-hot encode the category columns',
      'Ridge regression baseline, then gradient boosting for comparison',
      'Five-fold cross-validation to choose the model, and a held-back test set for the final number',
    ],
    steps: [
      { title: 'Explore before modelling', body: 'Look at how values are spread, what is missing, duplicates and impossible values. Take the log of the target if it is very lopsided.' },
      { title: 'Build the split first', body: 'Set a test set aside before any preprocessing, so nothing can leak into it.' },
      { title: 'Baseline', body: 'Predict the average. Every later model must beat it, and by how much is the real result.' },
      { title: 'Pipeline the preprocessing', body: 'Put gap-filling and scaling inside the pipeline, so they are only fitted on the training folds.' },
      { title: 'Engineer a few features', body: 'Price per square metre, age when sold, rooms per floor. Measure what each one adds.' },
      { title: 'Report honestly', body: 'MAE and RMSE in money, plus a chart of the errors showing where the model does worst.' },
    ],
    outcome:
      'A notebook and script anyone can rerun that predicts price with a stated average error, and a short write-up of which features mattered and where the model fails.',
    extensions: [
      'Add SHAP values to explain individual predictions',
      'Wrap it in a FastAPI endpoint that checks its inputs',
      'Add a quantile model that gives a price range instead of a single number',
    ],
  },
  {
    slug: 'spam-classifier',
    title: 'Spam classifier',
    level: 'beginner',
    effort: '1 week',
    summary:
      'Text classification from TF-IDF up to a threshold chosen for precision, because a real email landing in the spam folder is the costly mistake.',
    prerequisites: ['text-preprocessing', 'bag-of-words-and-tfidf', 'classification-metrics'],
    concepts: ['TF-IDF', 'Naive Bayes', 'Precision vs recall', 'Threshold tuning', 'Class imbalance'],
    stack: ['Python', 'scikit-learn', 'pandas'],
    architecture: [
      'TfidfVectorizer with single words and word pairs, and min_df to drop rare noise',
      'MultinomialNB baseline, LogisticRegression for comparison',
      'A precision-recall curve to choose the threshold to use',
    ],
    steps: [
      { title: 'Load and inspect', body: 'How many of each class, how long messages are, and any duplicates.' },
      { title: 'Baseline in six lines', body: 'TF-IDF plus Naive Bayes. Write down the score before trying anything clever.' },
      { title: 'Choose the metric deliberately', body: 'Precision on the spam class, with recall reported alongside.' },
      { title: 'Tune the threshold', body: 'Find the lowest threshold that keeps precision above 0.99, and see how much recall that costs.' },
      { title: 'Inspect the errors', body: 'Read the false positives. They usually point to a preprocessing choice that hurt.' },
    ],
    outcome:
      'A classifier with a written-down threshold, and an error analysis that explains the remaining failures instead of just giving a score.',
    extensions: [
      'Compare against sentence embeddings plus logistic regression',
      'Add an \'unsure\' band that is sent to a review queue',
      'Measure how performance drops on messages from a later time period',
    ],
  },
  {
    slug: 'churn-predictor',
    title: 'Customer churn predictor',
    level: 'beginner',
    effort: '1–2 weeks',
    summary:
      'The classic problem with a rare class in table data, and the best possible practice at hunting for leakage.',
    prerequisites: ['feature-engineering', 'trees-and-ensembles', 'validation-strategy'],
    concepts: ['Class imbalance', 'Target leakage', 'Gradient boosting', 'PR-AUC', 'Grouped splits'],
    stack: ['Python', 'pandas', 'scikit-learn', 'LightGBM or XGBoost'],
    architecture: [
      'A feature table built for each customer as of a fixed cut-off date',
      'Split grouped by customer id, with a held-back period of later time',
      'Gradient boosting with early stopping and tuned class weights',
      'PR-AUC to choose the model, and a cost model to choose the threshold',
    ],
    steps: [
      { title: 'Define the prediction moment', body: 'Customers who leave within 30 days of a cut-off date. Every feature must be something you could know on that date.' },
      { title: 'Audit every feature for leakage', body: 'Anything recorded after the outcome is ruled out. This step is the real project.' },
      { title: 'Build the aggregate features', body: 'How long they have been a customer, how their spending is changing, support contacts, days since last activity.' },
      { title: 'Train with early stopping', body: 'Validate on a later stretch of time, not a random split.' },
      { title: 'Turn scores into a decision', body: 'Estimate what keeping a customer is worth and what it costs to step in, then pick the threshold that gives the best expected value.' },
    ],
    outcome:
      'A model with a threshold justified in business terms, a ranked list of customers to try to keep, and a written note of which features were rejected for leakage and why.',
    extensions: [
      'Add SHAP explanations to each flagged customer for the team trying to keep them',
      'Simulate the budget for stepping in at several thresholds',
      'Check every month whether scores are drifting away from the training data',
    ],
  },
  {
    slug: 'recommendation-basics',
    title: 'Movie recommendation system',
    level: 'beginner',
    effort: '1–2 weeks',
    summary:
      'Recommending by film features and by what similar people liked, side by side, with an evaluation that respects the order of time.',
    prerequisites: ['numpy-arrays', 'unsupervised-learning', 'embeddings-explained'],
    concepts: ['Cosine similarity', 'Matrix factorisation', 'Cold start', 'Ranking metrics'],
    stack: ['Python', 'pandas', 'NumPy', 'scikit-learn or implicit'],
    architecture: [
      'By film features: TF-IDF over genres and plot summaries, with cosine similarity',
      'By similar people: truncated SVD over the table of users and films',
      'Split by time: train on earlier ratings and test on later ones',
      'Precision@k and nDCG@k compared with simply recommending the most popular films',
    ],
    steps: [
      { title: 'Start with popularity', body: 'The most-watched list is a surprisingly strong baseline, and the one to beat.' },
      { title: 'Content-based similarity', body: 'Recommend films similar to ones a user already liked. Works well for new films.' },
      { title: 'Collaborative filtering', body: 'Factorise the table of interactions. Better personal picks, but useless for a new user.' },
      { title: 'Evaluate as ranking', body: 'Precision@10 and nDCG@10 on the later time period, never a random split.' },
      { title: 'Handle cold start', body: 'Fall back to film features or popularity when a user has little history.' },
    ],
    outcome:
      'Two recommenders, ranked against a popularity baseline, with a clear account of when each one fails.',
    extensions: [
      'Combine both scores into one mixed ranking',
      'Add variety so the list is not ten films from one series',
      'Replace TF-IDF with sentence embeddings of the plot summaries',
    ],
  },
  {
    slug: 'image-classifier',
    title: 'Image classifier with transfer learning',
    level: 'intermediate',
    effort: '1–2 weeks',
    summary:
      'A small set of labelled images turned into a working classifier by reusing a pretrained network.',
    prerequisites: ['images-and-convolution', 'transfer-learning-and-vits', 'regularising-deep-networks'],
    concepts: ['Transfer learning', 'Augmentation', 'Fine-tuning schedules', 'Confusion analysis'],
    stack: ['Python', 'PyTorch', 'torchvision'],
    architecture: [
      'A pretrained ResNet or ConvNeXt from torchvision as the base',
      'Stage one: freeze the base and train a new final layer',
      'Stage two: unfreeze the last block, using a tenth of the learning rate',
      'Augmentation: flips, crops and colour changes, only ones that keep the label true',
    ],
    steps: [
      { title: 'Organise the data', body: 'One folder per class, with a test split fixed before any training.' },
      { title: 'Train the head', body: 'Frozen base, AdamW, and early stopping on validation accuracy.' },
      { title: 'Unfreeze carefully', body: 'A much lower learning rate for the pretrained layers than for the new final layer.' },
      { title: 'Read the confusion matrix', body: 'Which classes get mixed up, and whether the labels themselves are consistent.' },
      { title: 'Export', body: 'Save the weights plus the exact preprocessing steps. A mismatch here quietly ruins predictions.' },
    ],
    outcome:
      'A classifier trained on a few thousand images, with scores for each class, a confusion matrix, and a prediction script that repeats the training preprocessing exactly.',
    extensions: [
      'Add Grad-CAM to see which pixels led to a prediction',
      'Export to ONNX and compare how fast it runs',
      'Add an option to refuse when the model is not confident',
    ],
  },
  {
    slug: 'sentiment-analysis',
    title: 'Sentiment analysis: three approaches compared',
    level: 'intermediate',
    effort: '1–2 weeks',
    summary:
      'TF-IDF, a fine-tuned encoder and a language model with no examples, all on the same dataset, compared on accuracy, speed and cost.',
    prerequisites: ['bag-of-words-and-tfidf', 'transformer-architecture', 'prompt-engineering'],
    concepts: ['Baselines', 'Fine-tuning an encoder', 'Zero-shot prompting', 'Cost/quality trade-offs'],
    stack: ['Python', 'scikit-learn', 'Hugging Face Transformers', 'a model API'],
    architecture: [
      'Approach A: TF-IDF plus logistic regression',
      'Approach B: a small pretrained encoder fine-tuned as a classifier',
      'Approach C: prompting with no examples and with a few examples, with the output format fixed',
      'One evaluation script scoring all three on the same test set',
    ],
    steps: [
      { title: 'Fix the test set first', body: 'Every approach is judged on exactly the same data, or the comparison means nothing.' },
      { title: 'Run the cheap baseline', body: 'It is often within a few points of the expensive options.' },
      { title: 'Fine-tune the encoder', body: 'Two or three epochs, a low learning rate, and early stopping.' },
      { title: 'Prompt the LLM', body: 'List the labels, fix the output format, and measure at temperature 0.' },
      { title: 'Tabulate the trade-offs', body: 'Accuracy, p95 response time, and cost per thousand predictions, side by side.' },
    ],
    outcome:
      'A decision table showing what accuracy each approach gives for its cost. The thing an engineering manager actually wants.',
    extensions: [
      'Score sentiment for each aspect, instead of one overall positive or negative',
      'Test how it copes with sarcasm and negatives like \'not bad\'',
      'Train the small model on the language model\'s labels and measure again',
    ],
  },
  {
    slug: 'semantic-search-engine',
    title: 'Semantic search engine',
    level: 'intermediate',
    effort: '2 weeks',
    summary:
      'Mixed keyword and vector search over a set of documents, measured with recall@k instead of by how good the results feel.',
    prerequisites: ['embeddings-explained', 'vector-search-and-hybrid', 'chunking-strategies'],
    concepts: ['Embeddings', 'ANN indexes', 'BM25', 'Reciprocal rank fusion', 'Recall@k'],
    stack: ['Python', 'sentence-transformers', 'FAISS or pgvector', 'rank_bm25 or OpenSearch', 'FastAPI'],
    architecture: [
      'Loading: read the documents, cut them along their structure, embed them, and store the vectors with their details',
      'Vector search over an HNSW index, and keyword search with BM25',
      'Merge results with RRF, with an optional cross-encoder rerank of the top 30',
      'A search API plus a small evaluation script',
    ],
    steps: [
      { title: 'Build a labelled query set', body: 'Thirty real searches, each with the document that should come top. This is what makes the project real.' },
      { title: 'Dense retrieval first', body: 'Measure recall@5 and recall@20 as the starting point.' },
      { title: 'Add BM25 and fuse', body: 'Measure again. The gain is biggest on searches that contain ids or codes.' },
      { title: 'Add reranking', body: 'Measure once more, and write down how much slower it got.' },
      { title: 'Expose it', body: 'An endpoint that returns results with scores and where each came from.' },
    ],
    outcome:
      'A search service with a measured improvement in recall at each stage, and a response time you can justify.',
    extensions: [
      'Add filters for customer, language and date',
      'Compare two embedding models on the same set of searches',
      'Add extra search terms to very short searches',
    ],
  },
  {
    slug: 'mlops-pipeline',
    title: 'End-to-end training pipeline',
    level: 'intermediate',
    effort: '2 weeks',
    summary:
      'Take any earlier model and make it reproducible, tracked, tested, and deployable with a single command.',
    prerequisites: ['experiment-tracking', 'ci-cd-for-ml', 'serving-and-inference'],
    concepts: ['Experiment tracking', 'Data validation', 'CI/CD', 'Model registry', 'Promotion gates'],
    stack: ['Python', 'MLflow', 'DVC or a dated snapshot', 'GitHub Actions', 'FastAPI', 'Docker'],
    architecture: [
      'Stage 1, check: column types, value ranges and row counts checked, failing loudly',
      'Stage 2, train: settings passed in, random seed fixed, everything logged to MLflow',
      'Stage 3, evaluate: compared with the current production model on the same held-back data',
      'Stage 4, gate: only promoted if it improves by a set margin',
      'Stage 5, serve: an API in a container that reports its model version',
    ],
    steps: [
      { title: 'Make one run reproducible', body: 'A config file, a fixed seed, pinned library versions, and the id of the data snapshot logged.' },
      { title: 'Add tracking', body: 'Settings, scores and output files for each run, so runs can be compared without digging through old notebooks.' },
      { title: 'Add data validation', body: 'Stop before training when the input is broken, instead of producing a broken model.' },
      { title: 'Automate in CI', body: 'Every push runs the checks, a training run on a sample, and the evaluation gate.' },
      { title: 'Serve and version', body: 'The API returns its model version, and rolling back means redeploying the previous one.' },
    ],
    outcome:
      'One command that goes from raw data to a versioned model being served, plus an automated check that refuses to promote a worse one.',
    extensions: [
      'Add a shadow deployment that compares the old and new models on live traffic',
      'Add drift monitoring with a weekly PSI report',
      'Add retraining on a schedule, behind the same promotion gate',
    ],
  },
  {
    slug: 'rag-document-assistant',
    title: 'RAG document assistant',
    level: 'advanced',
    effort: '2–3 weeks',
    summary:
      'Question answering based on your own documents, with citations, the ability to decline, and a test suite.',
    prerequisites: ['rag-pipeline', 'reranking-and-context', 'rag-evaluation'],
    concepts: ['Chunking', 'Hybrid retrieval', 'Reranking', 'Grounding', 'Faithfulness evaluation'],
    stack: ['Python', 'FastAPI', 'a vector store', 'an embedding model', 'a model API'],
    architecture: [
      'Loading pipeline: read (keeping headings and tables), chunk, embed, and index with details',
      'Question path: mixed search → rerank → top 4 → prompt built from sources → answer with citations',
      'Decline to answer when even the best match scores below a minimum',
      'Tracing for each request: retrieved ids, scores, prompt version, tokens and time taken',
      'Evaluation: recall@k on a labelled set, plus faithfulness and citation accuracy on answers',
    ],
    steps: [
      { title: 'Ingest carefully', body: 'Most of RAG quality is decided here. Keep tables whole and add the chain of headings to the front of each chunk.' },
      { title: 'Measure retrieval alone', body: 'Before writing any prompt, make sure the right chunk can actually be found.' },
      { title: 'Write a grounded prompt', body: 'Cite ids, answer only from the context, and say NOT_IN_DOCS when the answer is not there.' },
      { title: 'Validate citations', body: 'Reject or flag any answer that cites an id that was not supplied.' },
      { title: 'Build the eval suite', body: 'Thirty real questions with their expected sources, run automatically on every prompt change.' },
      { title: 'Add tracing', body: 'You must be able to rebuild every answer three days later.' },
    ],
    outcome:
      'An assistant that answers from your documents with citations, declines when it should, and has numbers to prove both.',
    extensions: [
      'Separate data for each customer, with permissions enforced during search',
      'Stream responses, showing citations as they arrive',
      'A feedback button that turns thumbs-down answers into test cases',
    ],
  },
  {
    slug: 'production-llm-api',
    title: 'Production LLM API',
    level: 'advanced',
    effort: '2–3 weeks',
    summary:
      'A sturdy service in front of a model: input checks, caching, routing, fallbacks, budgets and full monitoring.',
    prerequisites: ['serving-and-inference', 'latency-throughput-and-cost', 'security-and-privacy'],
    concepts: ['Caching', 'Model routing', 'Fallbacks', 'Rate limiting', 'Structured output', 'Tracing'],
    stack: ['Python', 'FastAPI', 'Redis', 'a model API', 'OpenTelemetry'],
    architecture: [
      'Check requests and rate-limit each customer at the front door',
      'A cache for exact-match responses, plus a prompt order that keeps prompt-start caching working',
      'Router: a small model for simple tasks and a bigger one for complex tasks, with a backup on another provider',
      'Output restricted to a schema, with one retry if it fails the check',
      'Numbers for each request: model, tokens in and out, time taken, cache hit, cost and trace id',
    ],
    steps: [
      { title: 'Define the contract', body: 'Typed request and response models, with clearly defined error shapes.' },
      { title: 'Instrument before optimising', body: 'Log the four cost fields from the very first commit.' },
      { title: 'Add caching', body: 'Exact matches first. Measure how often the cache hits before considering one that matches by meaning.' },
      { title: 'Route and fall back', body: 'A timeout or rate limit on the main model must not take the service down.' },
      { title: 'Load test', body: 'Report p50, p95 and p99 for time to first token and for total time.' },
      { title: 'Harden', body: 'Spending limits for each customer, filtered output, and no secrets in prompts.' },
    ],
    outcome:
      'A service with published speed and cost numbers, a measured cache hit rate, and written-down behaviour for when things fail.',
    extensions: [
      'Add a cache that matches by meaning, with a threshold tested against wrong matches',
      'Add streaming with server-sent events',
      'Send 5% of traffic to prompt changes first, as a canary',
    ],
  },
  {
    slug: 'ai-research-assistant',
    title: 'AI research assistant',
    level: 'advanced',
    effort: '3 weeks',
    summary:
      'An agent that searches, reads, combines what it found and cites it, over several steps, with budgets and an evaluation of the path it takes.',
    prerequisites: ['what-is-an-agent', 'tool-calling', 'agent-reliability'],
    concepts: ['Orchestrator and workers', 'Tool design', 'Source attribution', 'Budget limits', 'Trajectory evaluation'],
    stack: ['Python', 'A model API that supports tool calling', 'a search API', 'a vector store'],
    architecture: [
      'A planner breaks the question into smaller questions',
      'Workers search and fetch pages in parallel, pulling out claims along with their sources',
      'A writer combines the findings and deals openly with any contradictions',
      'Limits on steps, tokens, time and spending, with progress saved after each step',
      'Every claim in the output comes with a source it can be checked against',
    ],
    steps: [
      { title: 'Start as a workflow', body: 'A fixed order of break down → search → combine. Prove that works before giving the agent more freedom.' },
      { title: 'Design tools narrowly', body: 'search(query), fetch(url), extract(text, question). Each with types and a precise description.' },
      { title: 'Track provenance', body: 'Every claim keeps its source URL from the moment it is pulled out.' },
      { title: 'Add budgets', body: 'A research agent with no spending limit is a bill with no limit.' },
      { title: 'Evaluate the trajectory', body: 'Did it search sensibly, avoid wasted steps, and recover from failures?' },
    ],
    outcome:
      'A research tool that produces short reports with sources, within a fixed budget, with traces showing exactly how each answer was put together.',
    extensions: [
      'Add a check that flags sources that disagree',
      'Cache fetched pages so runs can be repeated',
      'Add a step where a person reviews the report before it is published',
    ],
  },
  {
    slug: 'multi-tool-agent',
    title: 'Multi-tool operations agent',
    level: 'advanced',
    effort: '3 weeks',
    summary:
      'An internal agent that looks up data and takes actions, with permission checks, approval steps and a full audit trail.',
    prerequisites: ['tool-calling', 'agent-memory-and-state', 'security-and-privacy'],
    concepts: ['Tool authorisation', 'Human in the loop', 'Idempotency', 'Audit logging', 'Prompt injection defence'],
    stack: ['Python', 'a model API', 'PostgreSQL', 'a task queue', 'FastAPI'],
    architecture: [
      'Read tools (search, look up, report) run on their own',
      'Write tools (create a ticket, send a message, refund) need clear approval',
      'Every tool checks permissions against the user who made the request',
      'Idempotency keys, so a retry cannot repeat an action',
      'Every decision, tool call and result is written to a log that can only be added to',
    ],
    steps: [
      { title: 'Define the capability boundary', body: 'List exactly what the agent may do. Anything not on the list cannot be called.' },
      { title: 'Build read tools first', body: 'Get value with no risk of damage before adding anything that writes.' },
      { title: 'Gate the writes', body: 'A proposal the agent prepares and a person approves, not an action taken directly.' },
      { title: 'Make actions idempotent', body: 'Retries will happen, but duplicate refunds must not.' },
      { title: 'Test against injection', body: 'Give it documents with hostile instructions hidden inside, and confirm nothing gets out of hand.' },
    ],
    outcome:
      'An agent that saves real time on internal work, with an audit trail and proof that it cannot take an unapproved action that cannot be undone.',
    extensions: [
      'Add permissions for each user, reflected in which tools they get',
      'Add anomaly detection on the agent\'s own patterns of actions',
      'Add a dry-run mode that shows the plan without carrying it out',
    ],
  },
  {
    slug: 'llm-evaluation-platform',
    title: 'LLM evaluation platform',
    level: 'expert',
    effort: '3–4 weeks',
    summary:
      'A tool that runs prompt and model changes against test cases and reports whether quality changed. Every language model team needs one, and few build it.',
    prerequisites: ['genai-evaluation', 'prompt-infrastructure', 'observability-and-evals'],
    concepts: ['Eval sets', 'Assertions vs judges', 'Judge validation', 'Regression gates', 'Cost tracking'],
    stack: ['Python', 'a model API', 'PostgreSQL', 'GitHub Actions', 'a small web UI'],
    architecture: [
      'Case store: the input, the properties expected, tags, and where it came from (real traffic or written by hand)',
      'Runner: runs each case against a named prompt version and model, in parallel',
      'Scorers: fixed code checks first, and an LLM judge with marking rules where needed',
      'Checking the judge: a sample graded by people, measuring how often they agree with it',
      'Report: what changed for each case since the last run, plus changes in cost and speed',
      'Automatic gate: block any change that makes a high-priority case worse',
    ],
    steps: [
      { title: 'Model the case', body: 'Expected properties, not exact answers: \'cites a real id\', \'returns valid JSON\', \'declines\'.' },
      { title: 'Write deterministic scorers first', body: 'They are free, fast and clear-cut. Only use a judge for what they cannot check.' },
      { title: 'Validate the judge', body: 'Grade a sample by hand and report how often you agree. A judge nobody has checked gives a number with no meaning.' },
      { title: 'Diff runs', body: 'The useful output is which cases changed their result, not the overall score.' },
      { title: 'Gate CI', body: 'A prompt or model change that makes a critical case worse does not get merged.' },
    ],
    outcome:
      'A repeatable tool that turns \'it feels better\' into a case-by-case comparison, with cost and speed included.',
    extensions: [
      'A side-by-side comparison mode that corrects for the judge favouring whichever answer comes first',
      'Automatically turn thumbs-down production traces into test cases',
      'Track cost per case, to catch a change that doubles token use',
    ],
  },
  {
    slug: 'ai-coding-assistant',
    title: 'Repository-aware coding assistant',
    level: 'expert',
    effort: '4 weeks',
    summary:
      'Retrieval and generation that understand code: answers questions about a real repository and suggests fixes with tests.',
    prerequisites: ['chunking-strategies', 'structured-output-and-tools', 'agent-reliability'],
    concepts: ['Code chunking', 'Symbol-aware retrieval', 'Patch generation', 'Test-driven verification', 'Sandboxing'],
    stack: ['Python', 'tree-sitter', 'a vector store', 'a model API', 'a sandboxed runner'],
    architecture: [
      'Index: read the code with tree-sitter, and chunk it by function and class, with the file path and names attached',
      'Retrieval: mixed search over code and docstrings, plus exact lookup by name',
      'Answering questions: based on the retrieved code, citing files and line numbers',
      'Fix mode: suggest a diff, apply it in a sandbox, run the tests, and report back',
      'Never change the real working copy without clear approval',
    ],
    steps: [
      { title: 'Chunk along syntax', body: 'Cut at function and class boundaries, never at a fixed number of characters. Half a function is just noise when retrieved.' },
      { title: 'Add symbol search', body: 'Looking up an exact name is what embeddings are worst at, and what developers need most.' },
      { title: 'Answer with citations', body: 'A file path and line range for every claim, so the answer can be checked.' },
      { title: 'Generate patches as diffs', body: 'A diff can be reviewed, but a rewritten file cannot.' },
      { title: 'Verify by running tests', body: 'In a sandbox, with a time limit and no network. A fix that fails the tests is rejected automatically.' },
    ],
    outcome:
      'An assistant that answers questions about a repository with citations and suggests fixes that pass the tests, without ever writing to the code unapproved.',
    extensions: [
      'Index the git history so it can explain why code changed',
      'Add a review mode that comments on a diff instead of writing one',
      'Measure how often suggested fixes are accepted, as the main metric',
    ],
  },
  {
    slug: 'ai-platform',
    title: 'Internal AI platform',
    level: 'expert',
    effort: '4–6 weeks',
    summary:
      'The final project: a shared gateway that several AI features run on, with routing, testing, cost tracking and rules.',
    prerequisites: ['latency-throughput-and-cost', 'observability-and-evals', 'ci-cd-for-ml'],
    concepts: ['Gateway pattern', 'Prompt registry', 'Cost attribution', 'Evaluation as CI', 'Governance'],
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'Redis', 'OpenTelemetry', 'Docker'],
    architecture: [
      'Gateway: one way in for every model call, with logins, quotas and routing',
      'Prompt registry: versioned templates, fetched by name, and logged with every call',
      'Cache layer: exact matches and shared prompt starts, with hit rates reported for each user of it',
      'Evaluation service: the testing tool run against every prompt or model change',
      'Cost tracking: tokens and spending for each team, feature and customer',
      'Rules: which models are approved, what data may be sent to them, and how long data is kept',
    ],
    steps: [
      { title: 'Start with the gateway', body: 'Even a thin proxy that logs tokens and enforces quotas pays for itself straight away.' },
      { title: 'Move prompts into the registry', body: 'Prompts buried in application code cannot be versioned, tested or rolled back.' },
      { title: 'Add evaluation as a gate', body: 'Reuse the evaluation tool so nobody can ship a change that has not been measured.' },
      { title: 'Attribute cost', body: 'Spending for each feature is what makes the conversation about trade-offs possible.' },
      { title: 'Write the governance rules down', body: 'Approved models, which kinds of data are allowed, how long data is kept, and who can approve an exception.' },
    ],
    outcome:
      'A platform several features rely on, with one place to see spending, quality and speed, and to change a model without touching every feature that uses it.',
    extensions: [
      'Let a new feature sign itself up without help',
      'Roll back automatically when a test gate fails after deployment',
      'A dashboard showing how quality and cost change over time for each feature',
    ],
  },
];

export function projectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}

export function projectsByLevel(level: Level): Project[] {
  return PROJECTS.filter((project) => project.level === level);
}
