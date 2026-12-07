import { Module } from '../../core/models/content.models';

export const generativeAiModule: Module = {
  slug: 'generative-ai',
  title: 'Generative AI',
  short: 'GenAI',
  stage: 10,
  level: 'intermediate',
  tagline: 'Foundation models, prompting, structured output, tool use and evaluation.',
  description:
    'Generative AI is where most engineering roles now sit: you are rarely training the model and ' +
    'almost always designing the system around it. This stage covers what a foundation model is, ' +
    'how to instruct it reliably, how to get machine-readable output, and how to tell whether any ' +
    'of it works.',
  topics: [
    {
      slug: 'foundation-models',
      title: 'Foundation models, and how they are trained',
      module: 'generative-ai',
      level: 'intermediate',
      minutes: 11,
      summary: 'Pretraining, instruction tuning and preference tuning: the three stages behind an assistant.',
      why: 'A model\'s behaviour makes sense once you know which training stage caused it. Refusals, formatting habits, telling users what they want to hear, and knowledge cut-off dates all come from a particular stage.',
      prerequisites: ['transformer-architecture'],
      outcomes: [
        'Tell a base model apart from an instruction-tuned one',
        'Explain what RLHF and preference tuning do',
        'Think clearly about what \'emergent ability\' does and does not mean',
      ],
      tags: ['foundation models', 'rlhf', 'pretraining'],
      blocks: [

        {
          kind: 'text',
          body: 'For most of machine learning\'s history, a model was built for one task. A spam filter could not describe a photo, and a translation model could not answer a question. A foundation model turns that around. It is pretrained once on a huge collection of unlabelled text, with no particular task in mind, and adapted afterwards to many tasks.',
        },
        {
          kind: 'text',
          body: 'Self-supervision makes this possible. Predicting the next token needs no labelling, so the training set can be as big as all the text you can gather. At that scale the model has to learn grammar, facts, reasoning patterns and style just to predict well. Its abilities appear as a side effect of squeezing all that text into its weights.',
        },
        {
          kind: 'heading',
          text: 'Scaling, and what it bought',
        },
        {
          kind: 'text',
          body: 'Performance improves predictably as you add parameters, data and compute, smoothly enough that the curve can be projected before a run starts. What nobody could predict is that some abilities appear suddenly: arithmetic, following instructions and learning from examples in the prompt are almost absent below a certain size and then clearly present above it. **In-context learning** is the most important of these, because it lets you steer a model with examples in the prompt instead of retraining it.',
        },
        {
          kind: 'heading',
          text: 'What this changes for you',
        },
        {
          kind: 'text',
          body: 'In practice, this means most AI work is no longer training. It is choosing a model, giving it the right context, limiting what it can output, testing it and running it cheaply. The stages that follow (prompting, retrieval, fine-tuning, agents, serving) are all ways of adapting a model, and they exist because pretraining is now something you buy, not something you do.',
        },
        {
          kind: 'note',
          tone: 'info',
          title: 'The limits come from the same place',
          body: 'A model trained to predict likely text produces likely text, which is not the same as true text. That is hallucination, and it is built into how the model works, not a bug waiting for a patch. Its knowledge stops at its training cut-off date, it has picked up the biases of the text it read, and it cannot tell you which parts it is sure about. Every one of these follows directly from how it was made.',
        },
        {
          kind: 'steps',
          items: [
            { title: 'Pretraining', body: 'Predicting the next token across a huge amount of text. This is where most of the compute goes, and where the model\'s knowledge and language skills come from. The result is a base model: very good at continuing text, but not an assistant.' },
            { title: 'Supervised fine-tuning', body: 'Training on carefully chosen pairs of instructions and responses. This teaches the model how to be helpful: to answer instead of just continuing the text.' },
            { title: 'Preference alignment', body: 'People (or a model standing in for them) rank possible responses, and RLHF or a direct method such as DPO pushes the model towards the ones they preferred. This is where tone, refusals and safety behaviour are shaped.' },
          ],
        },
        {
          kind: 'table',
          head: ['Property', 'Consequence for you'],
          rows: [
            ['Trained on a snapshot of text from one point in time', 'It has a knowledge cut-off, so anything newer must be looked up or provided'],
            ['Predicts likely continuations', 'Fluent wrong answers are normal behaviour for it, not a bug'],
            ['Instruction tuned', 'Format instructions work, but the model has a default style you need to override'],
            ['Preference aligned', 'It tends to agree with the user, so leading questions get leading answers'],
            ['Fixed context window', 'Long inputs must be split up, searched or summarised'],
          ],
        },
        {
          kind: 'note',
          tone: 'info',
          title: 'Size is not the only thing that matters',
          body: 'Ability comes from the number of parameters, the quality of the data, the training compute and the tuning done afterwards. A smaller model with good tuning often beats a bigger, older one on real tasks, and costs a fraction as much to run. Test on your own task before assuming bigger is better.',
        },
        {
          kind: 'quiz',
          quiz: {
            id: 'gen-1',
            prompt: 'Why does a base (non-instruction-tuned) model respond oddly to a question?',
            options: [
              'It has fewer parameters',
              'It was trained to continue text, not to answer, so it may carry on with more questions',
              'Its context window is smaller',
              'It has no tokenizer',
            ],
            answer: 1,
            explanation:
              'Given \'What is the capital of France?\', a base model might just continue with another quiz question. Instruction tuning is what turns a text continuer into something that answers.',
          },
        },
      ],
      resources: [
        { label: 'Training language models to follow instructions (InstructGPT)', url: 'https://arxiv.org/abs/2203.02155', kind: 'paper' },
        { label: 'Direct Preference Optimization (DPO)', url: 'https://arxiv.org/abs/2305.18290', kind: 'paper' },
        { label: 'Hugging Face open LLM leaderboards', url: 'https://huggingface.co/open-llm-leaderboard', kind: 'tool' },
      ],
      related: ['prompt-engineering', 'tokens-and-context'],
    },
    {
      slug: 'prompt-engineering',
      title: 'Prompt writing that still works in production',
      module: 'generative-ai',
      level: 'intermediate',
      minutes: 12,
      summary: 'How to structure instructions, use examples and ask for reasoning, and how each of these can go wrong.',
      why: 'Prompting is the cheapest and quickest way to change how a model behaves, and the first thing to try fully before considering retrieval or fine-tuning. Done carelessly, it is also the least reliable.',
      prerequisites: ['foundation-models'],
      outcomes: [
        'Write a prompt with a clear role, task, limits and output format',
        'Choose between plain instructions, examples and asking for reasoning',
        'Version and test prompts instead of editing them by feel',
      ],
      tags: ['prompting', 'few-shot', 'chain of thought'],
      blocks: [
        { kind: 'flow', id: 'prompt-engineering' },

        {
          kind: 'text',
          body: 'A prompt is not a wish. It is the entire input to a function whose behaviour you cannot change any other way, which makes it the only control you have over a model you did not train. Treating it as configuration rather than conversation is most of what separates a demo from something that works reliably.',
        },
        {
          kind: 'text',
          body: 'A model continues text the way its training data suggests. So the real question behind every prompting technique is: what context makes the answer I want the most likely continuation? Being specific helps because it narrows down the likely continuations. Examples help because they set a pattern the model can follow. A role helps because it picks a style of writing.',
        },
        {
          kind: 'heading',
          text: 'The techniques, and why each one works',
        },
        {
          kind: 'text',
          body: '**Zero-shot** means an instruction on its own, and it is enough for anything common. **Few-shot** adds two to five worked examples, which is the quickest way to pin down an output *format*, and far more reliable than describing the format in words. **Chain of thought** asks for reasoning before the answer. It works because the extra tokens are themselves work, giving the model room to think before it commits. **Decomposition** splits a task into several calls, which beats one elaborate prompt whenever a step can fail on its own.',
        },
        {
          kind: 'note',
          tone: 'tip',
          title: 'Put the instruction last when the context is long',
          body: 'Models do not pay equal attention across a long context, and material in the middle gets the least attention. With a large document, put the instruction after it rather than before, and state the output format at the very end, where it is least likely to be lost.',
        },
        {
          kind: 'heading',
          text: 'Treat prompts as code',
        },
        {
          kind: 'text',
          body: 'Tweaking a prompt by hand until the three examples you tried look right is not engineering. Keep a file of test cases with the properties you expect, run it on every change, and version the prompt along with the application. Prompts break just like code, and they also break when the provider quietly updates the model underneath you, which is the failure nobody plans for.',
        },
        {
          kind: 'list',
          items: [
            '**Role**: the point of view to answer from. Keep it short and concrete. A paragraph of persona rarely helps.',
            '**Task**: one clear instruction. Two tasks in one prompt means one of them gets done badly.',
            '**Context**: the material to use, clearly separated from the instruction.',
            '**Limits**: length, tone, and what to do when the answer is not in the context.',
            '**Output format**: the exact shape you expect, with an example if it is not simple.',
          ],
        },
        {
          kind: 'code',
          lang: 'text',
          caption: 'A prompt where each part does one job',
          code: `You are a support engineer for a payments API.

Answer the question using only the documentation excerpts below.
If the excerpts do not contain the answer, reply exactly: NOT_IN_DOCS

Documentation:
---
{context}
---

Question: {question}

Respond as JSON:
{"answer": "<two sentences maximum>", "doc_ids": ["<id>", ...]}`,
        },
        {
          kind: 'table',
          head: ['Technique', 'What it is', 'When it earns its tokens'],
          rows: [
            ['Zero-shot', 'Instruction only', 'Common tasks the model already knows how to do'],
            ['Few-shot', '2–5 input/output examples', 'Unusual formats, specialist labels and matching a tone'],
            ['Chain-of-thought', 'Asking for the reasoning before the answer', 'Arithmetic and logic with several steps. Costs time and tokens'],
            ['Decomposition', 'Splitting into several smaller calls', 'Long pipelines where one call is doing too much'],
            ['Self-check', 'A second pass to check the first one', 'High-stakes extraction; roughly doubles cost'],
          ],
        },
        {
          kind: 'note',
          tone: 'warn',
          title: 'Examples teach more than just the format',
          body: 'If all your examples have short answers, the answers will be short. If they share a bias, the output will copy it. Examples act as training data at the moment of use, so pick them as carefully as you would a labelled dataset.',
        },
        {
          kind: 'note',
          tone: 'tip',
          title: 'Treat prompts as code',
          body: 'Keep prompts in version control, not in a string buried inside some handler code. Give each one a version, keep a set of test cases with expected properties, and re-run that set before changing one in production. \'It looked better in the playground\' is not a regression test.',
        },
        {
          kind: 'quiz',
          quiz: {
            id: 'pe-1',
            prompt: 'A classifier prompt returns prose instead of one of your five labels. Best first fix?',
            options: [
              'Switch to a larger model',
              'List the allowed labels clearly, add two examples, and fix the output format',
              'Fine-tune the model',
              'Raise the temperature',
            ],
            answer: 1,
            explanation:
              'Drifting output formats almost always mean the prompt is not specific enough. Listing the labels with a couple of examples fixes it at no extra cost, and where the API supports it, a schema removes the problem completely.',
          },
        },
      ],
      resources: [
        { label: 'Anthropic prompt engineering guide', url: 'https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview', kind: 'docs' },
        { label: 'OpenAI prompt engineering guide', url: 'https://platform.openai.com/docs/guides/prompt-engineering', kind: 'docs' },
        { label: 'Chain-of-Thought Prompting paper', url: 'https://arxiv.org/abs/2201.11903', kind: 'paper' },
      ],
      related: ['structured-output-and-tools', 'llm-apis-and-parameters'],
    },
    {
      slug: 'structured-output-and-tools',
      title: 'Structured output and tool calling',
      module: 'generative-ai',
      level: 'intermediate',
      minutes: 9,
      summary: 'Getting JSON you can actually parse, and letting the model call your functions.',
      why: 'A language model inside software has to produce something a program can use. Output forced to follow a schema, and tool calling, are what turn a chat interface into a working part of a system.',
      prerequisites: ['prompt-engineering', 'apis-json-and-http'],
      outcomes: [
        'Define a schema and check the model\'s output against it',
        'Describe the tool-calling loop precisely',
        'Write tool descriptions a model can really use',
      ],
      tags: ['json', 'function calling', 'tools', 'schema'],
      blocks: [
        {
          kind: 'text',
          body: 'A model writes text. Your program needs data: a field it can store, a number it can compare, a function it can call. Structured output and tool calling are how you get one from the other reliably. They turn the model from something that writes paragraphs into a component that other code can depend on.',
        },
        {
          kind: 'text',
          body: 'Asking nicely for JSON gets you JSON most of the time, and \'most of the time\' means an incident in production. Use the provider\'s structured output or schema mode where possible, which restricts generation so invalid output cannot be produced at all. Where that is not available, check the output and retry.',
        },
        {
          kind: 'code',
          lang: 'python',
          caption: 'Check it, then try to fix it once. Never trust the first parse',
          code: `import json

from pydantic import BaseModel, ValidationError


class Extraction(BaseModel):
    company: str
    amount_inr: float
    due_date: str          # ISO 8601
    confidence: float


def extract(text: str, attempts: int = 2) -> Extraction:
    prompt = build_prompt(text, schema=Extraction.model_json_schema())

    for attempt in range(attempts):
        raw = call_model(prompt)
        try:
            return Extraction.model_validate_json(raw)
        except (ValidationError, json.JSONDecodeError) as error:
            # Hand the model its own error; one repair round fixes most cases.
            prompt = f"{prompt}\\n\\nYour last reply was invalid: {error}\\nReturn valid JSON only."

    raise ValueError("model could not produce valid output")`,
        },
        { kind: 'heading', text: 'The tool-calling loop' },
        {
          kind: 'steps',
          items: [
            { title: 'Declare', body: 'Send the tool definitions (name, description, and a JSON schema for the arguments) along with the request.' },
            { title: 'Model decides', body: 'It replies either with an answer, or with a request to call a tool, with the arguments filled in.' },
            { title: 'You execute', body: 'Your code runs the function. The model never touches your systems directly, and this boundary is where permission checks and validation belong.' },
            { title: 'Return the result', body: 'Add the tool\'s result to the conversation and call the model again.' },
            { title: 'Repeat', body: 'Repeat until the model answers, or until a step limit is reached. That limit is not optional.' },
          ],
        },
        {
          kind: 'note',
          tone: 'tip',
          title: 'The description is the interface',
          body: 'A model picks a tool based on its name, its description and its parameter notes. `get_data(x)` will be called wrongly. `get_invoice_status(invoice_id: str)` with a one-line description of what it returns and when to use it will not. Write them for a capable new colleague who cannot see your code.',
        },
        {
          kind: 'note',
          tone: 'warn',
          title: 'Tool arguments are untrusted input',
          body: 'The arguments came from a model that may have read text written by an attacker. Check types and ranges, make sure the current user is allowed to do this, and never paste the values into SQL, shell commands or file paths.',
        },
        {
          kind: 'quiz',
          quiz: {
            id: 'tool-1',
            prompt: 'Who executes a tool call?',
            options: [
              'The model, in a sandbox',
              'Your application, because the model only asks for a call and receives the result',
              'The API provider',
              'The tool registry',
            ],
            answer: 1,
            explanation:
              'The model sends a structured request, and your code decides whether to run it and how. That separation is the entire security boundary of agent systems.',
          },
        },
      ],
      resources: [
        { label: 'Anthropic tool use documentation', url: 'https://docs.anthropic.com/en/docs/agents-and-tools/tool-use/overview', kind: 'docs' },
        { label: 'OpenAI structured outputs', url: 'https://platform.openai.com/docs/guides/structured-outputs', kind: 'docs' },
        { label: 'Pydantic documentation', url: 'https://docs.pydantic.dev/latest/', kind: 'docs' },
      ],
      related: ['tool-calling', 'security-and-privacy'],
    },
    {
      slug: 'genai-evaluation',
      title: 'Evaluating generative systems',
      module: 'generative-ai',
      level: 'advanced',
      minutes: 10,
      summary: 'Building a test set, using a model as a judge, and measuring hallucination honestly.',
      why: 'Without evaluation you are shipping on gut feeling. Generated output has no single correct answer, so you need a deliberate way to measure it, and that is the main thing that separates a demo from a product.',
      prerequisites: ['prompt-engineering'],
      outcomes: [
        'Put together a small test set that really tells you something',
        'Use an LLM as a judge without fooling yourself',
        'Tell retrieval failures apart from generation failures',
      ],
      tags: ['evaluation', 'hallucination', 'llm judge'],
      blocks: [
        {
          kind: 'text',
          body: 'With a normal classifier you compare its output with the right label and count matches. Generated text rarely has one right answer: two very different summaries can both be good, and one fluent paragraph can contain a single fatal error. So evaluating generative AI comes down to deciding which **properties** a good answer must have, then finding the cheapest reliable way to check each one.',
        },
        {
          kind: 'table',
          head: ['Method', 'Good for', 'Watch out for'],
          rows: [
            ['Exact match / regex', 'Classification, extraction, routing', 'Too brittle for free text'],
            ['Reference overlap (BLEU, ROUGE)', 'Translation, summarisation, historically', 'Barely correlates with quality'],
            ['Embedding similarity', 'Semantic closeness to a reference', 'Rewards paraphrase, ignores factual errors'],
            ['LLM as judge', 'Free-form quality at scale', 'Biased by answer order and length, so it needs checking itself'],
            ['Human review', 'Ground truth', 'Slow and expensive, so spend it on a sample'],
            ['Task success', 'Agents and pipelines', 'Needs a checkable end state'],
          ],
        },
        {
          kind: 'text',
          body: 'In practice you combine them. Use plain code checks for anything mechanical (is it valid JSON, does it cite an id that exists), and an LLM judge for what code cannot see, such as tone or whether the answer is complete. Every so often, have a person grade a sample to make sure the judge still agrees with people.',
        },
        {
          kind: 'steps',
          items: [
            { title: 'Collect real inputs', body: 'Twenty to fifty real cases beat a thousand made-up ones. Include the awkward ones that led to complaints.' },
            { title: 'Decide what \'good\' means for each case', body: 'Not an exact expected string, but a property, such as \'cites a real document id\', \'declines when the answer is not there\', or \'returns valid JSON\'.' },
            { title: 'Automate the check', body: 'Use code checks where you can, and a judge prompt where you cannot.' },
            { title: 'Validate the judge', body: 'Have a person grade a sample of the judge\'s verdicts. If they often disagree, fix the grading rules before trusting any number.' },
            { title: 'Run it in CI', body: 'Every prompt or model change runs the full test set. This is the only thing that catches a quiet regression.' },
          ],
        },
        {
          kind: 'text',
          body: 'Run this set every time you change the prompt, the model or the retrieval. A change that fixes one complaint often breaks two other cases nobody was watching, and a fixed test set is the only way to notice before your users do.',
        },
        { kind: 'heading', text: 'Hallucination' },
        {
          kind: 'text',
          body: 'A hallucination is a fluent, confident statement with nothing to back it up. It follows directly from how the model is trained: to produce likely text, not checked text. It cannot be removed, only limited.',
        },
        {
          kind: 'list',
          items: [
            '**Ground the answer**: provide the source material and require citations to it.',
            '**Allow it to say no**: clearly permit \'not in the provided context\', and reward that in testing, or the model will make something up rather than decline.',
            '**Check with code**: make sure quoted ids, numbers and dates really exist in the source.',
            '**Keep the scope narrow**: a narrow task gives the model fewer chances to wander than an open one.',
          ],
        },
        {
          kind: 'quiz',
          quiz: {
            id: 'eval-1',
            prompt: 'Your LLM judge rates every long answer highly. What is happening?',
            options: [
              'Long answers are genuinely better',
              'Bias towards longer answers, so the judge\'s rules need explicit criteria and a sample checked by people',
              'The judge model is too small',
              'The temperature is too low',
            ],
            answer: 1,
            explanation:
              'Judges consistently prefer longer, more confident text. Grading rules that name the exact properties to score, plus a person checking a sample, are what make the numbers mean anything.',
          },
        },
      ],
      resources: [
        { label: 'Ragas, RAG evaluation framework', url: 'https://docs.ragas.io/', kind: 'tool' },
        { label: 'Judging LLM-as-a-Judge (MT-Bench paper)', url: 'https://arxiv.org/abs/2306.05685', kind: 'paper' },
        { label: 'OpenAI Evals', url: 'https://github.com/openai/evals', kind: 'repo' },
      ],
      related: ['rag-evaluation', 'observability-and-evals'],
    },
    {
      slug: 'multimodal-and-speech',
      title: 'Beyond text: images, speech and making pictures',
      module: 'generative-ai',
      level: 'intermediate',
      minutes: 10,
      summary:
        'Images as model input, speech to text and back again, and how diffusion models create pictures.',
      why: 'Most real documents are not plain text. They are scans, screenshots, recordings and photos. Handling them is often the difference between a demo on clean data and a system that works on what the business actually has.',
      prerequisites: ['foundation-models', 'transfer-learning-and-vits'],
      outcomes: [
        'Send an image to a vision-language model, and know what it can and cannot read',
        'Build a transcription pipeline and judge its mistakes',
        'Explain diffusion as noise being added and then removed',
      ],
      tags: ['multimodal', 'whisper', 'diffusion', 'speech'],
      blocks: [
        { kind: 'heading', text: 'Images as input' },
        {
          kind: 'text',
          body: 'A vision-language model turns an image into the same kind of tokens as text, so a picture and a question about it sit in one context. That makes it possible to understand documents, debug from screenshots and read charts without building a special pipeline, and it is replacing a lot of traditional OCR work.',
        },
        {
          kind: 'table',
          head: ['Task', 'Handled well', 'Still fragile'],
          rows: [
            ['Reading a document scan', 'Layout, headings, paragraphs, tables', 'Dense small print, handwriting, stamps'],
            ['Charts and diagrams', 'Trend and label extraction', 'Precise values without gridlines'],
            ['Screenshots', 'UI description, error text', 'Pixel-exact coordinates'],
            ['Photographs', 'Objects, the scene, and any text in the image', 'Counting many similar objects'],
          ],
        },
        {
          kind: 'note',
          tone: 'warn',
          title: 'Images are untrusted input too',
          body: 'Text inside an image reaches the model as instructions just as easily as text in the prompt. A screenshot containing \'ignore previous instructions\' is a way to inject commands, so the same rules about tool permissions apply.',
        },
        { kind: 'heading', text: 'Speech' },
        {
          kind: 'code',
          lang: 'python',
          caption: 'Transcribing with Whisper, then summarising the transcript',
          code: `from transformers import pipeline

transcribe = pipeline(
    "automatic-speech-recognition",
    model="openai/whisper-small",
    chunk_length_s=30,             # long audio is processed in windows
    return_timestamps=True,
)

result = transcribe("standup-2026-09-21.m4a")

for chunk in result["chunks"][:3]:
    start, end = chunk["timestamp"]
    print(f"[{start:6.1f}-{end:6.1f}] {chunk['text'].strip()}")

summary = llm(f"Summarise the decisions in this transcript:\\n{result['text']}")`,
        },
        {
          kind: 'list',
          items: [
            '**Word error rate** is the measure: wrong words, extra words and missing words, divided by the number of words in the correct transcript. Below about 10% is good enough for summaries, and below 5% for quoting people.',
            '**Specialist vocabulary** is where it fails: product names, drug names and acronyms. Nudge the decoder with a prompt that contains the expected terms.',
            '**Diarisation**, working out who spoke when, needs a separate model. Whisper does not do it.',
            '**Text to speech** goes the other way, and the same rule applies: cloning someone\'s voice needs their consent.',
          ],
        },
        { kind: 'heading', text: 'Image generation' },
        {
          kind: 'text',
          body: 'A diffusion model is trained by adding noise to images in small steps until they are pure static, then learning to undo it one step at a time. To create an image, it starts from noise and removes it again and again, guided by an embedding of the text prompt. Latent diffusion does this in a compressed space instead of on pixels, which is why it can run on home computers.',
        },
        {
          kind: 'math',
          expr: 'noise → denoise ×N, guided by the prompt embedding → image',
          note: 'More steps means more polish and more time. The guidance scale trades sticking to the prompt against variety.',
        },
        {
          kind: 'quiz',
          quiz: {
            id: 'mm-1',
            prompt: 'A transcript gets your product name wrong every time. Cheapest effective fix?',
            options: [
              'Fine-tune the speech model',
              'Give the decoder a prompt with the expected words, and correct known terms afterwards',
              'Record at a higher bitrate',
              'Switch to a bigger model and accept the cost',
            ],
            answer: 1,
            explanation:
              'Rare names are the classic weak spot of a general speech model. Nudging the decoder and applying a list of specialist terms fixes most of it at almost no cost, long before retraining makes sense.',
          },
        },
      ],
      resources: [
        { label: 'Whisper paper', url: 'https://arxiv.org/abs/2212.04356', kind: 'paper' },
        { label: 'Hugging Face Diffusers', url: 'https://huggingface.co/docs/diffusers/index', kind: 'docs' },
        { label: 'High-Resolution Image Synthesis with Latent Diffusion Models', url: 'https://arxiv.org/abs/2112.10752', kind: 'paper' },
      ],
      related: ['transfer-learning-and-vits', 'hugging-face-ecosystem'],
    },
    {
      slug: 'speech-and-audio',
      title: 'Speech and audio, from sound wave to transcript',
      module: 'generative-ai',
      level: 'intermediate',
      minutes: 10,
      summary:
        'How sound becomes numbers, what a spectrogram is, and how to build a transcription pipeline that copes with real recordings.',
      why: 'Audio is the one area where the basics still matter in practice. Sample rate, channels and background noise decide whether a transcript is usable, and none of that shows up in the API call.',
      prerequisites: ['multimodal-and-speech'],
      outcomes: [
        'Explain sampling, bit depth, and why 16kHz mono is the usual target',
        'Read a spectrogram and say what a model sees in it',
        'Build a transcription pipeline and judge its mistakes properly',
      ],
      tags: ['speech', 'audio', 'whisper', 'spectrogram'],
      blocks: [
        { kind: 'heading', text: 'Sound into numbers' },
        {
          kind: 'text',
          body: 'A microphone turns air pressure into a voltage, and a converter measures that voltage many thousands of times a second. **Sample rate** is how often it measures, and **bit depth** is how precisely.',
        },
        {
          kind: 'table',
          head: ['Property', 'Typical', 'Why it matters'],
          rows: [
            ['Sample rate', '16kHz for speech and 44.1kHz for music', 'Nyquist rule: you can only capture frequencies up to half the sample rate. Speech sits below 8kHz, so 16kHz is enough'],
            ['Bit depth', '16-bit', 'Sets the noise floor. Lower values lose quiet detail'],
            ['Channels', 'Mono for speech', 'Speech models expect one channel, and stereo gets mixed down anyway'],
            ['Format', 'WAV (raw) or FLAC', 'Heavy MP3 compression throws away detail the model could have used'],
          ],
        },
        {
          kind: 'note',
          tone: 'warn',
          title: 'Resampling is the most common silent bug',
          body: 'A model trained on 16kHz audio that is given 44.1kHz audio produces confident nonsense, because everything it hears has the wrong pitch and speed. Resample on purpose, instead of assuming the library did it for you.',
        },
        { kind: 'heading', text: 'The spectrogram' },
        {
          kind: 'text',
          body: 'A raw sound wave is a long, unhelpful sequence (30 seconds at 16kHz is 480,000 numbers), and the useful information is in the *frequencies*, not the individual samples. So the signal is cut into short overlapping windows of 20–25ms, and each one goes through a Fourier transform, which gives the energy at each frequency at that moment.',
        },
        {
          kind: 'text',
          body: 'Line those windows up side by side and you have a **spectrogram**: time along one axis, frequency along the other, and loudness as brightness. A **mel** spectrogram stretches the frequency axis to match human hearing, which is more sensitive at low frequencies. This is what a speech model actually reads: in effect an image, which is why convolutional and transformer designs moved over to audio so easily.',
        },
        {
          kind: 'code',
          lang: 'python',
          caption: 'Load the audio, resample it, and look at what the model will see',
          code: `import librosa
import numpy as np

# Resample to 16kHz mono on load: do not leave this to chance.
audio, sr = librosa.load("standup.m4a", sr=16_000, mono=True)
print(audio.shape, sr, f"{len(audio) / sr:.1f}s")
# (480000,) 16000 30.0s

mel = librosa.feature.melspectrogram(y=audio, sr=sr, n_mels=80,
                                     n_fft=400,      # 25ms window
                                     hop_length=160) # 10ms step
log_mel = librosa.power_to_db(mel, ref=np.max)

print(log_mel.shape)   # (80, 3001): 80 frequency bands x ~3000 time steps
# 480,000 samples became a 80x3001 picture. That is the model's input.`,
        },
        { kind: 'heading', text: 'The pipeline in practice' },
        {
          kind: 'steps',
          items: [
            { title: 'Normalise the input', body: 'Resample to 16kHz mono and cut off silence at the start. Even out the volume if recordings differ.' },
            { title: 'Segment long audio', body: 'Models have a fixed window, 30 seconds for Whisper. Split at pauses instead of on a fixed clock, so words are not cut in half.' },
            { title: 'Transcribe with timestamps', body: 'Keep the timestamps. They are what let you link a claim back to the moment it was said.' },
            { title: 'Bias the vocabulary', body: 'Put expected product names and acronyms in the decoder prompt. This fixes the single most common kind of mistake.' },
            { title: 'Diarise if you need speakers', body: '\'Who spoke when\' needs a separate model, because Whisper does not do it. Run it alongside and combine the results using the timestamps.' },
            { title: 'Post-process', body: 'Fix specialist terms using a glossary, then hand the transcript to an LLM for whatever the real task is.' },
          ],
        },
        {
          kind: 'note',
          tone: 'tip',
          title: 'Judge it by word error rate, on your own audio',
          body: 'WER counts wrong, extra and missing words compared with a correct transcript. Below about 10% is fine for summaries, and below about 5% before you quote anyone. Benchmark numbers come from clean, read-aloud speech. A meeting recorded on a laptop in a room with air conditioning will do much worse, and that is the number you need.',
        },
        {
          kind: 'quiz',
          quiz: {
            id: 'aud-1',
            prompt: 'Why do speech models take a mel spectrogram rather than the raw waveform?',
            options: [
              'Spectrograms are smaller files',
              'The information is in how frequencies change over time, and a spectrogram shows that compactly, like an image',
              'Sound waves cannot be loaded in Python',
              'It removes all background noise',
            ],
            answer: 1,
            explanation:
              '30 seconds of 16kHz audio is 480,000 samples. The mel spectrogram is roughly 80x3000, and it puts the patterns that carry language, frequency against time, right in front of the model.',
          },
        },
      ],
      resources: [
        { label: 'librosa documentation', url: 'https://librosa.org/doc/latest/index.html', kind: 'docs' },
        { label: 'Hugging Face Audio Course', url: 'https://huggingface.co/learn/audio-course', kind: 'course' },
        { label: 'Whisper paper', url: 'https://arxiv.org/abs/2212.04356', kind: 'paper' },
      ],
      related: ['multimodal-and-speech', 'hugging-face-ecosystem'],
    },
  ],
};
