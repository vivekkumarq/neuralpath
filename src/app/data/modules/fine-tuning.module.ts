import { Module } from '../../core/models/content.models';

export const fineTuningModule: Module = {
  slug: 'fine-tuning',
  title: 'Fine-Tuning and Adaptation',
  short: 'Fine-Tuning',
  stage: 13,
  level: 'advanced',
  tagline: 'When to change a model\'s weights, how LoRA works, and what fine-tuning cannot fix.',
  description:
    'Fine-tuning is the most over-reached-for tool in the LLM toolbox. It is excellent at teaching ' +
    'a model a format, a style or a narrow skill, and poor at teaching it facts. This stage covers ' +
    'the decision first, then the mechanics.',
  topics: [
    {
      slug: 'when-to-fine-tune',
      title: 'Prompting vs RAG vs fine-tuning',
      module: 'fine-tuning',
      level: 'advanced',
      minutes: 10,
      summary: 'How to decide, and why the order you try things in matters.',
      why: 'Getting this wrong costs weeks. Most problems described as \'we need to fine-tune\' are really retrieval or prompt problems, and both cheaper options can be tested in an afternoon.',
      prerequisites: ['prompt-engineering', 'rag-pipeline'],
      outcomes: [
        'Match a problem to the right way of adapting a model',
        'Say what fine-tuning is really good at',
        'Explain why fine-tuning is a poor way to add new knowledge',
      ],
      tags: ['fine-tuning', 'rag', 'decision'],
      blocks: [

        {
          kind: 'text',
          body: 'Fine-tuning is the technique people reach for too often in applied AI. It is expensive, goes out of date straight away, and is usually tried on problems it cannot fix. Knowing when *not* to do it is worth more than knowing how.',
        },
        {
          kind: 'text',
          body: 'The single most useful rule: **fine-tuning teaches behaviour, not facts.** If the model does not know something, fine-tuning is the wrong tool. You want retrieval, which puts the fact into the context where the model can read it. If the model knows plenty but does not answer in the shape you need, that is behaviour, and that is what fine-tuning is for.',
        },
        {
          kind: 'heading',
          text: 'Try these first, in order',
        },
        {
          kind: 'list',
          ordered: true,
          items: [
            '**A better prompt.** A clear instruction with an exact output format solves more cases than most people expect.',
            '**A few examples in the prompt.** Five examples often get you as far as fine-tuning on a few hundred would, and you can change them in seconds.',
            '**Retrieval.** If what is missing is knowledge, this is the answer, and it updates the moment the source does.',
            '**A bigger model.** Once you count your engineering time, this is often cheaper overall than fine-tuning a small one.',
            '**Then fine-tune**: once all of the above are used up and you have the data.',
          ],
        },
        {
          kind: 'heading',
          text: 'What it is really good at',
        },
        {
          kind: 'text',
          body: 'A consistent format or style that is tedious to describe but easy to show. Specialist vocabulary the base model handles clumsily. Speed and cost, by moving a task onto a small model that only has to do one thing. And getting rid of a long system prompt you would otherwise pay for on every request.',
        },
        {
          kind: 'note',
          tone: 'warn',
          title: 'The cost nobody budgets for',
          body: 'A fine-tuned model stays fixed while the base models keep getting better. In six months a general model may beat your specialised one outright, and you are now maintaining a dataset, a training pipeline and a set of evaluations to stop that happening. Budget for the upkeep, not just the training run.',
        },
        { kind: 'visual', id: 'adaptation-compare', caption: 'Compare the three approaches on cost, speed, freshness and effort.' },
        {
          kind: 'table',
          head: ['', 'Prompting', 'RAG', 'Fine-tuning'],
          rows: [
            ['Adds knowledge', 'A little, per call', 'Yes, and it stays current', 'Poorly and expensively'],
            ['Changes style / format', 'Yes', 'No', 'Yes, most reliably'],
            ['Setup time', 'Minutes', 'Days', 'Weeks'],
            ['Per-call cost', 'Low', 'Moderate (more input tokens)', 'Low (shorter prompts)'],
            ['Updating it', 'Edit text', 'Re-index documents', 'Retrain'],
            ['Citations', 'No', 'Yes', 'No'],
            ['Needs labelled data', 'A few examples', 'No', 'Hundreds to thousands'],
          ],
        },
        {
          kind: 'steps',
          items: [
            { title: 'Start with prompting', body: 'A clear instruction, a few examples and a defined output format. This solves a surprising number of problems for the cost of an afternoon.' },
            { title: 'Add retrieval if what is missing is knowledge', body: 'Private information, information that changes, or information too big for a prompt belongs in a search index, not in the weights.' },
            { title: 'Fine-tune if what is missing is behaviour', body: 'A consistent output format, a tone suited to your field, a narrow classification job, or shorter prompts when you send a huge number of requests.' },
            { title: 'Combine', body: 'A fine-tuned model that follows your format while looking up current facts at question time is the strongest setup, and also the most work.' },
          ],
        },
        {
          kind: 'note',
          tone: 'warn',
          title: 'Fine-tuning does not reliably teach facts',
          body: 'Training on documents teaches the model the *style* of those documents much more strongly than what they say, and every fact that changes needs another training run. If someone asks whether you can \'fine-tune the model on our documentation so it knows our product\', the answer is RAG.',
        },
        {
          kind: 'quiz',
          quiz: {
            id: 'ft-1',
            prompt: 'You need answers in a strict internal report format, every time, at high volume. Best tool?',
            options: [
              'RAG',
              'Fine-tuning, because consistent format is exactly what it does best, and it makes every prompt shorter',
              'A larger model',
              'Higher temperature',
            ],
            answer: 1,
            explanation:
              'Format and style are behaviour, which is what changing the weights captures well. It also removes long format instructions from every request, which pays for itself when you send a lot of them.',
          },
        },
      ],
      resources: [
        { label: 'Hugging Face PEFT documentation', url: 'https://huggingface.co/docs/peft/index', kind: 'docs' },
        { label: 'OpenAI fine-tuning guide', url: 'https://platform.openai.com/docs/guides/fine-tuning', kind: 'docs' },
      ],
      related: ['peft-lora-and-qlora', 'rag-pipeline'],
    },
    {
      slug: 'supervised-fine-tuning',
      title: 'Supervised fine-tuning and instruction tuning',
      module: 'fine-tuning',
      level: 'advanced',
      minutes: 11,
      summary: 'How the dataset should look, why quality beats quantity, and the training settings that matter.',
      why: 'Supervised fine-tuning (SFT) is the everyday way to adapt a model. How it turns out depends almost entirely on the quality of the dataset, which is where the real work is.',
      prerequisites: ['when-to-fine-tune', 'optimisers-and-schedules'],
      outcomes: [
        'Build a correctly formatted SFT dataset',
        'Judge whether you have enough data',
        'Set the learning rate and number of epochs without wrecking the model',
      ],
      tags: ['sft', 'instruction tuning', 'datasets'],
      blocks: [

        {
          kind: 'text',
          body: 'Supervised fine-tuning carries on training a pretrained model using your own examples of inputs and the outputs you want. Mechanically it is ordinary training, with the same loss and the same gradients, but with a much smaller learning rate, because the aim is to adjust behaviour, not rebuild knowledge.',
        },
        {
          kind: 'text',
          body: 'Nearly all the work is the dataset. A few hundred really good examples beat tens of thousands of average ones, because the model copies what it sees and cannot tell what you meant from what was an accident. If a tenth of your examples hedge, the tuned model will hedge. If they are formatted inconsistently, it will format inconsistently. The dataset is the specification.',
        },
        {
          kind: 'heading',
          text: 'What the data needs to look like',
        },
        {
          kind: 'list',
          items: [
            '**Consistent.** One format, one voice, one way of saying no. The model learns inconsistency as randomness.',
            '**Representative.** Include the awkward inputs, not just the clean ones you wish users would send.',
            '**Correct.** Every example is an instruction. A wrong answer in the training set is a wrong answer you are teaching on purpose.',
            '**Held out.** Before you start, keep back an evaluation set from the same kind of data, or you cannot tell whether tuning helped.',
          ],
        },
        {
          kind: 'heading',
          text: 'Reading the run',
        },
        {
          kind: 'text',
          body: 'If training loss falls while validation loss rises, the model is overfitting, and with small datasets that happens within one or two epochs, much sooner than people expect. One to three epochs is typical, and more usually just memorises. The subtler danger is **catastrophic forgetting**: train hard on a narrow task and the model\'s general ability gets worse, so it improves at your format and gets worse at everything else. Testing only on your own task hides this completely, which is why a general benchmark belongs in your checks as well.',
        },
        {
          kind: 'note',
          tone: 'tip',
          title: 'Tune a small model, not a big one',
          body: 'The setup that usually wins is a small model fine-tuned for one job, not a big one tuned to be a little better at everything. It is cheaper to train and to run, it is faster, and the narrower the task, the smaller the model can be.',
        },
        {
          kind: 'code',
          lang: 'json',
          caption: 'The standard chat format, with one JSON object per line',
          code: `{"messages": [
  {"role": "system", "content": "You classify support tickets."},
  {"role": "user", "content": "The checkout page returns a 502 on mobile."},
  {"role": "assistant", "content": "{\\"category\\": \\"bug\\", \\"severity\\": \\"high\\", \\"area\\": \\"checkout\\"}"}
]}
{"messages": [
  {"role": "system", "content": "You classify support tickets."},
  {"role": "user", "content": "Can I change my billing address?"},
  {"role": "assistant", "content": "{\\"category\\": \\"question\\", \\"severity\\": \\"low\\", \\"area\\": \\"billing\\"}"}
]}`,
        },
        {
          kind: 'list',
          items: [
            '**Quality decides the result.** A thousand carefully checked examples beat fifty thousand scraped ones. Every mistake in the data is a behaviour you are teaching.',
            '**Consistency matters more than volume.** If two examples handle the same case in different ways, the model learns to be inconsistent.',
            '**Cover the edge cases.** Include refusals, unclear inputs and empty inputs, or the model will make up its own way of handling them.',
            '**Keep back a real test set** before training, and never train on it.',
            '**The loss only counts the response.** The model is trained to write the assistant\'s reply, not to repeat your prompts.',
          ],
        },
        {
          kind: 'table',
          head: ['Setting', 'Typical', 'If wrong'],
          rows: [
            ['Learning rate', '1e-5 to 5e-5 (full), 1e-4 to 3e-4 (LoRA)', 'Too high destroys general ability'],
            ['Epochs', '1–3', 'More usually overfits and makes everything else worse'],
            ['Batch size', 'As large as memory allows, using gradient accumulation', 'Tiny batches give noisy updates'],
            ['Max sequence length', 'The longest example you actually need to fit', 'Too long wastes memory, and too short cuts off the answers'],
            ['Warmup', '3–10% of steps', 'Early instability'],
          ],
        },
        {
          kind: 'note',
          tone: 'warn',
          title: 'Catastrophic forgetting',
          body: 'Training hard on a narrow task makes everything else the model could do worse. Ways to reduce this: fewer epochs, a lower learning rate, parameter-efficient methods, mixing in some general instruction data, and testing on general benchmarks as well as your own task.',
        },
        {
          kind: 'quiz',
          quiz: {
            id: 'sft-1',
            prompt: 'After fine-tuning, your model is excellent at your task and now poor at everything else. Cause?',
            options: [
              'Too little training data',
              'Catastrophic forgetting caused by over-training on a narrow kind of data',
              'The learning rate was too low',
              'Wrong tokenizer',
            ],
            answer: 1,
            explanation:
              'Narrow, aggressive training overwrites general ability. LoRA, fewer epochs and a mixed dataset all reduce it, and only a general test run alongside your task test will catch it.',
          },
        },
      ],
      resources: [
        { label: 'Hugging Face TRL (SFTTrainer)', url: 'https://huggingface.co/docs/trl/index', kind: 'docs' },
        { label: 'LIMA: Less Is More for Alignment', url: 'https://arxiv.org/abs/2305.11206', kind: 'paper' },
      ],
      related: ['peft-lora-and-qlora', 'genai-evaluation'],
    },
    {
      slug: 'peft-lora-and-qlora',
      title: 'LoRA, QLoRA and parameter-efficient tuning',
      module: 'fine-tuning',
      level: 'expert',
      minutes: 10,
      summary: 'Training a small low-rank update instead of the whole model, and shrinking the model\'s numbers to fit on one GPU.',
      why: 'Parameter-efficient fine-tuning (PEFT) is what makes fine-tuning affordable: a 7B model on one consumer GPU, adapters measured in megabytes, and one base model serving many tasks.',
      prerequisites: ['supervised-fine-tuning'],
      outcomes: [
        'Explain the low-rank split that LoRA trains',
        'Choose the rank, the alpha and which layers to target',
        'Say what QLoRA adds, and what it costs you',
      ],
      tags: ['lora', 'qlora', 'peft', 'quantisation'],
      blocks: [
        { kind: 'flow', id: 'peft-lora-and-qlora' },
        {
          kind: 'text',
          body: 'Full fine-tuning updates every weight. That needs memory for the parameters, their gradients and the optimiser\'s state, about a dozen bytes per parameter. LoRA freezes the base model and learns a small update that is added on top, split into two thin matrices.',
        },
        {
          kind: 'text',
          body: 'Why does such a small update work? Adapting a model to a new task, such as a house style or a set of output formats, turns out to need only a few "directions" of change, not a full rewrite of every weight. The rank `r` is how many directions you allow. A low rank is enough for style and format. Teaching genuinely new knowledge needs more, and is often better done with retrieval than with fine-tuning at all.',
        },
        {
          kind: 'text',
          body: 'Some rough numbers show why this matters. Fully fine-tuning a 7-billion-parameter model at about 12 bytes per parameter needs over 80 GB of GPU memory, which means several data-centre GPUs. With LoRA at rank 16, a 4096 × 4096 attention matrix gets an update made of two thin matrices holding about 131,000 numbers instead of 16.7 million, so you train well under 1% of the weights. QLoRA goes one step further and stores the frozen base model in 4-bit, roughly 4 GB for 7 billion parameters, so the whole job fits on a single 24 GB card. The adapter you save at the end is often only tens of megabytes, and you can keep several for one base model and swap them per customer or per task.',
        },
        {
          kind: 'math',
          expr: 'W_effective = W_frozen + (B · A) · (α / r)',
          note: 'For a 4096x4096 layer at rank 8, A and B hold 65,536 trainable numbers instead of 16.7 million, about 0.4%.',
        },
        {
          kind: 'visual',
          id: 'lora',
          caption: 'Move the rank and see how the trainable share compares with the frozen matrix.',
        },
        {
          kind: 'table',
          head: ['Knob', 'Meaning', 'Guidance'],
          rows: [
            ['r (rank)', 'Capacity of the update', '8–16 for style and format, 32–64 for harder skills'],
            ['alpha', 'Scaling of the update', 'Commonly 2x r'],
            ['target_modules', 'Which layers get adapters', 'Start with the attention layers. Adding the feed-forward layers helps on harder tasks'],
            ['dropout', 'Regularisation on the adapter', '0.05–0.1'],
          ],
        },
        {
          kind: 'code',
          lang: 'python',
          caption: 'QLoRA: a base model stored in 4-bit with LoRA adapters on top',
          code: `from peft import LoraConfig, get_peft_model
from transformers import AutoModelForCausalLM, BitsAndBytesConfig

quant = BitsAndBytesConfig(
    load_in_4bit=True,
    bnb_4bit_quant_type="nf4",
    bnb_4bit_compute_dtype="bfloat16",   # compute in bf16, store in 4-bit
)

base = AutoModelForCausalLM.from_pretrained(MODEL_ID, quantization_config=quant)

model = get_peft_model(base, LoraConfig(
    r=16,
    lora_alpha=32,
    lora_dropout=0.05,
    target_modules=["q_proj", "k_proj", "v_proj", "o_proj"],
    task_type="CAUSAL_LM",
))

model.print_trainable_parameters()
# trainable params: 8,388,608 || all params: 6,746,804,224 || trainable%: 0.1243`,
        },
        {
          kind: 'list',
          items: [
            '**Adapters are small and swappable**: tens of megabytes each, so one running base model can serve many task adapters.',
            '**Merging**: a LoRA can be folded into the base weights for serving, which removes any extra cost from the adapter.',
            '**QLoRA**: store the frozen base in 4-bit and train the adapters at higher precision. Much bigger models fit on one GPU, at some cost in speed and a little quality.',
            '**Quantisation for serving** is a separate choice. 8-bit is usually almost lossless, while 4-bit is a real trade-off you should test on your own task.',
          ],
        },
        {
          kind: 'quiz',
          quiz: {
            id: 'lora-1',
            prompt: 'Why can LoRA train a 7B model on a 16 GB GPU when full fine-tuning cannot?',
            options: [
              'It uses a smaller model',
              'The base weights are frozen, so gradients and optimiser state are only needed for the tiny adapters',
              'It trains for fewer epochs',
              'It skips backpropagation',
            ],
            answer: 1,
            explanation:
              'Optimiser state and gradients take up most of the memory in training. Freezing the base removes them for over 99% of the parameters, and the frozen weights themselves can be stored at lower precision too.',
          },
        },
      ],
      resources: [
        { label: 'LoRA paper', url: 'https://arxiv.org/abs/2106.09685', kind: 'paper' },
        { label: 'QLoRA paper', url: 'https://arxiv.org/abs/2305.14314', kind: 'paper' },
        { label: 'PEFT LoRA guide', url: 'https://huggingface.co/docs/peft/developer_guides/lora', kind: 'docs' },
      ],
      related: ['supervised-fine-tuning', 'serving-and-inference'],
    },
  ],
};
