import { Module } from '../../core/models/content.models';

export const nlpModule: Module = {
  slug: 'nlp',
  title: 'Natural Language Processing',
  short: 'NLP',
  stage: 8,
  level: 'intermediate',
  tagline: 'From splitting text into tokens and TF-IDF, through embeddings, to sequence models.',
  description:
    'This stage is the direct run-up to transformers. Each step exists because the previous one ' +
    'hit a wall: counts lose word order, embeddings lose context, recurrence loses long-range ' +
    'dependencies and parallelism. Knowing which wall each technique hit is how the transformer ' +
    'stops looking arbitrary.',
  topics: [
    {
      slug: 'text-preprocessing',
      title: 'Tokenisation and text preprocessing',
      module: 'nlp',
      level: 'beginner',
      minutes: 8,
      summary: 'Splitting text into pieces, cleaning it up, and where stemming and stop words still help.',
      why: 'Tokenisation is where human text turns into model input. It decides how big the vocabulary is, how long sequences are, how unknown words are handled, and, with modern language models, how much you pay per request.',
      prerequisites: ['python-for-ml'],
      outcomes: [
        'Explain tokenising by word, by character and by subword',
        'Say when lowercasing or removing stop words helps, and when it throws away useful information',
        'Describe how BPE handles a word it has never seen before',
      ],
      tags: ['tokenisation', 'preprocessing', 'bpe'],
      blocks: [
        { kind: 'flow', id: 'text-preprocessing' },
        {
          kind: 'text',
          body: 'Before any model can work with text, the text has to become numbers. That takes two decisions. First, what counts as one unit: a whole word, a single character, or something in between? Second, how much tidying up to do first, such as lowercasing or removing very common words. Older models needed heavy tidying. Modern LLMs prefer raw text, and their tokenizer handles the rest.',
        },
        {
          kind: 'table',
          head: ['Level', 'Vocabulary', 'Unknown words', 'Used by'],
          rows: [
            ['Word', 'Large (100k+)', 'Turn into <UNK>, so the information is lost', 'Classical NLP, word2vec'],
            ['Character', 'Tiny (~100)', 'Never unknown', 'Some specialised models'],
            ['Subword (BPE, WordPiece)', 'Moderate (30k–100k)', 'Split into known pieces', 'Every modern LLM'],
          ],
        },
        {
          kind: 'text',
          body: 'Byte-pair encoding starts from single characters and keeps merging the pair that appears together most often. Common words end up as one token, and rare ones get split into pieces. \'tokenisation\' might become `token` + `isation`, and even a nonsense string can be encoded without ever needing an \'unknown\' token.',
        },
        { kind: 'visual', id: 'tokenizer', caption: 'Type some text and see how subword tokenisation splits it up.' },
        { kind: 'heading', text: 'Traditional text clean-up, and when it hurts' },
        {
          kind: 'text',
          body: 'The clean-up steps below come from the era of word-count models, where every variant of a word was a separate feature and noise cost you accuracy. They still help for search and simple classifiers. Do not apply them before a transformer, though: it was pretrained on raw text, and "cleaning" it just removes information the model knows how to use.',
        },
        {
          kind: 'list',
          items: [
            '**Lowercasing**: helps bag-of-words models, but wipes out the difference between \'Apple\' and \'apple\' when you need to spot names.',
            '**Removing stop words**: useful for TF-IDF search, but harmful for sentiment, where a word like \'not\' does all the work.',
            '**Stemming**: roughly chops off word endings (`running → run`, `studies → studi`). Fast, but produces things that are not real words.',
            '**Lemmatisation**: uses a dictionary to reduce a word to its real base form (`better → good`). Slower, but linguistically correct.',
            '**For transformers**: do almost none of this. The pretrained tokenizer expects raw text, including capitals and punctuation.',
          ],
        },
        {
          kind: 'code',
          lang: 'python',
          caption: 'Classical pipeline vs pretrained tokenizer',
          code: `# Classical: normalise aggressively, because features are word counts.
import re

STOP = {"the", "a", "is", "of", "and", "to"}


def classical(text: str) -> list[str]:
    words = re.findall(r"[a-z']+", text.lower())
    return [w for w in words if w not in STOP]


print(classical("The Model is Learning the Patterns of Language"))
# ['model', 'learning', 'patterns', 'language']

# Transformer: hand over raw text; the tokenizer owns the decisions.
# from transformers import AutoTokenizer
# tok = AutoTokenizer.from_pretrained("bert-base-uncased")
# tok("The Model is Learning")["input_ids"]`,
        },
        {
          kind: 'quiz',
          quiz: {
            id: 'nlp-1',
            prompt: 'Why do modern LLMs use subword tokenisation?',
            options: [
              'It is faster to compute',
              'It keeps the vocabulary a manageable size and never fails on a word it has not seen',
              'It means you no longer need embeddings',
              'It makes sequences shorter than splitting by character',
            ],
            answer: 1,
            explanation:
              'Word-level vocabularies grow huge and still run into unknown words. Character-level sequences are too long to model efficiently. Subwords sit in between: a vocabulary of fixed size that can still cover any text at all.',
          },
        },
      ],
      resources: [
        { label: 'Hugging Face tokenizer summary', url: 'https://huggingface.co/docs/transformers/tokenizer_summary', kind: 'docs' },
        { label: 'spaCy linguistic features', url: 'https://spacy.io/usage/linguistic-features', kind: 'docs' },
      ],
      related: ['bag-of-words-and-tfidf', 'tokens-and-context'],
    },
    {
      slug: 'bag-of-words-and-tfidf',
      title: 'Bag of words and TF-IDF',
      module: 'nlp',
      level: 'beginner',
      minutes: 7,
      summary: 'Turning word counts into vectors, weighting words by how rare they are, and what this approach cannot do.',
      why: 'TF-IDF is still a really strong starting point for classification and keyword search, and it is one half of the hybrid search used in production RAG systems. It is also the clearest way to see what embeddings fixed.',
      prerequisites: ['text-preprocessing'],
      outcomes: [
        'Build a TF-IDF representation and use it to classify text',
        'Explain the IDF part and why it matters',
        'Name the three things that bag-of-words throws away',
      ],
      tags: ['tf-idf', 'bm25', 'bag of words'],
      blocks: [
        {
          kind: 'text',
          body: 'Bag of words turns a document into a list of word counts over a fixed vocabulary. Word order is thrown away completely: \'the dog bit the man\' and \'the man bit the dog\' give exactly the same vector.',
        },
        {
          kind: 'text',
          body: 'It sounds crude, and it is, but it works surprisingly well for jobs like spam filtering or sorting support tickets into topics, where the words that appear matter much more than their order. It is also fast, needs no GPU, and every number in it can be explained.',
        },
        {
          kind: 'math',
          expr: 'tfidf(t, d) = tf(t, d) · log(N / df(t))',
          note: 'Words that are common in this document but rare across the whole collection score highest. Words that appear everywhere automatically get a weight close to zero.',
        },
        {
          kind: 'text',
          body: 'Raw counts have a problem: "the" and "is" appear in every document, so they swamp the words that actually tell documents apart. TF-IDF fixes this by multiplying each word\'s count by how rare that word is across all documents. "Transformer" in a page about transformers scores high. "The" scores almost nothing everywhere.',
        },
        {
          kind: 'code',
          lang: 'python',
          caption: 'The highest-scoring TF-IDF words for each document',
          code: `import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer

docs = [
    "gradient descent optimises the loss function",
    "the transformer uses self attention",
    "attention scores weight the value vectors",
]

vec = TfidfVectorizer(stop_words="english")
X = vec.fit_transform(docs)
terms = np.array(vec.get_feature_names_out())

for i, row in enumerate(X.toarray()):
    top = terms[row.argsort()[::-1][:3]]
    print(i, list(top))

# 0 ['descent', 'gradient', 'optimises']
# 1 ['self', 'transformer', 'attention']
# 2 ['scores', 'value', 'vectors']`,
        },
        {
          kind: 'list',
          items: [
            '**Order is lost**: negation and sentence structure disappear. N-grams (short runs of words) win a little of it back, at the cost of a much bigger vocabulary.',
            '**Meaning is lost**: \'car\' and \'automobile\' are as unrelated as \'car\' and \'banana\'.',
            '**The vectors are huge and mostly empty**: tens of thousands of dimensions, almost all of them zero.',
          ],
        },
        {
          kind: 'note',
          tone: 'tip',
          title: 'BM25 is TF-IDF grown up',
          body: 'BM25 improves on TF-IDF by limiting how much repeated words count and by adjusting for document length. It is the keyword scorer inside Elasticsearch and OpenSearch, and the keyword half of hybrid search. It is still the best tool for exact IDs, error codes and product numbers, which embeddings tend to blur together.',
        },
        {
          kind: 'quiz',
          quiz: {
            id: 'nlp-2',
            prompt: 'A user searches "error code E-4021". Which retriever handles this better?',
            options: [
              'Dense embeddings: they capture meaning',
              'BM25 or keyword search, because matching exact rare tokens is what it does best',
              'Neither',
              'Both identically',
            ],
            answer: 1,
            explanation:
              'Embeddings place rare IDs in a fuzzy area near other codes that look similar. Keyword scoring rewards exactly the rare token, which is why serious RAG systems run both kinds of search and combine the results.',
          },
        },
      ],
      resources: [
        { label: 'scikit-learn text feature extraction', url: 'https://scikit-learn.org/stable/modules/feature_extraction.html#text-feature-extraction', kind: 'docs' },
      ],
      related: ['word-embeddings', 'vector-search-and-hybrid'],
    },
    {
      slug: 'word-embeddings',
      title: 'Word embeddings',
      module: 'nlp',
      level: 'intermediate',
      minutes: 10,
      summary: 'Word2Vec, GloVe, and the idea that meaning can be a direction in space.',
      why: 'Embeddings replaced sparse word counts with dense vectors where distance means similarity. Everything in the modern toolkit, including semantic search, RAG retrieval and recommendations, rests on this idea.',
      prerequisites: ['bag-of-words-and-tfidf', 'vectors-and-matrices'],
      outcomes: [
        'Explain the distributional hypothesis',
        'Describe skip-gram training in one paragraph',
        'Name the limitation that context-aware models fixed',
      ],
      tags: ['word2vec', 'glove', 'embeddings'],
      blocks: [

        {
          kind: 'text',
          body: 'Bag of words gives every word its own column, so \'excellent\' and \'superb\' are as unrelated as \'excellent\' and \'tractor\'. The vocabulary is also enormous and almost entirely zeros. Embeddings fix both: every word becomes a few hundred dense numbers, and words used in similar situations end up close together.',
        },
        {
          kind: 'text',
          body: 'The idea behind them is old and simple: you can tell a word by the company it keeps. If two words show up in the same contexts, they are probably similar, and you can learn this from raw text with no labels at all. **Word2Vec** turns it into a prediction game: given a word, guess its neighbours (skip-gram), or given the neighbours, guess the word (CBOW). The model itself is thrown away afterwards. The weights it learned *are* the embeddings.',
        },
        {
          kind: 'heading',
          text: 'Why the arithmetic works',
        },
        {
          kind: 'text',
          body: 'The famous result is that `king − man + woman` lands near `queen`. It works because training pulls together words that share contexts, so relationships that hold across many word pairs (gender, tense, plural, capital city) end up as roughly consistent directions in the space. Nobody designed the analogies. They are a side effect of training, and they are less reliable than the famous examples make them look.',
        },
        {
          kind: 'heading',
          text: 'The limitation that ended them',
        },
        {
          kind: 'text',
          body: 'A Word2Vec vector is **static**: \'bank\' has one vector that blends the river bank and the money bank, and no context can change it. That one limitation is what led to context-aware embeddings and, in the end, to transformers, where a token\'s vector is worked out from the sentence it is in, so the two banks get different vectors. Everything in the transformer and LLM stages follows from this problem.',
        },
        {
          kind: 'note',
          tone: 'warn',
          title: 'They learn the bias in the text they were trained on',
          body: 'Embeddings trained on human writing pick up human associations, including the ones you do not want: job words line up with gender, and names line up with ethnicity. These are not accidents. They come from the same statistical patterns that make the model useful. If embeddings feed into decisions about people, you need to measure this rather than assume it is fine.',
        },
        {
          kind: 'text',
          body: 'The core idea: words that appear in similar contexts have similar meanings. Word2Vec puts this into practice by training a small network to guess a word\'s neighbours (skip-gram), or a word from its neighbours (CBOW). The guessing task is then thrown away, and the hidden weights are the embeddings.',
        },
        {
          kind: 'text',
          body: 'Because similar contexts give nearby vectors, relationships show up as consistent directions: `king − man + woman ≈ queen`. These analogies are a real property of the space, not a party trick, though they are noisier than the famous examples suggest.',
        },
        { kind: 'visual', id: 'embeddings', caption: 'A 2-D view of an embedding space. Search it to find a word\'s nearest neighbours.' },
        {
          kind: 'table',
          head: ['Model', 'Trained on', 'Character'],
          rows: [
            ['Word2Vec', 'Local context windows', 'Fast, strong analogies'],
            ['GloVe', 'Global co-occurrence counts', 'Similar quality, matrix-factorisation view'],
            ['FastText', 'Character n-grams', 'Handles misspellings and unseen words'],
            ['Sentence transformers', 'Contextual, sentence-level', 'The modern default for retrieval'],
          ],
        },
        {
          kind: 'note',
          tone: 'warn',
          title: 'One vector per word is the fatal limit',
          body: 'Word2Vec gives \'bank\' a single vector that averages the riverbank and the financial bank. Context cannot change it. That is exactly the problem context-aware embeddings, and therefore transformers, were built to solve.',
        },
        {
          kind: 'quiz',
          quiz: {
            id: 'nlp-3',
            prompt: 'Why can Word2Vec not distinguish "river bank" from "savings bank"?',
            options: [
              'It was trained on too little data',
              'It gives every word one fixed vector, whatever the context',
              'It ignores rare words',
              'Its vectors are too short',
            ],
            answer: 1,
            explanation:
              'The embedding is a fixed lookup table. Context-aware models work out a different vector for the same word in each sentence, and that is the main thing attention makes possible.',
          },
        },
      ],
      resources: [
        { label: 'Efficient Estimation of Word Representations (Word2Vec)', url: 'https://arxiv.org/abs/1301.3781', kind: 'paper' },
        { label: 'GloVe project page', url: 'https://nlp.stanford.edu/projects/glove/', kind: 'paper' },
        { label: 'Sentence Transformers documentation', url: 'https://sbert.net/', kind: 'docs' },
      ],
      related: ['sequence-models', 'embeddings-explained'],
    },
    {
      slug: 'sequence-models',
      title: 'RNNs, LSTMs, and the road to attention',
      module: 'nlp',
      level: 'advanced',
      minutes: 9,
      summary: 'How recurrence and gates work, the bottleneck they could not escape, and the fix that replaced them.',
      why: 'Attention was invented to patch one specific failure of recurrent encoder-decoder models. Understanding that failure is the clearest way to see why the transformer was needed.',
      prerequisites: ['word-embeddings', 'backpropagation'],
      outcomes: [
        'Explain how an RNN carries its state from one step to the next',
        'Say what LSTM gates fixed, and what they did not',
        'Describe the two limits that made transformers inevitable',
      ],
      tags: ['rnn', 'lstm', 'gru', 'attention'],
      blocks: [
        {
          kind: 'text',
          body: 'An RNN reads a sequence one step at a time and carries a hidden state forward: `h_t = f(h_{t-1}, x_t)`. In theory that state sums up everything so far. In practice, training through many steps multiplies by the same weights again and again, so the gradient fades away and links more than a dozen or so steps apart are never learned.',
        },
        {
          kind: 'visual',
          id: 'rnn-unroll',
          caption: 'Play it through: the state moves forward, then watch the gradient shrink on the way back.',
        },
        {
          kind: 'text',
          body: '**LSTMs** add a separate memory (the cell state) with input, forget and output gates, so the network learns what to keep and what to throw away. **GRUs** simplify this to two gates and perform about as well. Both stretch the usable range a long way, but neither removes the two basic problems.',
        },
        {
          kind: 'table',
          head: ['Limit', 'Consequence'],
          rows: [
            ['Sequential computation', 'Step t needs step t−1 first, so the work cannot be split across time steps. Training is slow and does not get faster with more GPUs'],
            ['Fixed-size bottleneck', 'An encoder squeezes a whole sentence into one vector, so long inputs lose detail'],
          ],
        },
        {
          kind: 'note',
          tone: 'tip',
          title: 'Attention as the fix',
          body: 'Instead of making the decoder read one summary vector, let it look back at every encoder state and weight them differently for each output word. That is attention. Once you have it, recurrence turns out not to be needed at all, which is the whole argument of \'Attention Is All You Need\'.',
        },
        {
          kind: 'quiz',
          quiz: {
            id: 'nlp-4',
            prompt: 'What made transformers train so much faster than LSTMs on the same hardware?',
            options: [
              'Fewer parameters',
              'All positions are handled at the same time instead of one step after another',
              'They need no embeddings',
              'Smaller vocabularies',
            ],
            answer: 1,
            explanation:
              'Self-attention works out every pair of interactions in one big matrix multiplication, so a 512-token sequence is one parallel operation instead of 512 that wait on each other. That is what let models and datasets grow together.',
          },
        },
      ],
      resources: [
        { label: 'Understanding LSTM Networks (Olah)', url: 'https://colah.github.io/posts/2015-08-Understanding-LSTMs/', kind: 'docs' },
        { label: 'Neural Machine Translation by Jointly Learning to Align and Translate', url: 'https://arxiv.org/abs/1409.0473', kind: 'paper' },
      ],
      related: ['self-attention', 'transformer-architecture'],
    },
    {
      slug: 'classical-nlp-tasks',
      title: 'Traditional NLP tasks: tagging, names and topics',
      module: 'nlp',
      level: 'intermediate',
      minutes: 9,
      summary:
        'Part-of-speech tagging, finding names, sentiment and topic modelling: the tasks still solved without a language model.',
      why: 'Not every text problem needs a large language model. Pulling company names out of ten million filings, or finding out what a support backlog is about, is faster, cheaper and more predictable with a purpose-built pipeline. These tasks also make up the vocabulary of most NLP job adverts.',
      prerequisites: ['text-preprocessing', 'bag-of-words-and-tfidf'],
      outcomes: [
        'Run part-of-speech tagging and named-entity recognition on real text',
        'Choose between a traditional pipeline and an LLM for a given task',
        'Find themes in a collection of unlabelled text with topic modelling',
      ],
      tags: ['spacy', 'ner', 'topic modelling', 'sentiment'],
      blocks: [
        {
          kind: 'table',
          head: ['Task', 'Output', 'Classical tool', 'When an LLM wins'],
          rows: [
            ['POS tagging', 'A grammatical tag per token', 'spaCy, NLTK', 'Almost never. This is solved'],
            ['Named-entity recognition', 'Pieces of text labelled as a person, organisation, place or date', 'spaCy, Stanza', 'Rare or specialist kinds of names with no training data'],
            ['Sentiment', 'Positive or negative, or a label for each aspect', 'Fine-tuned classifier, VADER', 'Sarcasm, mixed opinions, aspect-level nuance'],
            ['Topic modelling', 'Clusters of co-occurring terms', 'LDA, NMF, BERTopic', 'You need themes with names, not just clusters of words'],
            ['Summarisation', 'Shorter text', 'Extractive sentence scoring', 'Almost always. This is what LLMs are good at'],
          ],
        },
        {
          kind: 'text',
          body: 'The rule of thumb: **a task with a fixed, clearly defined set of outputs and a huge volume belongs to a traditional pipeline**. A task that needs world knowledge, tone or free-form writing belongs to a language model. A tagger handles thousands of documents a second on a laptop, while an LLM call takes a second and costs money.',
        },
        {
          kind: 'code',
          lang: 'python',
          caption: 'Tagging and extracting names with spaCy',
          code: `import spacy

nlp = spacy.load("en_core_web_sm")
doc = nlp("Priya joined Acme Systems in Bangalore in March 2024 to work on API tooling.")

for token in doc[:5]:
    print(f"{token.text:<12} {token.pos_:<6} {token.lemma_}")
# Priya        PROPN  Priya
# joined       VERB   join
# Acme         PROPN  Acme
# Systems      PROPN  Systems
# in           ADP    in

for ent in doc.ents:
    print(ent.text, "->", ent.label_)
# Priya -> PERSON
# Acme Systems -> ORG
# Bangalore -> GPE
# March 2024 -> DATE`,
        },
        { kind: 'heading', text: 'Topic modelling' },
        {
          kind: 'text',
          body: 'Topic modelling finds groups of words that tend to appear together across documents. **LDA** treats each document as a mix of topics and each topic as a mix of words. **BERTopic** clusters sentence embeddings instead, which usually gives clearer topics on short text. Neither one names the topics for you. You read the top words and decide what they mean, and that is where the real work is.',
        },
        {
          kind: 'code',
          lang: 'python',
          caption: 'Themes in a support backlog, found without any labels',
          code: `from sklearn.decomposition import LatentDirichletAllocation
from sklearn.feature_extraction.text import CountVectorizer

vec = CountVectorizer(stop_words="english", min_df=5, max_df=0.4)
counts = vec.fit_transform(tickets)

lda = LatentDirichletAllocation(n_components=6, random_state=0).fit(counts)
terms = vec.get_feature_names_out()

for i, topic in enumerate(lda.components_):
    top = [terms[j] for j in topic.argsort()[-6:][::-1]]
    print(f"topic {i}: {', '.join(top)}")

# topic 0: refund, payment, card, declined, charge, failed
# topic 1: login, password, reset, email, locked, account`,
        },
        {
          kind: 'note',
          tone: 'warn',
          title: 'The number of topics is a judgement call, not a result',
          body: 'LDA returns exactly the number of topics you ask for, on any text, even pure noise. Try several numbers, read the top words, and keep the version a subject expert recognises. Coherence scores help rank the options but do not decide for you.',
        },
        {
          kind: 'note',
          tone: 'tip',
          title: 'The hybrid that usually wins',
          body: 'Use a traditional pipeline to filter and sort at high volume, then spend LLM calls only on what is left. Pull out names with spaCy, cluster with embeddings, and ask a model to name the clusters: one call instead of a million.',
        },
        {
          kind: 'quiz',
          quiz: {
            id: 'nlp-5',
            prompt: 'You must extract organisation names from 40 million filings, nightly. Which approach?',
            options: [
              'An LLM call per document',
              'A named-entity recognition model, using an LLM only for the cases it marks as uncertain',
              'Regular expressions',
              'Topic modelling',
            ],
            answer: 1,
            explanation:
              'At that volume, an LLM call for every document is too slow and too expensive. NER is built for the job, runs locally at thousands of documents a second, and leaves only the hard leftovers for the expensive model.',
          },
        },
      ],
      resources: [
        { label: 'spaCy linguistic features', url: 'https://spacy.io/usage/linguistic-features', kind: 'docs' },
        { label: 'scikit-learn topic extraction example', url: 'https://scikit-learn.org/stable/auto_examples/applications/plot_topics_extraction_with_nmf_lda.html', kind: 'docs' },
        { label: 'BERTopic documentation', url: 'https://maartengr.github.io/BERTopic/', kind: 'tool' },
      ],
      related: ['word-embeddings', 'hugging-face-ecosystem'],
    },
  ],
};
