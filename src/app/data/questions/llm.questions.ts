import { InterviewQuestion } from '../../core/models/content.models';

/** NLP, transformers, LLMs, RAG and fine-tuning. */
export const llmQuestions: InterviewQuestion[] = [
  {
    id: 'nlp-tfidf',
    question: 'What does the IDF term in TF-IDF do?',
    category: 'NLP',
    difficulty: 'beginner',
    kind: 'mathematical',
    answer:
      'It gives less weight to words that appear in many documents and more to rare ones, so a word that shows up everywhere adds almost nothing.',
    followUps: ['What does BM25 add on top?', 'Why is TF-IDF still used alongside embeddings?'],
  },
  {
    id: 'nlp-subword',
    question: 'Why do language models split text into pieces of words instead of whole words?',
    category: 'NLP',
    difficulty: 'intermediate',
    kind: 'conceptual',
    answer:
      'A vocabulary of whole words is huge and still meets unknown words, while single characters make sequences far too long. Word pieces give a fixed-size vocabulary that covers everything: any text can be broken into known pieces.',
    followUps: ['Roughly how many tokens per English word?', 'Why is code more token-expensive than prose?'],
  },
  {
    id: 'nlp-word2vec-limit',
    question: 'What limitation of Word2Vec did contextual models fix?',
    category: 'NLP',
    difficulty: 'intermediate',
    kind: 'conceptual',
    answer:
      'Each word has one fixed vector, so \'bank\' in \'river bank\' and \'savings bank\' gets the same one. Contextual models work out a different vector each time a word appears, based on the words around it.',
    followUps: ['How does attention produce that context?', 'Are static embeddings ever still useful?'],
  },
  {
    id: 'nlp-rnn-limits',
    question: 'What two limitations of RNNs did transformers remove?',
    category: 'NLP',
    difficulty: 'advanced',
    kind: 'conceptual',
    answer:
      'Processing one step at a time, which stopped the sequence being handled in parallel, and squeezing everything into a fixed-size memory, which lost detail on long inputs. Self-attention lets every position look directly at every other one, all in one parallel step.',
    followUps: ['What did transformers pay for this?', 'What exactly is the cost that grows with the square of the length?'],
  },
  {
    id: 'tf-attention-formula',
    question: 'Write down scaled dot-product attention and explain each term.',
    category: 'Transformers',
    difficulty: 'advanced',
    kind: 'mathematical',
    answer:
      'softmax(Q·Kᵀ / √d_k)·V. Q is what each token is looking for, K is what each token offers, Q·Kᵀ scores how relevant every pair is, √d_k is a scaling factor that stops softmax from going to extremes, and V is the content that gets mixed together using those scores.',
    mistake: 'Leaving out the scaling, or calling V the output instead of the content being averaged.',
    followUps: ['What changes for cross-attention?', 'What does the mask do?'],
  },
  {
    id: 'tf-sqrt-dk',
    question: 'Why divide by the square root of d_k?',
    category: 'Transformers',
    difficulty: 'advanced',
    kind: 'mathematical',
    answer:
      'Dot products of random long vectors grow in spread as d_k grows, so raw scores get bigger with more dimensions. Without scaling, softmax puts almost all its weight on one token and the gradients vanish. Dividing by √d_k keeps the spread roughly the same.',
    followUps: ['What would happen with d_k = 4,096 and no scaling?'],
  },
  {
    id: 'tf-multihead',
    question: 'Why multiple attention heads rather than one large one?',
    category: 'Transformers',
    difficulty: 'advanced',
    kind: 'conceptual',
    answer:
      'A single softmax has to compromise across every kind of relationship. Splitting the model\'s width into several smaller heads lets each learn a different pattern (neighbouring words, what a pronoun refers to, grammar) for about the same total compute.',
    followUps: ['What is d_head for d_model 1024 and 16 heads?', 'What is grouped-query attention for?'],
  },
  {
    id: 'tf-positional',
    question: 'Why do transformers need positional encoding?',
    category: 'Transformers',
    difficulty: 'intermediate',
    kind: 'conceptual',
    answer:
      'Attention is a weighted sum over a set, so shuffling the input just shuffles the output the same way. On its own it has no idea of order. Position has to be added in, using sine-wave, learned, relative or rotary encodings.',
    followUps: ['Why is RoPE the current default?', 'Why can a model not simply take longer inputs?'],
  },
  {
    id: 'tf-families',
    question: 'Encoder-only, decoder-only, encoder-decoder: what is each for?',
    category: 'Transformers',
    difficulty: 'intermediate',
    kind: 'architecture',
    answer:
      'Encoder-only reads in both directions and suits classification, pulling out facts, and embeddings (BERT-style). Decoder-only only looks backwards and suits writing, chat and tool use. Encoder-decoder turns one sequence into another and suits translation and summaries (T5-style).',
    followUps: ['Why did decoder-only models win out for general-purpose use?', 'Which kind would you use for searching by meaning?'],
  },
  {
    id: 'tf-quadratic',
    question: 'Why is transformer attention quadratic, and what is done about it?',
    category: 'Transformers',
    difficulty: 'expert',
    kind: 'conceptual',
    answer:
      'The score table is n x n for a sequence of length n, so compute and memory grow with n². Ways to reduce it: FlashAttention (the same maths, much less memory traffic), sliding-window and sparse patterns, linear-attention approximations, and retrieving what is needed instead of using a longer context.',
    followUps: ['Does FlashAttention change the result?', 'What is the KV cache and how does it grow?'],
  },
  {
    id: 'llm-temperature',
    question: 'What does temperature do, and what would you set for extraction?',
    category: 'LLMs',
    difficulty: 'beginner',
    kind: 'conceptual',
    answer:
      'It divides the logits before softmax. A low value sharpens choices towards the most likely token, and a high value spreads them out. For extraction or classification, use 0: there is one right answer, and randomness only adds risk.',
    mistake: 'Saying temperature 0 guarantees identical output. Batching and tiny rounding differences can still change a token.',
    followUps: ['How does top-p differ?', 'Why tune one and not both?'],
  },
  {
    id: 'llm-context-cost',
    question: 'A 100k-token prompt fits the context window. Why might it still be the wrong design?',
    category: 'LLMs',
    difficulty: 'advanced',
    kind: 'scenario',
    answer:
      'You pay for every input token on every call, the wait before the first token grows with the prompt, and models pay uneven attention across very long contexts, so useful content in the middle gets used less reliably. Retrieving the right few thousand tokens usually beats sending everything.',
    followUps: ['What is the \'lost in the middle\' effect?', 'How does caching the start of the prompt change the costs?'],
  },
  {
    id: 'llm-hallucination',
    question: 'Why do LLMs hallucinate, and can it be eliminated?',
    category: 'LLMs',
    difficulty: 'advanced',
    kind: 'conceptual',
    answer:
      'They are trained to produce likely continuations, not checked facts, so a fluent, believable answer is exactly what they are built to do. It can be limited (grounding with retrieval, requiring citations, allowing the model to decline, checking claims with code) but not removed.',
    mistake: 'Saying a bigger model or a stern prompt gets rid of it.',
    followUps: ['How would you measure hallucination rate?', 'Why must saying \'I don\'t know\' be rewarded in evaluation?'],
  },
  {
    id: 'llm-embedding-change',
    question: 'You switch embedding model. What must you do?',
    category: 'LLMs',
    difficulty: 'intermediate',
    kind: 'scenario',
    answer:
      'Embed and index every document again. Each model has its own vector space, so comparing new query vectors with old document vectors gives meaningless distances.',
    mistake: 'Assuming vectors with the same number of dimensions can be swapped.',
    followUps: ['How would you run the migration with no downtime?', 'How do you A/B test two retrievers?'],
  },
  {
    id: 'llm-structured',
    question: 'How do you guarantee parseable JSON from a model?',
    category: 'LLMs',
    difficulty: 'intermediate',
    kind: 'coding',
    answer:
      'Use the provider\'s schema-restricted output mode where it exists, which makes invalid output impossible. Otherwise check the output against a schema, and if it fails, retry once with the error added to the prompt.',
    code: {
      lang: 'python',
      code: `try:
    result = Schema.model_validate_json(raw)
except ValidationError as error:
    raw = call_model(f"{prompt}\\n\\nInvalid: {error}\\nReturn valid JSON only.")
    result = Schema.model_validate_json(raw)`,
    },
    followUps: ['Why is \'please return JSON\' not enough in production?', 'What do you log when the retry also fails?'],
  },
  {
    id: 'rag-vs-finetune',
    question: 'RAG or fine-tuning: how do you decide?',
    category: 'RAG',
    difficulty: 'intermediate',
    kind: 'scenario',
    answer:
      'Missing knowledge → RAG: it handles private and changing information and supports citations. Wrong behaviour (format, tone, a narrow skill) → fine-tuning. They work well together. Try prompting first, because it only costs an afternoon.',
    mistake: 'Fine-tuning on documentation to make a model \'know\' a product. It learns the writing style far more than the facts, and every update needs retraining.',
    followUps: ['What does fine-tuning save when the volume is high?', 'When is neither the answer?'],
  },
  {
    id: 'rag-pipeline-stages',
    question: 'Walk through a RAG pipeline and name a failure mode at each stage.',
    category: 'RAG',
    difficulty: 'advanced',
    kind: 'architecture',
    answer:
      'Parsing (tables get mangled), chunking (ideas get split across chunks), embedding (the wrong model, or text silently cut off), indexing and retrieval (top-k too small, no keyword search), reranking (missing, so the right chunk sits at rank 14), and generation (no instruction to stick to the sources, so the model answers from memory).',
    followUps: ['How do you tell a retrieval failure apart from a generation failure?', 'What do you log per request to make that possible?'],
  },
  {
    id: 'rag-chunk-size',
    question: 'How do you choose chunk size and overlap?',
    category: 'RAG',
    difficulty: 'advanced',
    kind: 'scenario',
    answer:
      'Start at 400 to 800 tokens with 10 to 15% overlap, cut along the document\'s structure instead of by character count, and tune against a labelled retrieval set using recall@k. Smaller chunks are found more precisely but lose context, and larger ones blur the embedding.',
    followUps: ['What is parent/child retrieval?', 'How do you keep tables intact?'],
  },
  {
    id: 'rag-hybrid',
    question: 'Why add keyword search to a vector-based RAG system?',
    category: 'RAG',
    difficulty: 'advanced',
    kind: 'conceptual',
    answer:
      'Dense retrieval blurs rare exact strings: part numbers, error codes, function names and surnames. BM25 rewards exactly those. Running both and merging them with reciprocal rank fusion beats either one alone.',
    followUps: ['Why is RRF preferred over averaging the scores?', 'How would you evaluate the gain?'],
  },
  {
    id: 'rag-rerank',
    question: 'Bi-encoder versus cross-encoder in retrieval?',
    category: 'RAG',
    difficulty: 'advanced',
    kind: 'architecture',
    answer:
      'A bi-encoder turns the query and the document into vectors separately, so documents can be prepared in advance and search is fast: that is retrieval. A cross-encoder scores the pair together, which is much more accurate but needs one model run per candidate, so it reranks a shortlist of 20 to 50.',
    followUps: ['Why can a cross-encoder\'s work not be done in advance?', 'How many candidates would you rerank?'],
  },
  {
    id: 'rag-metrics',
    question: 'Recall@5 is 0.95 but answers are still wrong. Where is the problem?',
    category: 'RAG',
    difficulty: 'advanced',
    kind: 'debugging',
    answer:
      'Retrieval is working, so the problem is further along: too much irrelevant context next to the right chunk, a poor order, no requirement to cite, or a prompt that does not force the model to stick to the sources and allow it to decline.',
    followUps: ['Which generation metrics would you add?', 'How do you check that an LLM judge can be trusted?'],
  },
  {
    id: 'rag-injection',
    question: 'A retrieved document contains instructions telling the model to send data out. What stops it?',
    category: 'RAG',
    difficulty: 'expert',
    kind: 'scenario',
    answer:
      'Not the prompt. The controls sit outside the model: tools with only the access they need, permission checks in code for each user, a person approving actions that cannot be undone, filtering what can leave the system, and retrieved content clearly marked so it can never grant permissions.',
    explanation: 'This is indirect prompt injection, and it is why tool permissions, not prompt wording, are the real security boundary.',
    followUps: ['How would you detect an attempt?', 'What is the OWASP LLM top ten?'],
  },
  {
    id: 'ft-lora',
    question: 'How does LoRA make fine-tuning cheap?',
    category: 'Fine-Tuning',
    difficulty: 'expert',
    kind: 'mathematical',
    answer:
      'It freezes the original weights and learns a small update B·A added to chosen matrices. At rank 8 on a 4096x4096 layer, that is 65,000 trainable values instead of 16.7 million, so the gradients and optimiser memory, which take up most of training memory, only exist for the small add-on.',
    followUps: ['What do rank and alpha control?', 'What does QLoRA add?'],
  },
  {
    id: 'ft-forgetting',
    question: 'What is catastrophic forgetting and how do you limit it?',
    category: 'Fine-Tuning',
    difficulty: 'advanced',
    kind: 'conceptual',
    answer:
      'Training hard on narrow data overwrites general skills. Limit it with fewer epochs, a lower learning rate, parameter-efficient methods, mixing general instruction data into the set, and testing on general benchmarks as well as your own task.',
    mistake: 'Only measuring the target task, so the drop in other skills stays hidden until users find it.',
    followUps: ['Why does LoRA reduce this?', 'How much general data would you mix in?'],
  },
  {
    id: 'ft-data',
    question: 'How much data do you need to fine-tune, and what matters most?',
    category: 'Fine-Tuning',
    difficulty: 'advanced',
    kind: 'scenario',
    answer:
      'For format and style, a few hundred consistent examples are often enough. For a harder skill, a few thousand. Quality and consistency matter far more than volume. Every inconsistency in the data is a behaviour you are teaching.',
    followUps: ['How do you build a held-back test set for this?', 'What does keeping it to 1 to 3 epochs protect against?'],
  },
  {
    id: 'llm-quantisation',
    question: 'What does quantisation cost you?',
    category: 'LLMs',
    difficulty: 'expert',
    kind: 'conceptual',
    answer:
      'It stores weights in fewer bits (8-bit usually loses almost nothing, while 4-bit gives up a measurable amount of quality) in exchange for much less memory and often more speed. How much is lost depends on the task, so test it on your own evaluation set instead of assuming.',
    followUps: ['What is NF4?', 'How does this interact with QLoRA training?'],
  },
];
