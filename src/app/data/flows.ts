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
      { t: 'Examples with answers', s: 'You start with emails that people have already marked as spam or not spam. Those marks are the answers the model will learn from, so their quality matters: if half the labels are wrong, the model learns the wrong lesson.', add: 'data' },
      { t: 'The model guesses', s: 'A new model knows nothing yet. Its weights start as small random numbers, so for email #1 it might say "72% spam" for no good reason. Early on, nearly half of its guesses are wrong.', go: [['data>model: email #1'], ['model>check: 72% spam']], m: { Mistakes: '!48%' } },
      { t: 'Measure how wrong it was', tag: 'idea', s: 'Now compare the guess with the real label. If the email was not spam, a 72% spam guess was badly off. That size of mistake, turned into one number, is called the **loss**, and the whole point of training is to make it smaller.', go: [['check>fix: loss 0.9']] },
      { t: 'Adjust a little', s: 'The model changes its numbers (its **weights**) a tiny amount, in the direction that would have made this mistake smaller. It does not jump straight to the right answer, because one email is not the whole story. Then it moves on to the next email and does the same.', go: [['fix>model: small change']], m: { Mistakes: '30%' } },
      { t: 'Thousands of rounds later', tag: 'result', s: 'Repeat that loop over thousands of emails, many times, and the small nudges add up: the mistakes drop from about half to a few percent. Then try it on emails it has never seen. Only a good score there shows it learned the pattern rather than memorised the examples.', go: [['data>model'], ['model>check'], ['check>fix'], ['fix>model']], m: { Mistakes: '+3%' }, k: 'Learning is guess, measure the error, adjust, repeat.' },
    ],
  },

  'apis-json-and-http': {
    title: 'Calling a model over HTTP',
    nodes: { app: '💻 Your script@0,50', api: '🌐 Model API@50,50', model: '🧠 Model@100,50' },
    steps: [
      { t: 'Build the request', s: 'Your script builds an HTTP **POST** request. The body is JSON: which model to use and the messages you want answered. Your API key goes in a header, not in the body, so the server knows who is calling.', add: 'app' },
      { t: 'Send it', s: 'The request goes over the internet to the provider\'s server. The first thing it checks is the key: it proves who you are and who gets the bill. A missing or wrong key stops everything right here.', go: [['app>api: POST /v1/messages']] },
      { t: 'The model works', s: 'The API passes your text to the model, which writes the reply one token at a time. The server collects those tokens and packs them into a response. This is the slow part, usually anywhere from under a second to many seconds.', go: [['api>model: prompt'], ['model>api: tokens']] },
      { t: 'JSON comes back', s: 'You get back status **200**, which means it worked, plus a JSON body. The reply text sits in one field inside it, along with details like how many tokens you used. Your script reads just the fields it needs.', go: [['api>app: 200 + JSON']] },
      { t: 'When it fails', tag: 'problem', s: 'Things do go wrong. A **429** means you are sending requests too fast: wait a little, then retry, waiting longer each time. A **401** means the key is wrong or missing. Keep the key in an environment variable, never in code you commit, because leaked keys get used by strangers within hours.', go: [['app>api: POST'], ['api>app!: 429 slow down']] },
    ],
  },

  'cleaning-and-preprocessing': {
    title: 'Fit on train only: how leakage sneaks in',
    metrics: ['Test score', 'Real-world score'],
    nodes: { all: '🗃️ All data@0,50', train: '📚 Train@40,12', test: '📁 Test@40,88', scaler: '⚙️ Scaler@80,50' },
    steps: [
      { t: 'Split first', s: 'The very first step is to split the data: most of it for training, a fifth kept back as a test set. Do this before any cleaning or scaling. The test set has to stay untouched so it can play the part of brand-new data later.', go: [['all>train: 80%', 'all>test: 20%']] },
      { t: 'The mistake', tag: 'problem', s: 'Here is the common mistake. You fit a scaler (it learns each column\'s average and spread) on all the data at once. Now those numbers include the test rows, so the model has quietly seen part of the exam before taking it. This is called **leakage**.', go: [['all>scaler!: fit on everything']], m: { 'Test score': '!95%', 'Real-world score': '!81%' } },
      { t: 'Fit on train only', tag: 'fix', s: 'The fix is simple. Fit the scaler on the training set only. Then use those same learned numbers to transform the test set, without fitting again. The test data is treated exactly as tomorrow\'s real data will be.', go: [['train>scaler: fit'], ['scaler>test: transform only']] },
      { t: 'Honest numbers', tag: 'result', s: 'The test score usually drops a little after the fix. That is good news, not bad: the old score was too optimistic. The new one is close to what you will really get once the model is live.', m: { 'Test score': '88%', 'Real-world score': '+87%' }, k: 'Anything that learns from data, even a scaler, learns only from training data.' },
    ],
  },

  'calculus-and-gradients': {
    title: 'Gradient descent: walking downhill in fog',
    metrics: ['Loss'],
    nodes: { a: '🧍 Start@0,10', b: '🧍 Step 2@33,50', c: '🧍 Step 3@66,80', d: '🏁 Bottom@100,92' },
    steps: [
      { t: 'You cannot see the valley', s: 'Picture standing on a hill in thick fog. You want to reach the lowest point, but you cannot see it. All you can feel is how the ground slopes under your feet. Training a model is in exactly this position: it cannot see the best weights, only the slope of the loss where it stands.', add: 'a', m: { Loss: '9.4' } },
      { t: 'Feel the slope', tag: 'idea', s: 'The **gradient** tells you which direction goes uphill and how steep it is. So you take a step the opposite way, downhill. Calculus is what lets the computer work out that slope exactly, for every weight at once.', go: [['a>b: step against slope']], m: { Loss: '4.1' } },
      { t: 'Step size matters', s: 'How far you step is set by the **learning rate**. After each step you feel the slope again and take another. As the ground flattens near the bottom, the slope gets smaller, so the steps naturally get smaller too.', go: [['b>c: smaller step']], m: { Loss: '1.2' } },
      { t: 'Too big a step', tag: 'problem', s: 'If the learning rate is too big, a step can carry you right over the valley and up the other side. The next step overshoots back, and the loss bounces around or even grows. If your training loss jumps up and down, this is the first thing to suspect.', go: [['c>a!: overshoot']], m: { Loss: '!7.8' } },
      { t: 'Settle at the bottom', tag: 'result', s: 'With a sensible learning rate, the steps shrink as you get close and you settle near the bottom. Real models do this same walk with millions or billions of weights, which means millions of directions at once, but the idea does not change.', go: [['c>d: tiny step']], m: { Loss: '+0.3' }, k: 'Training a model is this walk, in millions of dimensions at once.' },
    ],
  },

  'ml-fundamentals': {
    title: 'Train, validate, test',
    nodes: { data: '🗃️ Dataset@0,50', train: '📚 Train 70%@45,8', val: '🧪 Validation 15%@45,50', test: '🔒 Test 15%@45,92', model: '🧠 Model@100,50' },
    steps: [
      { t: 'Split three ways', s: 'Before training, split the data into three parts, and give each part one job. Training data teaches the model. Validation data helps you choose settings. Test data gives one final, honest score.', go: [['data>train', 'data>val', 'data>test']] },
      { t: 'Train learns', s: 'The model learns its weights only from the training set, here 70% of the data. It never sees the other two parts while learning. That way they can still tell you how it does on data it does not know.', go: [['train>model: learn']] },
      { t: 'Validation chooses', tag: 'idea', s: 'Now you try a few settings, such as how deep a tree may grow. Each version is scored on the validation set, and you keep the best, say depth 6. Choosing on validation instead of test means you can tune as much as you like without spoiling your final check.', go: [['model>val: score'], ['val>model: pick depth 6']] },
      { t: 'Test is opened once', tag: 'result', s: 'At the very end, score the chosen model on the test set, once. That number is your honest estimate of real-world performance. If you go back and tune again because the test score disappointed you, the test set has quietly become a second validation set.', go: [['model>test: final check']], note: { test: '+opened once' }, k: 'If you tune on the test set, it stops being a test.' },
    ],
  },

  'overfitting-and-regularisation': {
    title: 'When a model memorises instead of learning',
    metrics: ['Train accuracy', 'New data'],
    nodes: { train: '📚 Training data@0,50', model: '🧠 Model@45,50', fresh: '📁 New data@95,50' },
    steps: [
      { t: 'Perfect on training data', tag: 'problem', s: 'A very flexible model can memorise every training example, including the random noise in it. Its training score looks perfect. That should make you suspicious rather than happy.', go: [['train>model: learn everything']], m: { 'Train accuracy': '99%', 'New data': '—' } },
      { t: 'Poor on anything new', tag: 'problem', s: 'Give it data it has not seen and it stumbles. It learned the quirks of those particular examples, not the general pattern behind them. It is like a student who memorised last year\'s answers and is lost when the questions change.', go: [['fresh>model'], ['model>fresh!: wrong']], m: { 'New data': '!71%' } },
      { t: 'Hold it back', tag: 'fix', s: '**Regularisation** holds the model back from getting too complicated. You can punish very large weights, randomly switch off parts of the network while training (dropout), stop training once validation stops improving, or simply give it more data so memorising gets harder.', note: { model: 'simpler' } },
      { t: 'Closer together', tag: 'result', s: 'Training accuracy drops a little, but accuracy on new data goes up, and the two numbers move closer together. That small gap is what you want. A big gap between training and test scores is the classic sign of overfitting.', m: { 'Train accuracy': '93%', 'New data': '+91%' }, k: 'A big gap between train and test scores is the classic sign of overfitting.' },
    ],
  },

  backpropagation: {
    title: 'Backprop: passing the blame backwards',
    nodes: { x: '📥 Input@0,50', h: '🧠 Hidden layer@36,50', y: '📤 Output@70,50', loss: '🚨 Loss@100,50' },
    steps: [
      { t: 'Forward pass', s: 'In the forward pass, the input flows through the network layer by layer. Each layer multiplies by its weights and passes the result on. Out of the end comes a prediction, here 0.3.', go: [['x>h: values'], ['h>y: values'], ['y>loss: prediction 0.3']] },
      { t: 'How wrong?', s: 'The correct answer was 1, so a prediction of 0.3 is well off and the loss is high. The network now needs to know which of its many weights to blame, and by how much.', note: { loss: '!loss 0.49' } },
      { t: 'Blame flows backwards', tag: 'idea', s: 'Working back from the output, the chain rule works out how much each weight added to the error. It goes one layer at a time, reusing the numbers from the layer after it, which is why it is fast even for huge networks. The result is a **gradient** for every weight.', go: [['loss>y: gradient'], ['y>h: gradient'], ['h>x: gradient']] },
      { t: 'Update every weight', s: 'Each weight now moves a small step in the direction that lowers the loss. Weights that caused a lot of the error move more, and weights that hardly mattered barely move.', note: { h: '+updated', y: '+updated' } },
      { t: 'Repeat', tag: 'result', s: 'That is one round: forward pass, backward pass, update. Training repeats it over millions of batches until the predictions are good. In PyTorch, the whole backward part is the single call `loss.backward()`.', k: 'Frameworks like PyTorch compute all of these gradients for you with loss.backward().' },
    ],
  },

  'classification-metrics': {
    title: 'Why 99% accuracy can mean nothing',
    metrics: ['Accuracy', 'Recall'],
    nodes: { tx: '💳 10,000 payments@0,50', model: '🧠 Fraud model@45,50', ok: '✅ Said fine@95,12', flag: '🚨 Said fraud@95,88' },
    steps: [
      { t: '100 frauds hidden in 10,000', s: 'Take 10,000 payments, of which only 100 are fraud. That is 1%. When one class is this rare, the usual "percent correct" number becomes misleading, and you need to look at different numbers.', add: 'tx model tx-model' },
      { t: 'A lazy model', tag: 'problem', s: 'Imagine a lazy model that says *fine* to every payment. It is right 9,900 times out of 10,000, which is 99% accuracy. It also catches zero fraud, which makes it useless.', go: [['model>ok: all 10,000']], m: { Accuracy: '99%', Recall: '!0%' } },
      { t: 'Recall: how many frauds caught', tag: 'idea', s: 'Two better questions. **Recall** asks: of the 100 real frauds, how many did we flag? **Precision** asks: of the payments we flagged, how many were really fraud? If the model flags 80 payments and 60 of them are fraud, precision is 75% and recall is 60%.', go: [['model>flag: 80 flagged']], m: { Recall: '60%' } },
      { t: 'Trade them off', tag: 'result', s: 'Lower the alarm threshold and the model flags more payments. It catches more fraud, so recall goes up, but it also bothers more honest customers, so precision goes down. Where you set it depends on what a missed fraud costs compared with a false alarm.', go: [['model>flag: 160 flagged']], m: { Accuracy: '98%', Recall: '+85%' }, k: 'With rare classes, look at precision and recall, not accuracy.' },
    ],
  },

  'text-preprocessing': {
    title: 'From a sentence to numbers',
    nodes: { raw: '📄 "Loved it!!"@0,50', clean: '🧹 Clean@33,50', tok: '✂️ Tokens@66,50', ids: '🔢 Ids@100,50' },
    steps: [
      { t: 'Raw text', s: 'A model cannot read letters. It only works with numbers. So every piece of text, like this review "Loved it!!", has to be turned into numbers before the model can use it.', add: 'raw' },
      { t: 'Normalise', s: 'First, tidy the text. Make it lowercase and remove things that do not help this task, such as the extra exclamation marks. What counts as noise depends on the task: for spotting angry messages, those marks might actually matter.', go: [['raw>clean: "loved it"']] },
      { t: 'Split into tokens', s: 'Next, split the text into pieces called **tokens**. Older systems split on whole words. Modern models use subwords, so "loved" might become *lov* + *ed*. That way even a word the model has never seen can be built from pieces it knows.', go: [['clean>tok: [lov, ed, it]']] },
      { t: 'Look up ids', tag: 'result', s: 'Each token is looked up in a fixed vocabulary and swapped for its number. Now the sentence is a list of numbers the model can work with. Use exactly the same steps when the model runs for real, or it will see text prepared differently from what it learned on.', go: [['tok>ids: [812, 91, 47]']], k: 'Use the same preprocessing at training and at prediction time, or the model sees a different language.' },
    ],
  },

  'images-and-convolution': {
    title: 'A filter sliding over an image',
    nodes: { img: '🖼️ Photo@0,50', f: '🔍 3x3 filter@40,50', map: '🗺️ Feature map@85,12', next: '🧠 Next layer@85,88' },
    steps: [
      { t: 'An image is a grid of numbers', s: 'To a computer, a photo is a grid of numbers: how bright each pixel is in red, green and blue. A 224×224 colour image is about 150,000 numbers. Treating each one as a separate input would be slow and would miss how nearby pixels belong together.', add: 'img' },
      { t: 'Slide a small filter', tag: 'idea', s: 'A **filter** is a small 3×3 grid of weights. It slides across the image, and at each spot it multiplies the patch under it by its weights and adds them up. A high number, like 0.82, means "this spot looks like my pattern", for example a vertical edge.', go: [['img>f: 3x3 patch'], ['f>map: 0.82']] },
      { t: 'Same filter everywhere', s: 'The same filter is used at every position, so a patch with no edge scores low, here 0.05. Because the weights are shared, the filter finds an edge wherever it is in the picture, and the layer needs only nine weights instead of thousands.', go: [['img>f: next patch'], ['f>map: 0.05']] },
      { t: 'Stack layers', tag: 'result', s: 'Layers are stacked. The first ones find edges, the next combine edges into corners and shapes, and deeper ones recognise larger things, like an eye or a cat\'s face. Nobody programs those patterns. The network learns which filters are useful.', go: [['map>next: edges → shapes']] },
    ],
  },

  'self-attention': {
    title: 'Self-attention: which words matter to "it"?',
    nodes: { the: '🔤 The animal@0,12', st: '🔤 didn\'t cross@0,88', it: '🔤 it@50,50', tired: '🔤 was tired@100,50' },
    steps: [
      { t: 'The sentence', s: 'Read the sentence: *The animal didn\'t cross the street because it was tired.* You know at once that *it* means the animal. A model has to work that out, and self-attention is how it does.', add: 'the st it tired' },
      { t: '"it" asks a question', tag: 'idea', s: 'Every word produces a **query**, which is what it is looking for, and a **key**, which describes what it holds. The word *it* compares its query with the key of every other word, to see which ones fit.', go: [['it>the: query · key', 'it>st: query · key', 'it>tired: query · key']] },
      { t: 'Scores become weights', s: 'Each comparison gives a score. Softmax turns the scores into weights that add up to 1, so the best matches get most of the attention and the rest get a little.', note: { the: '+0.71', st: '0.08', tired: '0.21' } },
      { t: 'Mix in the values', tag: 'result', s: 'The new meaning of *it* is a mix of the other words, weighted by those numbers: 71% *the animal*, 21% *was tired*. Every word does this at the same time, which is why transformers can process a whole sentence in parallel.', go: [['the>it: 71%', 'tired>it: 21%']], k: 'Attention lets every word look at every other word and decide what is relevant.' },
    ],
  },

  'tokens-and-context': {
    title: 'Filling the context window',
    metrics: ['Tokens used'],
    nodes: { sys: '📜 System prompt@0,12', hist: '💬 Chat history@0,88', doc: '📄 Pasted PDF@36,50', win: '🧠 Context window@66,50', out: '📤 Reply@100,12' },
    steps: [
      { t: 'Everything counts', s: 'On every call, the model reads everything again: the system prompt, the whole chat so far, any documents, and your new question. All of it is counted in tokens. Here the system prompt is 500 tokens and the chat history is 6,000.', go: [['sys>win: 500', 'hist>win: 6,000']], m: { 'Tokens used': '6,500' } },
      { t: 'A big document', s: 'Now you paste in a 90-page PDF. That is roughly 60,000 tokens more, and it will be sent again with every message in this chat. The context window, the most the model can read at once, fills up fast.', go: [['doc>win: 60,000']], m: { 'Tokens used': '66,500' } },
      { t: 'The reply needs room too', tag: 'problem', s: 'The reply has to fit in the window too. If there is no room left, older messages get cut off or the request fails. Also, models pay less careful attention to the middle of a very long context, so stuffing it full can make answers worse.', go: [['win>out!: no room left']], m: { 'Tokens used': '!128,000' } },
      { t: 'Send only what matters', tag: 'fix', s: 'Send only what matters. Summarise old turns and include just the relevant pages rather than the whole PDF. It costs less, runs faster, and the answers are usually more accurate.', hide: 'doc', go: [['win>out: reply']], m: { 'Tokens used': '+9,000' }, k: 'You pay for every token in and out, on every call.' },
    ],
  },

  'prompt-engineering': {
    title: 'Same question, better prompt',
    nodes: { you: '🧑‍💻 You@0,50', llm: '🧠 Model@50,50', ans: '📤 Answer@100,50' },
    steps: [
      { t: 'A vague ask', tag: 'problem', s: '"Summarise this." The model has to guess how long the summary should be, who will read it, and what matters. It guesses safely and gives three vague paragraphs.', go: [['you>llm: summarise this'], ['llm>ans!: 3 vague paragraphs']] },
      { t: 'Say who it is for', tag: 'fix', s: 'Tell it who the reader is: "You are writing for a busy manager." That one line changes the vocabulary, the level of detail and what gets left out.', go: [['you>llm: + audience']] },
      { t: 'Say what good looks like', s: 'Describe what a good answer looks like: "three bullet points, each under 20 words, then one risk." If the format really matters, show a short example. Models copy examples very closely.', go: [['you>llm: + format + example']] },
      { t: 'A useful answer', tag: 'result', s: 'Same model, same document, a much more useful answer. When a prompt works, save it, and test any change against a few real examples before trusting it. Write to the model the way you would brief a new colleague.', go: [['llm>ans: 3 tight bullets + risk']], k: 'Be as specific with the model as you would be with a new colleague.' },
    ],
  },

  'rag-pipeline': {
    title: 'Answering from your own documents',
    nodes: { q: '🙋 Question@0,50', emb: '🧮 Embed@30,50', vdb: '🗄️ Vector index@62,12', llm: '🧠 LLM@62,88', a: '📤 Answer + sources@100,50' },
    steps: [
      { t: 'Ahead of time', s: 'This part happens in advance. Your company\'s documents are cut into chunks of a few paragraphs. Each chunk is turned into a vector (a list of numbers that captures its meaning) and stored in an index.', add: 'vdb', note: { vdb: '40,000 chunks' } },
      { t: 'A question arrives', s: 'A user asks: *What is our refund window?* The question is turned into a vector in the same way, so it can be compared with the chunks.', go: [['q>emb: text'], ['emb>vdb: vector']] },
      { t: 'Find the closest chunks', tag: 'idea', s: 'The index finds the chunks whose vectors are closest to the question\'s, meaning closest in meaning even if the words differ. It returns the top few, here 4, including the refund policy page.', go: [['vdb>llm: top 4 chunks']] },
      { t: 'Answer from them', s: 'The LLM receives the question plus those chunks, with an instruction to answer only from them and say where each fact came from. It replies "30 days, see policy §4". Because it cites a source, a person can check it.', go: [['q>llm: question'], ['llm>a: 30 days, see policy §4']] },
      { t: 'When it goes wrong', tag: 'problem', s: 'If the right chunk was never retrieved, no prompt can save the answer: the model either guesses or says it does not know. So when an answer is bad, look first at what was retrieved, then at the prompt.', go: [['vdb>llm!: wrong chunks']], k: 'Most bad RAG answers are retrieval problems, not model problems.' },
    ],
  },

  'peft-lora-and-qlora': {
    title: 'LoRA: train a small add-on, not the whole model',
    metrics: ['Trainable params', 'GPU memory'],
    nodes: { base: '🧠 Base model (frozen)@10,50', lora: '🧩 LoRA adapter@55,12', data: '📚 Your examples@55,88', out: '📤 Tuned output@100,50' },
    steps: [
      { t: 'Full fine-tuning is heavy', tag: 'problem', s: 'Fully fine-tuning a 7-billion-weight model means updating every weight. That needs several large GPUs, and each tuned version is a full copy of the model, many gigabytes in size.', add: 'base data data-base', m: { 'Trainable params': '!7B', 'GPU memory': '!~110 GB' } },
      { t: 'Freeze the base', tag: 'fix', s: 'LoRA takes a cheaper route. The original weights are frozen and never change. Next to some layers, it adds a pair of tiny matrices, and only those get trained, often well under 1% of the model\'s size.', cut: 'data-base', add: 'lora base-lora', m: { 'Trainable params': '+~20M', 'GPU memory': '24 GB' } },
      { t: 'Train the adapter', s: 'Your examples run through the frozen model as normal. The gradients update only the adapter, which learns a small correction that is added to the base model\'s output. That is why it fits on a single GPU.', go: [['data>lora: gradients'], ['lora>base: small correction']] },
      { t: 'Swap adapters', tag: 'result', s: 'The adapter is a file of a few megabytes. You can keep one per task, such as support replies or legal summaries, and load whichever you need on top of the same base model. QLoRA saves even more memory by storing the frozen base in 4-bit numbers.', go: [['base>out: base + adapter']], k: 'QLoRA goes further by storing the frozen base in 4-bit.' },
    ],
  },

  'tool-calling': {
    title: 'The agent loop: think, call a tool, look, repeat',
    nodes: { u: '🙋 User@0,50', llm: '🧠 Model@40,50', tool: '🔌 Weather API@85,12', mem: '📒 Notes so far@85,88' },
    steps: [
      { t: 'A request it cannot answer alone', s: 'A user asks: *Should I carry an umbrella in Pune tomorrow?* The model has no way of knowing tomorrow\'s weather. Its knowledge stopped when training did, so it needs outside help.', go: [['u>llm: question']] },
      { t: 'It asks for a tool', tag: 'idea', s: 'Instead of guessing, the model replies with a **tool call**: `get_forecast(city="Pune")`. That is only a request. Your code decides whether to run it and then actually runs it.', go: [['llm>tool: get_forecast(Pune)']] },
      { t: 'Result goes back in', s: 'Your code calls the weather API and gets back "80% rain". It adds that result to the conversation as a new message and sends everything back to the model.', go: [['tool>mem: 80% rain'], ['mem>llm: tool result']] },
      { t: 'Decide again', s: 'With the forecast in front of it, the model can answer: "Yes, 80% chance of rain." If it still lacked something, it could ask for another tool and go round the loop again.', go: [['llm>u: Yes, 80% chance of rain']] },
      { t: 'Put limits on the loop', tag: 'result', s: 'Put limits on the loop. Cap how many steps it may take. Check every tool\'s arguments in your code. Ask a person before anything that spends money or deletes data. The model chooses what to do. Your code does it and enforces the rules.', k: 'The model chooses; your code executes and enforces the rules.' },
    ],
  },

  'serving-and-inference': {
    title: 'Serving a model to many users at once',
    metrics: ['Requests / s', 'GPU busy'],
    nodes: { users: '👥 Users@0,50', gw: '🚪 Gateway@33,50', q: '⏳ Batch queue@66,50', gpu: '🖥️ GPU server@100,50' },
    steps: [
      { t: 'One at a time is wasteful', tag: 'problem', s: 'If the GPU handles one request at a time, most of its power sits idle. GPUs are built to do lots of the same maths at once, and a single request barely keeps them busy.', go: [['users>gw'], ['gw>gpu: 1 request']], m: { 'Requests / s': '!4', 'GPU busy': '!20%' } },
      { t: 'Batch requests together', tag: 'fix', s: 'So the server waits a few milliseconds and groups incoming requests into a batch, here 16. The GPU runs them together in roughly the time one would take, which means many more users per GPU.', add: 'q', cut: 'gw-gpu', go: [['users>gw'], ['gw>q: queue'], ['q>gpu: batch of 16']], m: { 'Requests / s': '+48', 'GPU busy': '85%' } },
      { t: 'Stream the reply', s: 'Each reply is sent back token by token as it is generated, instead of all at once at the end. The user sees text start appearing in under a second, even if the full answer takes several more.', go: [['gpu>users: streaming tokens']] },
      { t: 'Scale on queue length', tag: 'result', s: 'Watch how long the queue is. If it keeps growing, users are waiting, so add another GPU server. If it sits empty, remove one to save money. Batching gets more work out of each GPU, and streaming makes it feel fast.', k: 'Batching raises throughput; streaming makes it feel fast.' },
    ],
  },

  'monitoring-and-drift': {
    title: 'The model was fine. Then the world changed.',
    metrics: ['Accuracy'],
    nodes: { live: '📡 Live traffic@0,50', model: '🧠 Model@40,50', mon: '🚨 Drift monitor@80,12', retrain: '🔁 Retrain@80,88' },
    steps: [
      { t: 'Launch day', s: 'On launch day the model does well on live traffic, just as it did in testing. The data coming in looks like the data it was trained on.', go: [['live>model: requests']], m: { Accuracy: '+92%' } },
      { t: 'Inputs shift', tag: 'problem', s: 'Months later, users behave differently: maybe a festival sale, maybe a new app screen. The inputs no longer look like the training data. This is called **drift**, and accuracy quietly slips without anything crashing.', go: [['live>model: new patterns']], m: { Accuracy: '!78%' } },
      { t: 'Watch the inputs', tag: 'idea', s: 'You often learn the true answers late. Whether a loan was repaid might take months. So you watch what you can see now: compare today\'s inputs and the mix of predictions with what they looked like in training. A big shift raises an alert.', go: [['model>mon: stats'], ['mon>retrain!: alert']] },
      { t: 'Retrain on fresh data', tag: 'fix', s: 'Retrain on recent data. Before switching, check that the new model beats the current one on a fresh test set, then roll it out carefully. A deployed model starts going out of date the day it ships, so plan for this from the start.', go: [['retrain>model: new version']], m: { Accuracy: '+91%' }, k: 'A deployed model starts going stale the day it ships.' },
    ],
  },

  'rl-foundations': {
    title: 'Learning by trial and reward',
    metrics: ['Total reward'],
    nodes: { agent: '🤖 Agent@0,50', env: '🌍 Game@60,50', r: '🏆 Reward@100,12' },
    steps: [
      { t: 'No answers given', s: 'In reinforcement learning, nobody tells the agent the right move. It tries something, and the world tells it how that went. That is how you would learn a new video game without reading the manual.', add: 'agent env', m: { 'Total reward': '0' } },
      { t: 'Act', s: 'The agent looks at the current state, such as where it is on the level, and picks an action: move left.', go: [['agent>env: move left']] },
      { t: 'Get a reward', s: 'The game responds with a new state and a reward: -10 for falling off the edge, +1 for grabbing a coin. The agent remembers that moving left here went badly.', go: [['env>r: -10'], ['r>agent!: fell off']], m: { 'Total reward': '!-10' } },
      { t: 'Explore and improve', tag: 'result', s: 'Over many games, the agent learns which actions lead to the most reward overall, not just right now. Sometimes it has to try moves it is unsure of (explore), and sometimes use what already works (exploit). Getting that balance right is the hard part.', go: [['agent>env: jump'], ['env>r: +1'], ['r>agent: coin']], m: { 'Total reward': '+42' }, k: 'Balance trying new moves (explore) with using what already works (exploit).' },
    ],
  },

  'rlhf-and-preference-tuning': {
    title: 'How human preferences shape an assistant',
    nodes: { m: '🧠 Model@0,50', pair: '📄 Two answers@33,12', human: '👩 Rater@33,88', rm: '⚖️ Reward model@66,50', tuned: '🤖 Tuned assistant@100,50' },
    steps: [
      { t: 'Two answers, one prompt', s: 'After pretraining, the model can write fluent text but is not yet a helpful assistant. To improve it, the model writes two different answers, A and B, to the same prompt.', go: [['m>pair: A and B']] },
      { t: 'A person picks', s: 'A person reads both and picks the one that is more helpful, honest and safe. Comparing two answers is much easier than scoring one from scratch, so this is repeated many thousands of times.', go: [['pair>human: compare'], ['human>rm: B is better']] },
      { t: 'Learn the taste', tag: 'idea', s: 'A separate **reward model** is trained on all those choices. It learns to predict which answer people would prefer, so it can score new answers without a person in the loop.', note: { rm: 'scores answers' } },
      { t: 'Tune toward it', tag: 'result', s: 'The assistant is then tuned to write answers the reward model scores highly, while being held close to the original so it does not learn odd tricks to game the score. DPO does a similar job straight from the pairs, without a separate reward model.', go: [['rm>tuned: higher score'], ['m>tuned: tuned']], k: 'Pretraining gives knowledge; preference tuning gives manners.' },
    ],
  },
};
