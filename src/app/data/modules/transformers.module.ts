import { Module } from '../../core/models/content.models';

export const transformersModule: Module = {
  slug: 'transformers',
  title: 'Transformers',
  short: 'Transformers',
  stage: 9,
  level: 'advanced',
  tagline: 'Self-attention, multi-head attention, position encoding, and how the full design fits together.',
  description:
    'Every current language model, most new vision models and all the multimodal ones are ' +
    'transformers. This is the most load-bearing architecture in the field, and it is built from ' +
    'three ideas: attention, position, and a residual stack. Take this stage slowly.',
  topics: [
    {
      slug: 'self-attention',
      title: 'Self-attention: query, key, value',
      module: 'transformers',
      level: 'advanced',
      minutes: 12,
      summary: 'How each token decides which other tokens to look at, and how much weight to give each one.',
      why: 'Attention is what lets a model give a word a different meaning depending on the words around it. Once you understand Q, K and V, the rest of the design is just the wiring around them.',
      prerequisites: ['sequence-models', 'vectors-and-matrices'],
      outcomes: [
        'Explain query, key and value using an everyday comparison',
        'Walk through scaled dot-product attention one step at a time',
        'Say why the scores are divided by the square root of the vector size',
      ],
      tags: ['attention', 'self-attention', 'qkv'],
      blocks: [
        { kind: 'flow', id: 'self-attention' },
        {
          kind: 'text',
          body: 'Each token makes three vectors by multiplying its embedding by three learned matrices. The **query** is what this token is looking for. The **key** is what each token has to offer. The **value** is what a token passes on if it gets picked. Comparing a query with every key gives each token a relevance score. Softmax turns those scores into weights, and the output is the values added up using those weights.',
        },
        {
          kind: 'note',
          tone: 'info',
          title: 'The retrieval analogy',
          body: 'The query is your search box, the keys are document titles, and the values are the documents\' contents. Attention is a soft search: instead of picking one result, it blends all of them, giving more weight to the titles that match best.',
        },
        {
          kind: 'math',
          expr: 'Attention(Q, K, V) = softmax(Q·Kᵀ / √d_k) · V',
        },
        {
          kind: 'steps',
          items: [
            { title: 'Project', body: 'X (n x d) is multiplied by W_Q, W_K and W_V to give Q, K and V, each of size (n x d_k).' },
            { title: 'Score', body: 'Q·Kᵀ gives an n x n table saying how much each token should pay attention to every other token.' },
            { title: 'Scale', body: 'Divide by √d_k. Without this, dot products of long vectors get very large, softmax pushes almost all the weight onto one token, and the gradients disappear.' },
            { title: 'Mask (decoder only)', body: 'Set the scores for later positions to −∞, so a token cannot peek at the tokens after it.' },
            { title: 'Normalise', body: 'Apply softmax to each row, so its weights add up to 1.' },
            { title: 'Mix', body: 'Multiply by V. Each token now has a new representation that takes the whole sequence into account.' },
          ],
        },
        { kind: 'visual', id: 'attention', caption: 'Pick a token to see which other tokens it pays attention to, and how strongly.' },
        {
          kind: 'code',
          lang: 'python',
          caption: 'Scaled dot-product attention in fifteen lines',
          code: `import numpy as np


def softmax(z: np.ndarray) -> np.ndarray:
    z = z - z.max(axis=-1, keepdims=True)
    e = np.exp(z)
    return e / e.sum(axis=-1, keepdims=True)


def attention(Q, K, V, causal=False):
    d_k = Q.shape[-1]
    scores = Q @ K.T / np.sqrt(d_k)             # (n, n)

    if causal:
        mask = np.triu(np.ones_like(scores), k=1).astype(bool)
        scores = np.where(mask, -np.inf, scores)

    weights = softmax(scores)
    return weights @ V, weights


rng = np.random.default_rng(0)
X = rng.normal(size=(4, 8))                      # 4 tokens, 8 dims
out, w = attention(X, X, X, causal=True)

print(w.round(2))
# row 0 attends only to itself; row 3 can attend to all four.`,
        },
        {
          kind: 'text',
          body: 'The n x n score table is why attention gets expensive so fast: doubling the sequence length makes the attention work and memory four times bigger. Every long-context technique (sliding windows, sparse patterns, FlashAttention, linear attention) is an attempt to shrink this one cost.',
        },
        {
          kind: 'quiz',
          quiz: {
            id: 'attn-1',
            prompt: 'Why divide the attention scores by √d_k?',
            options: [
              'To scale the output so it has a length of exactly one',
              'Dot products grow with vector size. Without scaling, softmax gets stuck and the gradients vanish',
              'To save memory',
              'To make attention causal',
            ],
            answer: 1,
            explanation:
              'With d_k = 64, random dot products have a standard deviation of about 8. Softmax over numbers that large puts nearly all the weight on one item, so almost no gradient gets through. Scaling keeps the weights spread out enough to learn from.',
          },
        },
        {
          kind: 'quiz',
          quiz: {
            id: 'attn-2',
            prompt: 'What does masked (causal) attention prevent?',
            options: [
              'Attending to padding tokens',
              'A token looking at the positions after it, which would give away the answer during next-token training',
              'Overfitting',
              'Attention to itself',
            ],
            answer: 1,
            explanation:
              'Decoder-only models learn by predicting the next token. Without the mask, position t could just read position t+1, and the task would be trivial and teach nothing.',
          },
        },
      ],
      resources: [
        { label: 'Attention Is All You Need', url: 'https://arxiv.org/abs/1706.03762', kind: 'paper' },
        { label: 'The Illustrated Transformer', url: 'https://jalammar.github.io/illustrated-transformer/', kind: 'docs' },
      ],
      related: ['multi-head-and-position', 'transformer-architecture'],
    },
    {
      slug: 'multi-head-and-position',
      title: 'Multi-head attention and positional encoding',
      module: 'transformers',
      level: 'advanced',
      minutes: 9,
      summary: 'Why one attention pattern is not enough, and how a model that ignores order still learns word order.',
      why: 'These two additions turn bare attention into a usable layer. Both are standard interview questions, and both explain how real models behave.',
      prerequisites: ['self-attention'],
      outcomes: [
        'Explain what the separate heads end up specialising in',
        'Work out the size of each head for a given model size',
        'Compare sinusoidal, learned and rotary position encodings',
      ],
      tags: ['multi-head', 'positional encoding', 'rope'],
      blocks: [
        {
          kind: 'text',
          body: 'A single attention pattern has to cover every kind of relationship in a sentence at once: grammar, which word a pronoun refers to, which words are next to each other, and the topic. Multi-head attention runs several smaller attention operations side by side and joins their results. The heads really do specialise. Some follow the previous token, some link pronouns to the words they refer to, and some follow the grammar of the sentence.',
        },
        {
          kind: 'math',
          expr: 'd_head = d_model / n_heads',
          note: 'A model of width 768 with 12 heads gives 64 dimensions per head, so the total work is about the same as one head of width 768.',
        },
        { kind: 'heading', text: 'Position' },
        {
          kind: 'text',
          body: 'Attention is a weighted sum over a set. Shuffle the tokens and the outputs just shuffle along with them. Nothing in attention itself knows about order, so position has to be added in on purpose.',
        },
        {
          kind: 'table',
          head: ['Scheme', 'How', 'Trade-off'],
          rows: [
            ['Sinusoidal', 'Fixed sine and cosine waves of different frequencies added to the embeddings', 'No parameters; extrapolates weakly'],
            ['Learned absolute', 'A trainable vector per position', 'Simple; cannot exceed trained length'],
            ['Relative', 'A penalty added to attention scores based on how far apart two tokens are', 'Generalises better across lengths'],
            ['RoPE (rotary)', 'Rotates Q and K by an angle that depends on position', 'Current standard; extends with interpolation'],
            ['ALiBi', 'Linear distance penalty on scores', 'Cheap, strong length extrapolation'],
          ],
        },
        {
          kind: 'note',
          tone: 'tip',
          title: 'Why a longer context is not just a settings change',
          body: 'A model\'s position encoding was trained on a particular range of lengths. Much longer inputs take it somewhere it has never been. That is why long-context versions need RoPE scaling or extra training, not just a bigger number in a config file.',
        },
        {
          kind: 'quiz',
          quiz: {
            id: 'mh-1',
            prompt: 'A model has d_model 1024 and 16 heads. Dimension per head?',
            options: ['1024', '64', '16', '256'],
            answer: 1,
            explanation: '1024 / 16 = 64. The heads share out the model\'s width instead of each one getting the full width.',
          },
        },
      ],
      resources: [
        { label: 'RoFormer: Rotary Position Embedding', url: 'https://arxiv.org/abs/2104.09864', kind: 'paper' },
        { label: 'A Visual Guide to Attention (Hugging Face blog)', url: 'https://huggingface.co/blog', kind: 'docs' },
      ],
      related: ['transformer-architecture', 'tokens-and-context'],
    },
    {
      slug: 'transformer-architecture',
      title: 'The full transformer block',
      module: 'transformers',
      level: 'advanced',
      minutes: 12,
      summary: 'Attention plus a feed-forward layer, residual connections, normalisation, and the encoder and decoder families.',
      why: 'Model names stop being a jumble once you can sort them into encoder-only, decoder-only or encoder-decoder, because the family decides what a model is good at.',
      prerequisites: ['multi-head-and-position'],
      outcomes: [
        'Draw a transformer block from memory',
        'Explain what the feed-forward part of each block does',
        'Sort BERT, GPT-style and T5-style models into their families',
      ],
      tags: ['transformer', 'bert', 'gpt', 'architecture'],
      blocks: [

        {
          kind: 'text',
          body: 'Attention on its own is a lookup: each position collects information from the others. A transformer is that lookup wrapped in what it needs to be stacked eighty layers deep without the signal fading, and to be powerful enough to be worth stacking.',
        },
        {
          kind: 'text',
          body: 'Each block does two main things, each wrapped in a residual connection and a normalisation layer. First, attention mixes information *between* positions. Then a feed-forward network works on each position *on its own*. That back-and-forth is the heart of the design: mix across positions, then think about each position by itself, and repeat.',
        },
        {
          kind: 'heading',
          text: 'Why the feed-forward layer matters more than it seems',
        },
        {
          kind: 'text',
          body: 'It is easy to see the feed-forward part as filler between the interesting attention layers, but it holds about two thirds of the parameters. It widens each position to about four times the model width, applies a non-linear function and shrinks it back down. Attention decides *what information to collect*, and the feed-forward layer decides *what to do with it*. Research into how models work increasingly suggests these layers are where facts are stored.',
        },
        {
          kind: 'heading',
          text: 'Residuals and normalisation',
        },
        {
          kind: 'text',
          body: 'Every sub-layer is wrapped as `x + Sublayer(norm(x))`. The residual gives the gradient a clean path from the loss all the way back to the first layer, just as in ResNet. Without it, a deep transformer does not train. The normalisation keeps the numbers in a workable range as they pass through dozens of layers. Modern models put the norm *before* the sub-layer (pre-norm) instead of after, because deep models train much more steadily that way.',
        },
        {
          kind: 'text',
          body: 'These blocks can be arranged in three ways, and the choice decides what the model is for. **Encoder-only** models see the whole sequence at once, which suits classification and embeddings. **Decoder-only** models hide later positions so each token can only look backwards, which is what makes generating text possible. GPT-style models are this kind. **Encoder-decoder** models keep both, which suits translation and summarising, where the input and output are separate sequences.',
        },
        {
          kind: 'note',
          tone: 'tip',
          title: 'The reason it won',
          body: 'A recurrent network reads a sequence one step at a time, so training cannot be spread across the sequence in parallel. A transformer handles every position at the same time. That one property is what made training on internet-sized text practical. The quadratic cost of attention was a price worth paying, and much of the research since has been about lowering it.',
        },
        { kind: 'visual', id: 'transformer', caption: 'One block, sub-layer by sub-layer.' },
        {
          kind: 'list',
          items: [
            '**Multi-head self-attention**: mixes information between tokens.',
            '**Feed-forward network**: a small two-layer network applied to each token separately, usually 4x the model width. Most of the parameters live here, and the evidence suggests much of the stored knowledge does too.',
            '**Residual connections**: wrapped around each sub-layer to keep a clean path for the gradient.',
            '**Layer normalisation**: keeps the numbers stable. Modern models apply it before each sub-layer (pre-norm), which trains more reliably in deep models.',
          ],
        },
        {
          kind: 'code',
          lang: 'python',
          caption: 'A pre-norm transformer block',
          code: `import torch
from torch import nn


class Block(nn.Module):
    def __init__(self, d_model: int = 512, n_heads: int = 8, mult: int = 4, p: float = 0.1):
        super().__init__()
        self.norm1 = nn.LayerNorm(d_model)
        self.attn = nn.MultiheadAttention(d_model, n_heads, dropout=p, batch_first=True)
        self.norm2 = nn.LayerNorm(d_model)
        self.ffn = nn.Sequential(
            nn.Linear(d_model, d_model * mult),
            nn.GELU(),
            nn.Linear(d_model * mult, d_model),
            nn.Dropout(p),
        )

    def forward(self, x: torch.Tensor, mask: torch.Tensor | None = None) -> torch.Tensor:
        h = self.norm1(x)
        attended, _ = self.attn(h, h, h, attn_mask=mask, need_weights=False)
        x = x + attended                      # residual
        return x + self.ffn(self.norm2(x))    # residual`,
        },
        {
          kind: 'table',
          head: ['Family', 'Attention', 'Trained to', 'Good at', 'Examples'],
          rows: [
            ['Encoder-only', 'Bidirectional', 'Fill in masked tokens', 'Classification, embeddings, extraction', 'BERT, RoBERTa, DeBERTa'],
            ['Decoder-only', 'Causal', 'Predict the next token', 'Generation, chat, reasoning, tool use', 'The current generation of LLMs'],
            ['Encoder-decoder', 'Both', 'Map sequence to sequence', 'Translation, summarisation', 'T5, BART, FLAN-T5'],
          ],
        },
        {
          kind: 'note',
          tone: 'info',
          title: 'Why decoder-only models won for general-purpose use',
          body: 'Predicting the next token in raw text needs no labels, so it can use the whole web, and any task can be written as \'continue this text\'. That pairing of unlimited training data and one interface for everything is what made general-purpose assistants possible.',
        },
        {
          kind: 'quiz',
          quiz: {
            id: 'tf-1',
            prompt: 'You need sentence embeddings for semantic search. Which family fits best?',
            options: [
              'Decoder-only',
              'Encoder-only (or a sentence-embedding model built on top of one)',
              'Encoder-decoder',
              'Any, they are equivalent',
            ],
            answer: 1,
            explanation:
              'Encoders that read in both directions see the whole sentence at every position, which suits producing one fixed summary of it. Embedding models are usually encoders fine-tuned to pull similar sentences together and push different ones apart.',
          },
        },
      ],
      resources: [
        { label: 'The Annotated Transformer (Harvard NLP)', url: 'https://nlp.seas.harvard.edu/annotated-transformer/', kind: 'docs' },
        { label: 'BERT paper', url: 'https://arxiv.org/abs/1810.04805', kind: 'paper' },
        { label: 'Hugging Face model architectures', url: 'https://huggingface.co/docs/transformers/model_summary', kind: 'docs' },
      ],
      related: ['foundation-models', 'tokens-and-context'],
    },
  ],
};
