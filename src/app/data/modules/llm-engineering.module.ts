import { Module } from '../../core/models/content.models';

export const llmEngineeringModule: Module = {
  slug: 'llm-engineering',
  title: 'LLM Engineering',
  short: 'LLM',
  stage: 11,
  level: 'advanced',
  tagline: 'Tokens, context, sampling settings, embeddings, and how to manage prompts.',
  description:
    'LLM engineering is the discipline of building dependable systems on top of a stochastic ' +
    'component. That means knowing exactly what a token is, what each sampling parameter does to ' +
    'the output distribution, how embeddings turn text into geometry, and how to manage prompts ' +
    'like the production assets they are.',
  topics: [
    {
      slug: 'tokens-and-context',
      title: 'Tokens, context windows and cost',
      module: 'llm-engineering',
      level: 'intermediate',
      minutes: 9,
      summary: 'The unit that models work and charge in, and how the context window really gets used up.',
      why: 'Tokens are the currency of everything to do with language models. Speed, price and the hard limit on how much the model can see are all measured in them.',
      prerequisites: ['text-preprocessing', 'transformer-architecture'],
      outcomes: [
        'Estimate how many tokens an input will use',
        'Share a context window between the system prompt, chat history and retrieved text',
        'Explain why a long context still costs you even when it fits',
      ],
      tags: ['tokens', 'context window', 'cost'],
      blocks: [
        { kind: 'flow', id: 'tokens-and-context' },
        {
          kind: 'text',
          body: 'A token is a piece of a word. For ordinary English it is about **0.75 words per token**, or roughly four characters. Code, JSON, non-Latin scripts and unusual names use a lot more tokens per character, which is why a request that looks small can be expensive.',
        },
        {
          kind: 'text',
          body: 'Tokens matter for three practical reasons. You pay per token, both in and out. Everything you send must fit in the context window. And the more tokens the model reads, the longer it takes before the first word of the reply appears.',
        },
        { kind: 'visual', id: 'tokenizer', caption: 'Tokenise some text and see how many tokens it uses.' },
        {
          kind: 'table',
          head: ['Context consumer', 'Typical share', 'How to reduce it'],
          rows: [
            ['System prompt', 'Fixed, every call', 'Trim it once, carefully, and cache it if the provider supports that'],
            ['Conversation history', 'Grows without limit', 'Keep only the recent turns, or summarise the older ones'],
            ['Retrieved context', 'Largest variable part', 'Rerank and keep the best few chunks, not the top twenty'],
            ['Tool definitions', 'Fixed per call', 'Only offer the tools that matter for the current step'],
            ['Output', 'Reserved, not optional', 'Set the maximum output length on purpose. Leave room, or the answer gets cut off'],
          ],
        },
        {
          kind: 'note',
          tone: 'warn',
          title: '\'It fits in the window\' is not a design',
          body: 'Cost rises roughly in step with input tokens, and attention cost rises with the square of the length, so a 100k-token prompt is slow and expensive on every call. Good retrieval beats a big context: the right text in the first few thousand tokens does better than everything dumped in.',
        },
        {
          kind: 'code',
          lang: 'python',
          caption: 'Working out a request\'s budget before sending it',
          code: `MAX_CONTEXT = 128_000
RESERVED_OUTPUT = 2_000


def build_messages(system: str, history: list[dict], chunks: list[str]) -> list[dict]:
    budget = MAX_CONTEXT - RESERVED_OUTPUT - count_tokens(system)

    # History is trimmed from the oldest end; retrieval keeps the best chunks.
    kept_history, used = [], 0
    for message in reversed(history):
        size = count_tokens(message["content"])
        if used + size > budget * 0.3:
            break
        kept_history.insert(0, message)
        used += size

    context, ctx_used = [], 0
    for chunk in chunks:                       # already sorted by relevance
        size = count_tokens(chunk)
        if ctx_used + size > budget - used:
            break
        context.append(chunk)
        ctx_used += size

    return [{"role": "system", "content": system}, *kept_history,
            {"role": "user", "content": "\\n\\n".join(context)}]`,
        },
        {
          kind: 'quiz',
          quiz: {
            id: 'tok-1',
            prompt: 'Roughly how many tokens is a 4,000-word English document?',
            options: ['About 1,000', 'About 5,300', 'About 40,000', 'About 400'],
            answer: 1,
            explanation:
              '4,000 words / 0.75 ≈ 5,333 tokens. A handy mental check when deciding whether a document needs to be split into chunks.',
          },
        },
      ],
      resources: [
        { label: 'Anthropic: context windows', url: 'https://docs.anthropic.com/en/docs/build-with-claude/context-windows', kind: 'docs' },
        { label: 'tiktoken (BPE tokenizer)', url: 'https://github.com/openai/tiktoken', kind: 'repo' },
      ],
      related: ['llm-apis-and-parameters', 'chunking-strategies'],
    },
    {
      slug: 'llm-apis-and-parameters',
      title: 'Inference parameters: temperature, top-k, top-p',
      module: 'llm-engineering',
      level: 'intermediate',
      minutes: 8,
      summary: 'How sampling turns a list of probabilities into text, and which setting to change.',
      why: 'These settings decide how predictable your system is. Get them wrong and you get either robotic repetition or answers that vary too much to use, and the defaults are rarely right for a particular task.',
      prerequisites: ['tokens-and-context'],
      outcomes: [
        'Explain what temperature does to the probabilities',
        'Choose between top-k and top-p, and pick a sensible value',
        'Pick settings that suit the task',
      ],
      tags: ['temperature', 'sampling', 'top-p', 'inference'],
      blocks: [
        {
          kind: 'text',
          body: 'At every step the model gives a probability to every token in its vocabulary. Sampling settings reshape those probabilities before one token is picked.',
        },
        {
          kind: 'text',
          body: 'Here is an example. After "The capital of France is", the model might give " Paris" 92%, " a" 3%, " located" 2%, and thousands of other tokens tiny shares of the rest. Always picking the top token gives safe, repetitive text. Sampling now and then from the lower ones gives variety, along with the risk of a strange word choice. The settings below decide how far down that list the model is allowed to go.',
        },
        { kind: 'visual', id: 'sampling', caption: 'Move temperature and top-p and watch the probabilities change.' },
        {
          kind: 'table',
          head: ['Parameter', 'Effect', 'Typical'],
          rows: [
            ['Temperature', 'Divides the raw scores. Low values favour the top token more, high values even things out', '0 for pulling out data, 0.7 for writing'],
            ['Top-k', 'Keeps only the k most likely tokens', '20–50, or unused'],
            ['Top-p (nucleus)', 'Keeps the smallest group of tokens whose probabilities add up to p', '0.9–0.95'],
            ['Frequency / presence penalty', 'Discourages repeating tokens already produced', 'Small, for long generation'],
            ['Max tokens', 'Hard cap on output length', 'Always set it'],
            ['Stop sequences', 'Ends generation at a marker', 'Useful for structured output'],
          ],
        },
        {
          kind: 'note',
          tone: 'tip',
          title: 'Adjust one, not both',
          body: 'Temperature and top-p both control randomness, and they affect each other in confusing ways. The usual approach is to leave top-p at about 0.95 and adjust temperature, or to set temperature to 0 when you want the most predictable behaviour possible.',
        },
        {
          kind: 'table',
          head: ['Task', 'Temperature', 'Why'],
          rows: [
            ['Classification, extraction, routing', '0', 'There is one correct answer, so any variation is pure risk'],
            ['Code generation', '0–0.2', 'A little variety helps, but wrong answers do not'],
            ['Summarisation', '0.3', 'Mild phrasing freedom'],
            ['Chat and explanation', '0.7', 'Natural, non-repetitive prose'],
            ['Brainstorming, creative drafts', '0.9–1.0', 'Diversity is the point'],
          ],
        },
        {
          kind: 'note',
          tone: 'warn',
          title: 'Temperature 0 does not guarantee the same output every time',
          body: 'Batching, hardware and tiny rounding differences can still change one token, and that one token can change everything after it. If you need exactly the same answer again, cache the response instead of assuming the model will repeat itself.',
        },
        {
          kind: 'quiz',
          quiz: {
            id: 'samp-1',
            prompt: 'An invoice extraction service returns slightly different field values on identical documents. First fix?',
            options: [
              'Raise the temperature to get more variety',
              'Set temperature to 0 and force the output to follow a schema',
              'Use a larger model',
              'Increase max tokens',
            ],
            answer: 1,
            explanation:
              'Extraction has one right answer. Randomness only hurts here, and forcing the output into a schema removes the remaining variation in format.',
          },
        },
      ],
      resources: [
        { label: 'Anthropic Messages API reference', url: 'https://docs.anthropic.com/en/api/messages', kind: 'docs' },
        { label: 'The Curious Case of Neural Text Degeneration (top-p)', url: 'https://arxiv.org/abs/1904.09751', kind: 'paper' },
      ],
      related: ['prompt-engineering', 'latency-throughput-and-cost'],
    },
    {
      slug: 'embeddings-explained',
      title: 'Embeddings: text as geometry',
      module: 'llm-engineering',
      level: 'intermediate',
      minutes: 10,
      summary: 'Text, then vector, then similarity search, and the choices that decide how good retrieval is.',
      why: 'Embeddings connect language and search. Every RAG system, semantic search feature, duplicate finder and grouping of user feedback runs on them.',
      prerequisites: ['word-embeddings', 'vectors-and-matrices'],
      outcomes: [
        'Explain what an embedding model produces, and how to compare two vectors',
        'Choose an embedding model based on the things that really matter',
        'Avoid the three most common embedding mistakes',
      ],
      tags: ['embeddings', 'cosine similarity', 'retrieval'],
      blocks: [
        {
          kind: 'text',
          body: 'An embedding model turns a piece of text into a fixed-length list of numbers (usually 384 to 3,072 of them), placed so that texts with similar meaning end up close together. Unlike Word2Vec, the vector depends on the whole input, so \'bank\' in two different sentences lands in two different places.',
        },
        { kind: 'visual', id: 'embeddings', caption: 'Search this flattened view of the space and see the nearest neighbours.' },
        {
          kind: 'text',
          body: 'Here is why this is useful. "How do I reset my password?" and "I forgot my login" share almost no words, so keyword search would not match them. Their embeddings, though, sit close together, so a search by meaning finds one from the other. Closeness is usually measured with cosine similarity: 1 means the same direction, around 0 means unrelated.',
        },
        {
          kind: 'code',
          lang: 'python',
          caption: 'Semantic search over a handful of documents',
          code: `import numpy as np
from sentence_transformers import SentenceTransformer

model = SentenceTransformer("all-MiniLM-L6-v2")   # 384 dimensions

docs = [
    "Reset a forgotten password from the account settings page.",
    "Refunds are processed within five business days.",
    "Two-factor authentication can be enabled in security settings.",
]

# normalize_embeddings makes the dot product equal to cosine similarity.
doc_vecs = model.encode(docs, normalize_embeddings=True)
query_vec = model.encode("I cannot log in", normalize_embeddings=True)

scores = doc_vecs @ query_vec
for rank in np.argsort(scores)[::-1]:
    print(f"{scores[rank]:.3f}  {docs[rank]}")

# 0.421  Reset a forgotten password from the account settings page.
# 0.318  Two-factor authentication can be enabled in security settings.
# 0.061  Refunds are processed within five business days.`,
        },
        {
          kind: 'table',
          head: ['Choice', 'What to weigh'],
          rows: [
            ['Dimensions', 'More dimensions can capture more, but cost storage and search time. 384–1024 covers most needs'],
            ['Max input length', 'Text past the limit is cut off without warning, so match the limit to your chunk size'],
            ['Domain', 'General models handle everyday text. Code, legal and medical text do better with specialist models'],
            ['Multilingual', 'Needed if questions and documents are in different languages'],
            ['Hosted vs local', 'Hosted is simpler. Running it yourself removes per-call costs and keeps data inside your network'],
            ['Asymmetric support', 'Some models embed short questions and long passages differently, which improves retrieval'],
          ],
        },
        {
          kind: 'note',
          tone: 'warn',
          title: 'Three mistakes that quietly ruin retrieval',
          body: 'Embedding questions with one model and documents with another, when the two spaces have nothing to do with each other. Changing the embedding model without re-indexing everything. And quietly cutting off chunks longer than the model\'s input limit, so the end of every chunk is invisible to search.',
        },
        {
          kind: 'quiz',
          quiz: {
            id: 'emb-1',
            prompt: 'You upgrade your embedding model. What must happen to the existing index?',
            options: [
              'Nothing, vectors are compatible',
              'Every document has to be embedded and indexed again',
              'Only new documents use the new model',
              'Re-embed the queries only',
            ],
            answer: 1,
            explanation:
              'Each model has its own space. Comparing a new question vector with old document vectors gives meaningless distances, so changing models means a full re-index.',
          },
        },
      ],
      resources: [
        { label: 'Sentence Transformers documentation', url: 'https://sbert.net/', kind: 'docs' },
        { label: 'MTEB embedding benchmark leaderboard', url: 'https://huggingface.co/spaces/mteb/leaderboard', kind: 'tool' },
      ],
      related: ['vector-search-and-hybrid', 'rag-pipeline'],
    },
    {
      slug: 'prompt-infrastructure',
      title: 'Managing prompts: templates, versions and caching',
      module: 'llm-engineering',
      level: 'advanced',
      minutes: 8,
      summary: 'Treating prompts as versioned files with tests, and making use of prefix caching.',
      why: 'The gap between a prototype and a product is mostly about running it: where prompts live, how they are changed safely, and how repeated starting text is paid for once instead of on every call.',
      prerequisites: ['prompt-engineering', 'llm-apis-and-parameters'],
      outcomes: [
        'Keep prompts as versioned templates, separate from the application code',
        'Arrange requests so a cached starting section gets reused',
        'Roll out a prompt change without deploying it blindly',
      ],
      tags: ['prompts', 'templates', 'caching', 'versioning'],
      blocks: [
        {
          kind: 'text',
          body: 'At first a prompt is a string inside your code. That is fine until three people are editing it, a small wording change breaks a feature nobody tested, and nobody can say which version was live when a customer complained. Prompt infrastructure means treating prompts like any other important code: give each one a name and a version, review changes, test them, and record which version produced each answer.',
        },
        {
          kind: 'code',
          lang: 'python',
          caption: 'A registry, so a prompt change shows up as a diff you can review',
          code: `from dataclasses import dataclass
from string import Template


@dataclass(frozen=True)
class PromptSpec:
    name: str
    version: str
    template: Template
    temperature: float

    def render(self, **kwargs: str) -> str:
        return self.template.substitute(**kwargs)


REGISTRY = {
    "support.answer": PromptSpec(
        name="support.answer",
        version="2026-09-14",
        template=Template(
            "Answer using only the context below. If it is not there, say NOT_IN_DOCS.\\n\\n"
            "Context:\\n$context\\n\\nQuestion: $question"
        ),
        temperature=0.0,
    ),
}

spec = REGISTRY["support.answer"]
# Log name + version with every call, so a bad output traces to an exact prompt.`,
        },
        {
          kind: 'text',
          body: 'With this in place, every logged response can record `prompt.name` and `prompt.version`. When quality drops, you can see straight away whether a prompt change shipped at that moment, and switch back to the previous version without a code deploy.',
        },
        { kind: 'heading', text: 'Prefix caching' },
        {
          kind: 'text',
          body: 'Providers can cache the processed start of a prompt, so repeated system instructions, tool definitions and examples are not processed again on every request. That means **order matters**: put everything that stays the same first and everything that changes per request last. Getting this right can cut both cost and the wait for the first token a lot on busy endpoints.',
        },
        {
          kind: 'list',
          items: [
            '**The fixed start**: system prompt, tool definitions, examples and long reference documents.',
            '**Then**: the conversation history, from oldest to newest.',
            '**Last**: the retrieved text and the current question.',
          ],
        },
        {
          kind: 'note',
          tone: 'tip',
          title: 'Ship prompt changes the way you ship code changes',
          body: 'Run the evaluation suite, send the change to a small share of traffic, compare the numbers you chose in advance, then roll it out further. A prompt edit can change behaviour more than switching models, and it is much easier to do by accident.',
        },
        {
          kind: 'quiz',
          quiz: {
            id: 'pi-1',
            prompt: 'Why put retrieved context at the end of the prompt rather than the beginning?',
            options: [
              'Models read backwards',
              'It keeps the fixed start cacheable, since the retrieved part changes with every request',
              'It reduces hallucination',
              'It lowers the token count',
            ],
            answer: 1,
            explanation:
              'Prefix caching only helps up to the first character that differs. Putting per-request content at the front breaks the cache for the whole prompt.',
          },
        },
      ],
      resources: [
        { label: 'Anthropic prompt caching', url: 'https://docs.anthropic.com/en/docs/build-with-claude/prompt-caching', kind: 'docs' },
        { label: 'Jinja2 templating', url: 'https://jinja.palletsprojects.com/', kind: 'docs' },
      ],
      related: ['latency-throughput-and-cost', 'observability-and-evals'],
    },
    {
      slug: 'hugging-face-ecosystem',
      title: 'Hugging Face, and running open models yourself',
      module: 'llm-engineering',
      level: 'intermediate',
      minutes: 9,
      summary:
        'Pipelines, tokenizers and AutoModel, the model hub, and what changes when the model runs on your own hardware.',
      why: 'Open-weight models are the alternative to a pay-per-use API: no cost per token, no data leaving your network, and full control over the version. The price is that serving, memory and speed become your problem, and Hugging Face is where almost all of that starts.',
      prerequisites: ['pytorch-and-frameworks', 'tokens-and-context'],
      outcomes: [
        'Run a model three ways: with pipeline, with AutoModel, and as a local server',
        'Read a model card and judge whether a model fits your needs',
        'Estimate how much memory a model needs before you download it',
      ],
      tags: ['hugging face', 'transformers', 'ollama', 'open models'],
      blocks: [
        {
          kind: 'text',
          body: 'Hugging Face is where most open models live. It hosts hundreds of thousands of models and datasets, and its `transformers` library gives you one consistent way to download and run them. If a paper releases a model, it is usually there within days, with the same few lines of code to load it as any other.',
        },
        {
          kind: 'text',
          body: 'The library works at three levels, and picking the right one saves a lot of code. **`pipeline`** is one line for a standard task. **`AutoTokenizer` + `AutoModel`** gives you the raw tensors when you need control. A **served endpoint** (vLLM, TGI, Ollama) is what you use when the model has to answer many requests instead of running inside one script.',
        },
        {
          kind: 'code',
          lang: 'python',
          caption: 'The same model, with three levels of control',
          code: `from transformers import AutoModelForSequenceClassification, AutoTokenizer, pipeline

# 1. Pipeline: tokenisation, batching and decoding handled for you.
classify = pipeline("sentiment-analysis", model="distilbert-base-uncased-finetuned-sst-2-english")
print(classify("The migration finished three days early."))
# [{'label': 'POSITIVE', 'score': 0.9998}]

# 2. Tokenizer + model, when you need logits, embeddings or custom batching.
name = "distilbert-base-uncased-finetuned-sst-2-english"
tok = AutoTokenizer.from_pretrained(name)
model = AutoModelForSequenceClassification.from_pretrained(name)

batch = tok(["ships on time", "broke immediately"], padding=True, return_tensors="pt")
logits = model(**batch).logits          # (2, 2): raw scores, not probabilities
print(logits.softmax(-1).round(decimals=3))`,
        },
        {
          kind: 'code',
          lang: 'bash',
          caption: '3. A local server, for anything that handles real traffic',
          code: `# Ollama: simplest path to a local chat model
ollama pull llama3.2
ollama run llama3.2 "Summarise this changelog in three bullets"

# vLLM: an OpenAI-compatible endpoint with continuous batching
vllm serve meta-llama/Llama-3.1-8B-Instruct --max-model-len 8192

curl http://localhost:8000/v1/chat/completions \\
  -H "Content-Type: application/json" \\
  -d '{"model": "meta-llama/Llama-3.1-8B-Instruct",
       "messages": [{"role": "user", "content": "hello"}]}'`,
        },
        {
          kind: 'visual',
          id: 'quantisation',
          caption: 'Fewer bits means fewer possible values for each weight, so the weights get rounded more roughly.',
        },
        { kind: 'heading', text: 'Will it fit?' },
        {
          kind: 'table',
          head: ['Precision', 'Bytes per parameter', '7B model', '70B model'],
          rows: [
            ['fp32', '4', '~28 GB', '~280 GB'],
            ['fp16 / bf16', '2', '~14 GB', '~140 GB'],
            ['8-bit', '1', '~7 GB', '~70 GB'],
            ['4-bit', '0.5', '~3.5 GB', '~35 GB'],
          ],
          caption: 'This is the weights only. Add the KV cache, which grows with context length and the number of users at once, plus spare room for the working memory.',
        },
        {
          kind: 'note',
          tone: 'tip',
          title: 'Read the model card before the benchmark table',
          body: 'The model card tells you the licence, what data it was trained on, what it is meant for and its known weaknesses. A model that scores well but forbids commercial use is not an option, and finding that out after you have built it in is an expensive lesson.',
        },
        {
          kind: 'note',
          tone: 'warn',
          title: 'A downloaded model can run code',
          body: 'Prefer `safetensors` files over pickle-based checkpoints, which can run any code when loaded. Pin a specific revision instead of following `main`, so the model you checked is the model you serve.',
        },
        {
          kind: 'quiz',
          quiz: {
            id: 'hf-1',
            prompt: 'You have a 24 GB GPU and want to serve a 70B model. What is the realistic option?',
            options: [
              'Load it in fp16',
              'Shrink it to 4-bit and accept some loss of quality, or use a smaller model',
              'Increase the batch size',
              'Use a longer context window',
            ],
            answer: 1,
            explanation:
              'A 70B model at fp16 needs about 140 GB just for the weights. Even at 4-bit it is about 35 GB, still more than one 24 GB card, so the options are several GPUs, a smaller model, or a hosted API.',
          },
        },
      ],
      resources: [
        { label: 'Hugging Face Transformers documentation', url: 'https://huggingface.co/docs/transformers/index', kind: 'docs' },
        { label: 'Ollama', url: 'https://ollama.com/', kind: 'tool' },
        { label: 'safetensors', url: 'https://huggingface.co/docs/safetensors/index', kind: 'docs' },
      ],
      related: ['model-selection-and-cost', 'serving-and-inference'],
    },
    {
      slug: 'model-selection-and-cost',
      title: 'Choosing a model: quality, speed and cost',
      module: 'llm-engineering',
      level: 'advanced',
      minutes: 11,
      summary:
        'Top hosted models versus open-weight ones, public benchmarks versus your own tests, and the sums that decide it.',
      why: 'Which model you choose is the biggest single factor in both quality and the bill, and it is usually chosen from a screenshot of a leaderboard. The real decision is a measurement on your own task, within your own speed and cost budget.',
      prerequisites: ['genai-evaluation', 'llm-apis-and-parameters'],
      outcomes: [
        'Run a fair head-to-head test between candidate models',
        'Read a public benchmark without trusting it too much',
        'Work out the point where running a model yourself becomes cheaper than a hosted API',
      ],
      tags: ['model selection', 'benchmarks', 'cost', 'routing'],
      blocks: [

        {
          kind: 'text',
          body: 'Choosing a model is a buying decision with engineering consequences, and the urge to grab the biggest one available is usually wrong. The right question is not which model is best, but which is the cheapest one that passes your tests.',
        },
        {
          kind: 'text',
          body: 'Putting it that way matters, because it forces you to build the tests first. Without them, every comparison falls back on gut feeling and benchmark scores measured on something other than your task.',
        },
        {
          kind: 'heading',
          text: 'What actually separates models',
        },
        {
          kind: 'list',
          items: [
            '**Ability** on *your* task, measured on your own examples. Public leaderboards only roughly match, and they are skewed because models get trained on the benchmark questions.',
            '**Context window**, which decides how much fits in a prompt, although quality often drops well before the stated limit.',
            '**Speed**, which is often what decides it for anything interactive.',
            '**Price**, remembering that output tokens usually cost several times more than input tokens.',
            '**Where it runs.** A hosted API is the quickest way to start. A self-served open-weight model is the answer when data cannot leave your network, or at volumes where paying per token stops making sense.',
          ],
        },
        {
          kind: 'heading',
          text: 'The approach that saves the most money',
        },
        {
          kind: 'text',
          body: 'Most workloads are uneven: most requests are easy and a few are hard. Sending the easy ones to a small, cheap model, and passing a request up only when confidence is low or a check fails, usually cuts costs many times over while keeping quality on the hard cases. It takes more engineering than using one model for everything, and at high volume it is almost always worth it.',
        },
        {
          kind: 'note',
          tone: 'warn',
          title: 'Assume you will switch',
          body: 'This field moves so fast that today\'s best choice will not be next year\'s. Keep calls to any one provider behind a single interface, keep prompts in files instead of scattered through the code, and keep your test suite able to run against any model. Switching should mean changing a setting and running the tests, not a rewrite.',
        },
        {
          kind: 'table',
          head: ['', 'Frontier API', 'Open weights, hosted', 'Open weights, self-hosted'],
          rows: [
            ['Quality ceiling', 'Highest today', 'Close on many tasks', 'Same as hosted, your tuning'],
            ['Cost shape', 'Per token', 'Per token, usually lower', 'Per GPU-hour, busy or idle'],
            ['Data path', 'Leaves your network', 'Leaves your network', 'Stays inside it'],
            ['Version control', "Provider's schedule", 'You pin it', 'You pin it'],
            ['Fine-tuning', 'Limited, provider-specific', 'Full', 'Full'],
            ['Operational load', 'None', 'Low', 'Real: GPUs, upgrades, scaling'],
          ],
        },
        { kind: 'heading', text: 'Benchmarks help you shortlist. They do not make the decision' },
        {
          kind: 'list',
          items: [
            '**Leakage**: public benchmark questions end up in training data, so scores creep up without the model really getting better.',
            '**Fit**: a model that is great at competition maths may be average at filling in your extraction schema.',
            '**Averaging**: one headline number hides the specific sub-task you actually care about.',
            '**Use them to shortlist** three candidates, then decide using your own test set. That test set is what matters. The leaderboard is only a hint.',
          ],
        },
        {
          kind: 'code',
          lang: 'python',
          caption: 'A head-to-head test that ends in a decision table',
          code: `import time

CANDIDATES = ["small-fast", "large-capable", "open-8b-local"]

def bake_off(cases):
    for model in CANDIDATES:
        scores, latencies, tokens = [], [], 0

        for case in cases:
            started = time.perf_counter()
            reply = call(model, case.prompt)
            latencies.append(time.perf_counter() - started)
            tokens += reply.usage.total
            scores.append(grade(reply.text, case))   # your rubric, not a vibe

        latencies.sort()
        print(f"{model:>14}  quality {sum(scores)/len(scores):.3f}"
              f"  p95 {latencies[int(len(latencies) * 0.95)]:.2f}s"
              f"  cost/1k {price(model, tokens) / len(cases) * 1000:.2f}")`,
        },
        {
          kind: 'math',
          expr: 'break-even monthly tokens ≈ (GPU hours × hourly rate) / API price per token',
          note: 'Count engineering time and on-call work on the GPU side. Running it yourself usually wins at steady high volume and loses when traffic is low and spiky.',
        },
        {
          kind: 'note',
          tone: 'tip',
          title: 'Route rather than choose',
          body: 'Most products do not need just one model. Classification, routing and extraction go to a small fast model, while analysis and writing go to a stronger one. That split usually saves more than any deal with a provider, and it needs the same test set to keep it honest.',
        },
        {
          kind: 'quiz',
          quiz: {
            id: 'sel-1',
            prompt: 'A model tops the leaderboard but scores worse than a smaller one on your 40-case eval set. What do you ship?',
            options: [
              'The leaderboard leader, because the benchmark covers more ground',
              'The one that wins on your own test set, because that measures your actual task',
              'Both, alternating',
              'Neither, wait for the next release',
            ],
            answer: 1,
            explanation:
              'A benchmark measures an average over tasks that are not yours. Your own test set is the only measurement of the job you are paying the model to do.',
          },
        },
      ],
      resources: [
        { label: 'Hugging Face open LLM leaderboards', url: 'https://huggingface.co/open-llm-leaderboard', kind: 'tool' },
        { label: 'LMSYS Chatbot Arena', url: 'https://lmarena.ai/', kind: 'tool' },
        { label: 'Anthropic model overview', url: 'https://docs.anthropic.com/en/docs/about-claude/models/overview', kind: 'docs' },
      ],
      related: ['latency-throughput-and-cost', 'genai-evaluation'],
    },
  ],
};
