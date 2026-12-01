/**
 * Moving walkthroughs, rendered by <app-flow> from a `{ kind: 'flow', id }` block.
 *
 * Format (see shared/visuals/flow-engine.ts for the full note):
 *   nodes: { id: "emoji Label@x,y" } with x,y in 0..100
 *   steps: [{ t: title, s: narration, k?: key idea, tag?: problem|idea|fix|result,
 *             go: [["a>b: label", ...], ...] each inner list moves together,
 *             add/hide/down/up/cut/hot, note: { id: text }, m: { metric: value } }]
 *   "!" before a note or metric marks it bad, "+" marks it good.
 */
export const FLOWS: Record<string, object> = {
  'how-machines-learn': {
    title: 'Teaching a model to spot spam',
    metrics: ['Mistakes'],
    nodes: { data: '📚 10,000 emails@0,50', model: '🧠 Model@40,50', check: '🧮 Compare@80,12', fix: '🔁 Nudge weights@80,88' },
    steps: [
      { t: 'Examples with answers', s: 'You collect emails that people already marked as spam or not spam. Those labels are the answers the model learns from.', add: 'data' },
      { t: 'The model guesses', s: 'At first the model knows nothing, so its guesses are close to random.', go: [['data>model: email #1'], ['model>check: 72% spam']], m: { Mistakes: '!48%' } },
      { t: 'Measure how wrong it was', tag: 'idea', s: 'Compare the guess with the real label. The size of the mistake is called the **loss**.', go: [['check>fix: loss 0.9']] },
      { t: 'Adjust a little', s: 'Nudge the model\'s numbers (its **weights**) in the direction that would have made the mistake smaller. Then do it again with the next email.', go: [['fix>model: small change']], m: { Mistakes: '30%' } },
      { t: 'Thousands of rounds later', tag: 'result', s: 'After many passes over the data the mistakes shrink. Test it on emails it has never seen to find out whether it really learned.', go: [['data>model'], ['model>check'], ['check>fix'], ['fix>model']], m: { Mistakes: '+3%' }, k: 'Learning is guess, measure the error, adjust, repeat.' },
    ],
  },

  'apis-json-and-http': {
    title: 'Calling a model over HTTP',
    nodes: { app: '💻 Your script@0,50', api: '🌐 Model API@50,50', model: '🧠 Model@100,50' },
    steps: [
      { t: 'Build the request', s: 'Your script sends an HTTP **POST** with a JSON body: the model name, your messages, and an API key in a header.', add: 'app' },
      { t: 'Send it', s: 'The request travels to the provider. The key proves who is paying.', go: [['app>api: POST /v1/messages']] },
      { t: 'The model works', s: 'The server runs the model on your text and builds a reply.', go: [['api>model: prompt'], ['model>api: tokens']] },
      { t: 'JSON comes back', s: 'You get a **200** with JSON. Read the field you need, such as the text of the reply.', go: [['api>app: 200 + JSON']] },
      { t: 'When it fails', tag: 'problem', s: 'A **429** means you are sending too fast; wait and retry with backoff. A **401** means the key is wrong. Never paste the key into code you commit.', go: [['app>api: POST'], ['api>app!: 429 slow down']] },
    ],
  },

  'cleaning-and-preprocessing': {
    title: 'Fit on train only: how leakage sneaks in',
    metrics: ['Test score', 'Real-world score'],
    nodes: { all: '🗃️ All data@0,50', train: '📚 Train@40,12', test: '📁 Test@40,88', scaler: '⚙️ Scaler@80,50' },
    steps: [
      { t: 'Split first', s: 'Split the data into a training set and a test set **before** doing anything else.', go: [['all>train: 80%', 'all>test: 20%']] },
      { t: 'The mistake', tag: 'problem', s: 'Fitting the scaler on all the data lets it see the test set\'s averages. The model gets a sneak peek at the exam.', go: [['all>scaler!: fit on everything']], m: { 'Test score': '!95%', 'Real-world score': '!81%' } },
      { t: 'Fit on train only', tag: 'fix', s: 'Fit the scaler on the training set only, then use those same numbers to transform the test set.', go: [['train>scaler: fit'], ['scaler>test: transform only']] },
      { t: 'Honest numbers', tag: 'result', s: 'The test score drops a little, but now it matches what you will see in production.', m: { 'Test score': '88%', 'Real-world score': '+87%' }, k: 'Anything that learns from data, even a scaler, learns only from training data.' },
    ],
  },

  'calculus-and-gradients': {
    title: 'Gradient descent: walking downhill in fog',
    metrics: ['Loss'],
    nodes: { a: '🧍 Start@0,10', b: '🧍 Step 2@33,50', c: '🧍 Step 3@66,80', d: '🏁 Bottom@100,92' },
    steps: [
      { t: 'You cannot see the valley', s: 'Imagine standing on a hill in thick fog. You want the lowest point but can only feel the slope under your feet.', add: 'a', m: { Loss: '9.4' } },
      { t: 'Feel the slope', tag: 'idea', s: 'The **gradient** tells you which way is uphill and how steep. Step the opposite way.', go: [['a>b: step against slope']], m: { Loss: '4.1' } },
      { t: 'Step size matters', s: 'The **learning rate** is how big each step is. Keep stepping and checking the slope.', go: [['b>c: smaller step']], m: { Loss: '1.2' } },
      { t: 'Too big a step', tag: 'problem', s: 'With a learning rate that is too big you jump right over the valley and the loss bounces or grows.', go: [['c>a!: overshoot']], m: { Loss: '!7.8' } },
      { t: 'Settle at the bottom', tag: 'result', s: 'With a sensible rate the steps shrink as the slope flattens, and you settle near the bottom.', go: [['c>d: tiny step']], m: { Loss: '+0.3' }, k: 'Training a model is this walk, in millions of dimensions at once.' },
    ],
  },

  'ml-fundamentals': {
    title: 'Train, validate, test',
    nodes: { data: '🗃️ Dataset@0,50', train: '📚 Train 70%@45,8', val: '🧪 Validation 15%@45,50', test: '🔒 Test 15%@45,92', model: '🧠 Model@100,50' },
    steps: [
      { t: 'Split three ways', s: 'Before training, split the data three ways. Each part has one job.', go: [['data>train', 'data>val', 'data>test']] },
      { t: 'Train learns', s: 'The model learns its weights from the training set only.', go: [['train>model: learn']] },
      { t: 'Validation chooses', tag: 'idea', s: 'Try a few settings, like tree depth, and keep the one that scores best on validation. That is how you tune without cheating.', go: [['model>val: score'], ['val>model: pick depth 6']] },
      { t: 'Test is opened once', tag: 'result', s: 'At the very end, score the final model on the test set once. That number is your honest estimate.', go: [['model>test: final check']], note: { test: '+opened once' }, k: 'If you tune on the test set, it stops being a test.' },
    ],
  },

  'overfitting-and-regularisation': {
    title: 'When a model memorises instead of learning',
    metrics: ['Train accuracy', 'New data'],
    nodes: { train: '📚 Training data@0,50', model: '🧠 Model@45,50', fresh: '📁 New data@95,50' },
    steps: [
      { t: 'Perfect on training data', tag: 'problem', s: 'A very flexible model can memorise every training example, noise included.', go: [['train>model: learn everything']], m: { 'Train accuracy': '99%', 'New data': '—' } },
      { t: 'Poor on anything new', tag: 'problem', s: 'Show it fresh data and it stumbles. It learned the quirks of the examples, not the pattern.', go: [['fresh>model'], ['model>fresh!: wrong']], m: { 'New data': '!71%' } },
      { t: 'Hold it back', tag: 'fix', s: '**Regularisation** penalises overly complex models: smaller weights, dropout, early stopping or simply more data.', note: { model: 'simpler' } },
      { t: 'Closer together', tag: 'result', s: 'Training accuracy dips a little, but accuracy on new data goes up. A small gap between the two is what you want.', m: { 'Train accuracy': '93%', 'New data': '+91%' }, k: 'A big gap between train and test scores is the classic sign of overfitting.' },
    ],
  },

  backpropagation: {
    title: 'Backprop: passing the blame backwards',
    nodes: { x: '📥 Input@0,50', h: '🧠 Hidden layer@36,50', y: '📤 Output@70,50', loss: '🚨 Loss@100,50' },
    steps: [
      { t: 'Forward pass', s: 'The input flows through the network and comes out as a prediction.', go: [['x>h: values'], ['h>y: values'], ['y>loss: prediction 0.3']] },
      { t: 'How wrong?', s: 'The true answer was 1, so the loss is high.', note: { loss: '!loss 0.49' } },
      { t: 'Blame flows backwards', tag: 'idea', s: 'Using the chain rule, work out how much each weight contributed to the error, starting at the output and moving back layer by layer.', go: [['loss>y: gradient'], ['y>h: gradient'], ['h>x: gradient']] },
      { t: 'Update every weight', s: 'Each weight moves a little in the direction that reduces the loss. Big contributors move more.', note: { h: '+updated', y: '+updated' } },
      { t: 'Repeat', tag: 'result', s: 'One forward pass, one backward pass, one update. Do it for millions of batches and the network learns.', k: 'Frameworks like PyTorch compute all of these gradients for you with loss.backward().' },
    ],
  },

  'classification-metrics': {
    title: 'Why 99% accuracy can mean nothing',
    metrics: ['Accuracy', 'Recall'],
    nodes: { tx: '💳 10,000 payments@0,50', model: '🧠 Fraud model@45,50', ok: '✅ Said fine@95,12', flag: '🚨 Said fraud@95,88' },
    steps: [
      { t: '100 frauds hidden in 10,000', s: 'Only 1% of payments are fraud. That imbalance changes which number you should look at.', add: 'tx model tx-model' },
      { t: 'A lazy model', tag: 'problem', s: 'A model that says *fine* to everything is right 9,900 times. That is 99% accuracy, and it catches zero fraud.', go: [['model>ok: all 10,000']], m: { Accuracy: '99%', Recall: '!0%' } },
      { t: 'Recall: how many frauds caught', tag: 'idea', s: '**Recall** asks: of the real frauds, how many did we flag? **Precision** asks: of the ones we flagged, how many were really fraud?', go: [['model>flag: 80 flagged']], m: { Recall: '60%' } },
      { t: 'Trade them off', tag: 'result', s: 'Lower the threshold and you catch more fraud but bother more honest users. Pick based on what a miss costs against a false alarm.', go: [['model>flag: 160 flagged']], m: { Accuracy: '98%', Recall: '+85%' }, k: 'With rare classes, look at precision and recall, not accuracy.' },
    ],
  },

  'text-preprocessing': {
    title: 'From a sentence to numbers',
    nodes: { raw: '📄 "Loved it!!"@0,50', clean: '🧹 Clean@33,50', tok: '✂️ Tokens@66,50', ids: '🔢 Ids@100,50' },
    steps: [
      { t: 'Raw text', s: 'A model can\'t read letters. Everything has to become numbers first.', add: 'raw' },
      { t: 'Normalise', s: 'Lowercase it and strip things that don\'t help this task, like repeated punctuation.', go: [['raw>clean: "loved it"']] },
      { t: 'Split into tokens', s: 'Split into pieces: words, or subwords like *lov* + *ed* for modern models.', go: [['clean>tok: [lov, ed, it]']] },
      { t: 'Look up ids', tag: 'result', s: 'Each token maps to a number from a fixed vocabulary. Now a model can work with it.', go: [['tok>ids: [812, 91, 47]']], k: 'Use the same preprocessing at training and at prediction time, or the model sees a different language.' },
    ],
  },

  'images-and-convolution': {
    title: 'A filter sliding over an image',
    nodes: { img: '🖼️ Photo@0,50', f: '🔍 3x3 filter@40,50', map: '🗺️ Feature map@85,12', next: '🧠 Next layer@85,88' },
    steps: [
      { t: 'An image is a grid of numbers', s: 'A photo is just pixel values. A 224x224 colour image is about 150,000 numbers.', add: 'img' },
      { t: 'Slide a small filter', tag: 'idea', s: 'A 3x3 filter slides across the image. At each spot it multiplies and adds, giving one number: how much that spot looks like the filter\'s pattern, say a vertical edge.', go: [['img>f: 3x3 patch'], ['f>map: 0.82']] },
      { t: 'Same filter everywhere', s: 'The same few weights are reused at every position, so an edge is found wherever it appears.', go: [['img>f: next patch'], ['f>map: 0.05']] },
      { t: 'Stack layers', tag: 'result', s: 'Early layers find edges, later layers combine them into shapes, and deep layers recognise things like a cat\'s face.', go: [['map>next: edges → shapes']] },
    ],
  },

  'self-attention': {
    title: 'Self-attention: which words matter to "it"?',
    nodes: { the: '🔤 The animal@0,12', st: '🔤 didn\'t cross@0,88', it: '🔤 it@50,50', tired: '🔤 was tired@100,50' },
    steps: [
      { t: 'The sentence', s: '*The animal didn\'t cross the street because it was tired.* What does *it* refer to?', add: 'the st it tired' },
      { t: '"it" asks a question', tag: 'idea', s: 'Each word makes a **query**: what am I looking for? Every word also has a **key**: what I contain.', go: [['it>the: query · key', 'it>st: query · key', 'it>tired: query · key']] },
      { t: 'Scores become weights', s: 'Matching queries with keys gives scores. Softmax turns them into weights that add up to 1.', note: { the: '+0.71', st: '0.08', tired: '0.21' } },
      { t: 'Mix in the values', tag: 'result', s: 'The new meaning of *it* is a weighted mix of the other words, mostly *the animal*. Every word does this at once, in parallel.', go: [['the>it: 71%', 'tired>it: 21%']], k: 'Attention lets every word look at every other word and decide what is relevant.' },
    ],
  },

  'tokens-and-context': {
    title: 'Filling the context window',
    metrics: ['Tokens used'],
    nodes: { sys: '📜 System prompt@0,12', hist: '💬 Chat history@0,88', doc: '📄 Pasted PDF@36,50', win: '🧠 Context window@66,50', out: '📤 Reply@100,12' },
    steps: [
      { t: 'Everything counts', s: 'The model reads the system prompt, the chat so far, any documents and your new question, all as tokens.', go: [['sys>win: 500', 'hist>win: 6,000']], m: { 'Tokens used': '6,500' } },
      { t: 'A big document', s: 'You paste a 90-page PDF. That is roughly 60,000 tokens.', go: [['doc>win: 60,000']], m: { 'Tokens used': '66,500' } },
      { t: 'The reply needs room too', tag: 'problem', s: 'The reply is also counted. Hit the limit and old messages get cut or the request fails.', go: [['win>out!: no room left']], m: { 'Tokens used': '!128,000' } },
      { t: 'Send only what matters', tag: 'fix', s: 'Summarise old turns and send only the relevant pages, not the whole PDF. It is cheaper and usually more accurate.', hide: 'doc', go: [['win>out: reply']], m: { 'Tokens used': '+9,000' }, k: 'You pay for every token in and out, on every call.' },
    ],
  },

  'prompt-engineering': {
    title: 'Same question, better prompt',
    nodes: { you: '🧑‍💻 You@0,50', llm: '🧠 Model@50,50', ans: '📤 Answer@100,50' },
    steps: [
      { t: 'A vague ask', tag: 'problem', s: '*Summarise this.* The model has to guess the length, the audience and what to focus on.', go: [['you>llm: summarise this'], ['llm>ans!: 3 vague paragraphs']] },
      { t: 'Say who it is for', tag: 'fix', s: 'Give the role and the reader: *You are writing for a busy manager.*', go: [['you>llm: + audience']] },
      { t: 'Say what good looks like', s: 'Ask for a shape: *three bullet points, each under 20 words, then one risk.* Add an example if the format matters.', go: [['you>llm: + format + example']] },
      { t: 'A useful answer', tag: 'result', s: 'Same model, same document, a much better result. Save prompts that work and test changes against real examples.', go: [['llm>ans: 3 tight bullets + risk']], k: 'Be as specific with the model as you would be with a new colleague.' },
    ],
  },

  'rag-pipeline': {
    title: 'Answering from your own documents',
    nodes: { q: '🙋 Question@0,50', emb: '🧮 Embed@30,50', vdb: '🗄️ Vector index@62,12', llm: '🧠 LLM@62,88', a: '📤 Answer + sources@100,50' },
    steps: [
      { t: 'Ahead of time', s: 'Company documents are split into chunks, turned into vectors and stored in an index. That is done once, offline.', add: 'vdb', note: { vdb: '40,000 chunks' } },
      { t: 'A question arrives', s: '*What is our refund window?* The question is turned into a vector the same way.', go: [['q>emb: text'], ['emb>vdb: vector']] },
      { t: 'Find the closest chunks', tag: 'idea', s: 'The index returns the few chunks whose meaning is closest, such as the refund policy page.', go: [['vdb>llm: top 4 chunks']] },
      { t: 'Answer from them', s: 'The LLM gets the question plus those chunks and is told to answer only from them, with sources.', go: [['q>llm: question'], ['llm>a: 30 days, see policy §4']] },
      { t: 'When it goes wrong', tag: 'problem', s: 'If the right chunk was never retrieved, no prompt fixes it. Check retrieval first when an answer is bad.', go: [['vdb>llm!: wrong chunks']], k: 'Most bad RAG answers are retrieval problems, not model problems.' },
    ],
  },

  'peft-lora-and-qlora': {
    title: 'LoRA: train a small add-on, not the whole model',
    metrics: ['Trainable params', 'GPU memory'],
    nodes: { base: '🧠 Base model (frozen)@10,50', lora: '🧩 LoRA adapter@55,12', data: '📚 Your examples@55,88', out: '📤 Tuned output@100,50' },
    steps: [
      { t: 'Full fine-tuning is heavy', tag: 'problem', s: 'Updating all 7 billion weights needs several big GPUs and stores a full new copy of the model.', add: 'base data data-base', m: { 'Trainable params': '!7B', 'GPU memory': '!~110 GB' } },
      { t: 'Freeze the base', tag: 'fix', s: 'Keep the original weights frozen. Add tiny low-rank matrices next to some layers. Only those get trained.', cut: 'data-base', add: 'lora base-lora', m: { 'Trainable params': '+~20M', 'GPU memory': '24 GB' } },
      { t: 'Train the adapter', s: 'Your examples flow through the frozen model; only the adapter learns.', go: [['data>lora: gradients'], ['lora>base: small correction']] },
      { t: 'Swap adapters', tag: 'result', s: 'The adapter file is a few megabytes. Keep one per task and load whichever you need on the same base model.', go: [['base>out: base + adapter']], k: 'QLoRA goes further by storing the frozen base in 4-bit.' },
    ],
  },

  'tool-calling': {
    title: 'The agent loop: think, call a tool, look, repeat',
    nodes: { u: '🙋 User@0,50', llm: '🧠 Model@40,50', tool: '🔌 Weather API@85,12', mem: '📒 Notes so far@85,88' },
    steps: [
      { t: 'A request it cannot answer alone', s: '*Should I carry an umbrella in Pune tomorrow?* The model doesn\'t know tomorrow\'s weather.', go: [['u>llm: question']] },
      { t: 'It asks for a tool', tag: 'idea', s: 'The model replies with a **tool call**: `get_forecast(city="Pune")`. Your code, not the model, actually runs it.', go: [['llm>tool: get_forecast(Pune)']] },
      { t: 'Result goes back in', s: 'Your code sends the result back to the model as a new message.', go: [['tool>mem: 80% rain'], ['mem>llm: tool result']] },
      { t: 'Decide again', s: 'The model now has enough to answer. If it didn\'t, it could call another tool and loop again.', go: [['llm>u: Yes, 80% chance of rain']] },
      { t: 'Put limits on the loop', tag: 'result', s: 'Cap the number of steps, check every tool\'s arguments in code, and ask a human before anything that spends money or deletes data.', k: 'The model chooses; your code executes and enforces the rules.' },
    ],
  },

  'serving-and-inference': {
    title: 'Serving a model to many users at once',
    metrics: ['Requests / s', 'GPU busy'],
    nodes: { users: '👥 Users@0,50', gw: '🚪 Gateway@33,50', q: '⏳ Batch queue@66,50', gpu: '🖥️ GPU server@100,50' },
    steps: [
      { t: 'One at a time is wasteful', tag: 'problem', s: 'If the GPU handles one request at a time, most of its power sits idle.', go: [['users>gw'], ['gw>gpu: 1 request']], m: { 'Requests / s': '!4', 'GPU busy': '!20%' } },
      { t: 'Batch requests together', tag: 'fix', s: 'Hold requests for a few milliseconds and run them as one batch. The GPU does many at nearly the cost of one.', add: 'q', cut: 'gw-gpu', go: [['users>gw'], ['gw>q: queue'], ['q>gpu: batch of 16']], m: { 'Requests / s': '+48', 'GPU busy': '85%' } },
      { t: 'Stream the reply', s: 'Send tokens back as they are generated, so the user sees text start in under a second.', go: [['gpu>users: streaming tokens']] },
      { t: 'Scale on queue length', tag: 'result', s: 'If the queue keeps growing, add another GPU server. If it is empty, scale down to save money.', k: 'Batching raises throughput; streaming makes it feel fast.' },
    ],
  },

  'monitoring-and-drift': {
    title: 'The model was fine. Then the world changed.',
    metrics: ['Accuracy'],
    nodes: { live: '📡 Live traffic@0,50', model: '🧠 Model@40,50', mon: '🚨 Drift monitor@80,12', retrain: '🔁 Retrain@80,88' },
    steps: [
      { t: 'Launch day', s: 'The model scores well on live traffic, just like it did in testing.', go: [['live>model: requests']], m: { Accuracy: '+92%' } },
      { t: 'Inputs shift', tag: 'problem', s: 'Months later users behave differently, say a festival sale or a new app version. The inputs no longer look like the training data. That is **drift**.', go: [['live>model: new patterns']], m: { Accuracy: '!78%' } },
      { t: 'Watch the inputs', tag: 'idea', s: 'You often get true labels late, so monitor what you can see now: input distributions and prediction mix compared with training.', go: [['model>mon: stats'], ['mon>retrain!: alert']] },
      { t: 'Retrain on fresh data', tag: 'fix', s: 'Retrain on recent data, check it beats the current model on a fresh test set, then roll it out.', go: [['retrain>model: new version']], m: { Accuracy: '+91%' }, k: 'A deployed model starts going stale the day it ships.' },
    ],
  },

  'rl-foundations': {
    title: 'Learning by trial and reward',
    metrics: ['Total reward'],
    nodes: { agent: '🤖 Agent@0,50', env: '🌍 Game@60,50', r: '🏆 Reward@100,12' },
    steps: [
      { t: 'No answers given', s: 'Nobody tells the agent the right move. It acts, and the world tells it how that went.', add: 'agent env', m: { 'Total reward': '0' } },
      { t: 'Act', s: 'The agent sees the current state and picks an action.', go: [['agent>env: move left']] },
      { t: 'Get a reward', s: 'The game returns a new state and a reward: +1 for a coin, -10 for falling off.', go: [['env>r: -10'], ['r>agent!: fell off']], m: { 'Total reward': '!-10' } },
      { t: 'Explore and improve', tag: 'result', s: 'Over many episodes the agent learns which actions lead to more reward over time, not just right now.', go: [['agent>env: jump'], ['env>r: +1'], ['r>agent: coin']], m: { 'Total reward': '+42' }, k: 'Balance trying new moves (explore) with using what already works (exploit).' },
    ],
  },

  'rlhf-and-preference-tuning': {
    title: 'How human preferences shape an assistant',
    nodes: { m: '🧠 Model@0,50', pair: '📄 Two answers@33,12', human: '👩 Rater@33,88', rm: '⚖️ Reward model@66,50', tuned: '🤖 Tuned assistant@100,50' },
    steps: [
      { t: 'Two answers, one prompt', s: 'The model writes two answers to the same question.', go: [['m>pair: A and B']] },
      { t: 'A person picks', s: 'A rater says which answer is more helpful and safe. This is repeated thousands of times.', go: [['pair>human: compare'], ['human>rm: B is better']] },
      { t: 'Learn the taste', tag: 'idea', s: 'A **reward model** learns to predict which answer people would prefer.', note: { rm: 'scores answers' } },
      { t: 'Tune toward it', tag: 'result', s: 'The model is then tuned to produce answers the reward model scores highly, without drifting too far from the original. DPO does a similar job directly from the pairs.', go: [['rm>tuned: higher score'], ['m>tuned: tuned']], k: 'Pretraining gives knowledge; preference tuning gives manners.' },
    ],
  },
};
