import { Module } from '../../core/models/content.models';

export const deepLearningModule: Module = {
  slug: 'deep-learning',
  title: 'Deep Learning',
  short: 'Deep Learning',
  stage: 6,
  level: 'intermediate',
  tagline: 'Neural networks from the perceptron up: layers, activations, backpropagation and training.',
  description:
    'Deep learning is the same supervised setup as classical ML with a much more flexible model ' +
    'class and gradient descent doing the work. This stage builds the network from its smallest ' +
    'part and covers the practical decisions: activation, optimiser, batch size, regularisation, ' +
    'that determine whether training works.',
  topics: [
    {
      slug: 'neural-network-basics',
      title: 'From perceptron to network',
      module: 'deep-learning',
      level: 'intermediate',
      minutes: 10,
      summary: 'A neuron, a layer, a forward pass, and why more layers let a network represent more.',
      why: 'Every design that comes later, transformers included, is built from this one part. Once you understand the forward pass, the rest becomes reading, not memorising.',
      prerequisites: ['vectors-and-matrices', 'calculus-and-gradients', 'ml-fundamentals'],
      outcomes: [
        'Work out a forward pass by hand for a small network',
        'Explain why a network without activations is just linear regression',
        'Count the parameters in a given network',
      ],
      tags: ['neural networks', 'perceptron', 'forward pass'],
      blocks: [
        {
          kind: 'text',
          body: 'A neuron takes its inputs, multiplies each by a weight, adds them up with a bias, and passes the result through a non-linear function. A layer is many neurons that share the same inputs. A network is layers joined together, each one feeding the next.',
        },
        {
          kind: 'text',
          body: 'A single neuron is not clever on its own. It is basically a weighted vote followed by a squash. The power comes from stacking them. The first layer picks up simple combinations of the inputs, the next layer combines those, and so on. With enough layers and enough data, the network can learn patterns that nobody could write down as rules.',
        },
        { kind: 'visual', id: 'perceptron', caption: 'One neuron: inputs, weights, bias and activation.' },
        {
          kind: 'math',
          expr: 'h = σ(W·x + b)',
          note: 'For a layer with 128 inputs and 64 units, W is 64x128 and b has 64 values, giving 8,256 parameters.',
        },
        {
          kind: 'note',
          tone: 'info',
          title: 'Why the non-linear step is not optional',
          body: 'Join two linear layers and you just get another linear function, so stacking layers without activations adds parameters but no extra power. The activation is what lets a network draw curved boundaries between classes.',
        },
        { kind: 'visual', id: 'neural-net', caption: 'A small network. Hover over a layer to see its shape and parameter count.' },
        {
          kind: 'text',
          body: 'Count the parameters and you see where the size of a network comes from: every connection between two layers is one weight. That is also why training needs so much data. Each weight is a number the network has to learn, and with too few examples there are many ways to fit them that work on the training set but not in real use.',
        },
        {
          kind: 'code',
          lang: 'python',
          caption: 'A forward pass in plain NumPy',
          code: `import numpy as np

rng = np.random.default_rng(0)

x = rng.normal(size=(8, 4))            # batch of 8, four features
W1, b1 = rng.normal(size=(4, 16)) * 0.5, np.zeros(16)
W2, b2 = rng.normal(size=(16, 1)) * 0.5, np.zeros(1)


def relu(z):
    return np.maximum(0, z)


def sigmoid(z):
    return 1 / (1 + np.exp(-z))


hidden = relu(x @ W1 + b1)             # (8, 16)
logits = hidden @ W2 + b2              # (8, 1)
probs = sigmoid(logits)

print(hidden.shape, probs.round(3).ravel()[:4])`,
        },
        {
          kind: 'quiz',
          quiz: {
            id: 'dl-1',
            prompt: 'A network has layers 784 → 128 → 10, all fully connected with biases. How many parameters?',
            options: ['101,770', '100,480', '8,970', '79,360'],
            answer: 0,
            explanation:
              '(784x128 + 128) + (128x10 + 10) = 100,480 + 1,290 = 101,770. Doing this sum quickly is how you sanity-check how much memory a model needs.',
          },
        },
      ],
      resources: [
        { label: '3Blue1Brown, Neural Networks', url: 'https://www.3blue1brown.com/topics/neural-networks', kind: 'video' },
        { label: 'PyTorch nn.Module guide', url: 'https://docs.pytorch.org/tutorials/beginner/basics/buildmodel_tutorial.html', kind: 'docs' },
      ],
      related: ['activation-functions', 'backpropagation'],
    },
    {
      slug: 'activation-functions',
      title: 'Activation functions',
      module: 'deep-learning',
      level: 'intermediate',
      minutes: 7,
      summary: 'Sigmoid, tanh, ReLU, Leaky ReLU, GELU and softmax, and what each does to the gradient.',
      why: 'The activation you choose decides whether gradients survive the trip back through a deep network. It is the difference between a model that trains and one that gets stuck at the accuracy of random guessing.',
      prerequisites: ['neural-network-basics'],
      outcomes: [
        'Pick an activation for hidden layers, and give a reason',
        'Explain the vanishing gradient problem with real numbers',
        'Use softmax and sigmoid correctly at the output',
      ],
      tags: ['activations', 'relu', 'gelu', 'softmax'],
      blocks: [
        {
          kind: 'text',
          body: 'Without activation functions, a neural network could only ever draw straight lines, however many layers it had. The activation is the small bend applied after each layer that lets the network model curves, thresholds and interactions. Which bend you choose affects how well gradients flow back through the network, and so whether deep layers learn at all.',
        },
        { kind: 'visual', id: 'activations', caption: 'Pick a function to see its curve and its derivative.' },
        {
          kind: 'table',
          head: ['Function', 'Range', 'Problem', 'Use for'],
          rows: [
            ['Sigmoid', '(0, 1)', 'Flattens out, so the gradient is almost 0 at both ends', 'Binary output layer only'],
            ['Tanh', '(-1, 1)', 'Saturates, but zero-centred', 'Older RNNs; gates'],
            ['ReLU', '[0, ∞)', 'Dead units, because the gradient is exactly 0 below zero', 'Default hidden activation'],
            ['Leaky ReLU', '(-∞, ∞)', 'One more hyperparameter', 'When ReLU units die'],
            ['GELU', '(-∞, ∞)', 'Slightly costlier', 'Transformers. The modern default'],
            ['Softmax', '(0, 1), sums to 1', 'Not for hidden layers', 'Multi-class output layer'],
          ],
        },
        { kind: 'heading', text: 'Vanishing gradients, concretely' },
        {
          kind: 'text',
          body: 'The derivative of sigmoid is at most 0.25. Backpropagation multiplies these derivatives layer after layer, so ten sigmoid layers shrink the gradient to at most 0.25¹⁰ ≈ 0.000001. The early layers get almost nothing and stop learning. ReLU has a derivative of 1 for positive inputs, so the signal passes through without shrinking, and that is the main reason deep networks became trainable.',
        },
        {
          kind: 'code',
          lang: 'python',
          caption: 'Softmax with the trick that keeps the numbers stable',
          code: `import numpy as np


def softmax(logits: np.ndarray) -> np.ndarray:
    # Subtracting the max changes nothing mathematically and prevents
    # exp() from overflowing on large logits.
    shifted = logits - logits.max(axis=-1, keepdims=True)
    exp = np.exp(shifted)
    return exp / exp.sum(axis=-1, keepdims=True)


print(softmax(np.array([2.0, 1.0, 0.1])).round(3))   # [0.659 0.242 0.099]
print(softmax(np.array([1000.0, 999.0])).round(3))   # [0.731 0.269]. No overflow`,
        },
        {
          kind: 'note',
          tone: 'warn',
          title: 'Do not apply softmax twice',
          body: 'PyTorch\'s `CrossEntropyLoss` expects raw scores (logits) and applies log-softmax itself. Passing it softmax output is a common bug: training still runs, but it learns slowly and ends up with a worse model.',
        },
        {
          kind: 'quiz',
          quiz: {
            id: 'act-1',
            prompt: 'Your deep network’s early layers barely change during training. Most likely cause?',
            options: [
              'Too much data',
              'Sigmoid activations in the hidden layers making the gradients vanish',
              'The batch size is too big',
              'Missing bias terms',
            ],
            answer: 1,
            explanation:
              'Activations that flatten out multiply small derivatives through every layer until nothing reaches the early ones. ReLU or GELU, plus normalisation and residual connections, is the standard fix.',
          },
        },
      ],
      resources: [
        { label: 'PyTorch activation functions', url: 'https://docs.pytorch.org/docs/stable/nn.html#non-linear-activations-weighted-sum-nonlinearity', kind: 'docs' },
        { label: 'Gaussian Error Linear Units (GELU) paper', url: 'https://arxiv.org/abs/1606.08415', kind: 'paper' },
      ],
      related: ['backpropagation', 'transformer-architecture'],
    },
    {
      slug: 'backpropagation',
      title: 'Backpropagation',
      module: 'deep-learning',
      level: 'advanced',
      minutes: 11,
      summary: 'The chain rule run backwards through the network, and how it works out which weights are to blame.',
      why: 'Backpropagation is the algorithm that makes training deep models possible. Without understanding it, you are guessing at the cause of every training failure.',
      prerequisites: ['calculus-and-gradients', 'activation-functions'],
      outcomes: [
        'Explain the forward and backward passes as one trip through the same graph',
        'Work out the gradient for a two-layer network',
        'Diagnose exploding and vanishing gradients',
      ],
      tags: ['backpropagation', 'gradients', 'autograd'],
      blocks: [
        { kind: 'flow', id: 'backpropagation' },

        {
          kind: 'text',
          body: 'Training a network means answering one question for every weight in it: if I nudge this weight a little, does the loss go up or down, and by how much? With millions of weights, working that out separately for each one is hopeless. Backpropagation gets all of them in one backward pass, for about the cost of one forward pass.',
        },
        {
          kind: 'text',
          body: 'The trick is the chain rule. A network is a chain of functions, and the derivative of a chain is the product of the derivatives of its parts. So if you know how the loss changes when a layer\'s output changes, and how that output changes when its input changes, you can multiply the two and keep going backwards. Each layer receives the gradient from the layer above, uses it to work out the gradient for its own weights, and passes an adjusted version further back.',
        },
        {
          kind: 'math',
          expr: '∂L/∂w = (∂L/∂y) · (∂y/∂z) · (∂z/∂w)',
          note: 'Loss to output, output to the value before activation, and that value to the weight. Every layer is the same three-step product, which is why one algorithm works for any depth.',
        },
        {
          kind: 'heading',
          text: 'Why the forward pass has to be remembered',
        },
        {
          kind: 'text',
          body: 'Those local derivatives usually depend on the values the layer saw on the way forward. The gradient through a ReLU, for example, is 1 where the input was positive and 0 where it was not, so you cannot work it out without knowing the input. That is why training needs much more memory than running a model: every in-between value is kept until the backward pass uses it. It is also why batch size is the first thing to cut when training runs out of memory.',
        },
        {
          kind: 'heading',
          text: 'Where it goes wrong',
        },
        {
          kind: 'text',
          body: 'Because the gradient is a *product* of many numbers, long chains behave badly. If the numbers are mostly below one, the product shrinks towards zero and the early layers stop learning. This is the **vanishing gradient**. If they are above one, it blows up and training ends in NaN. Nearly every design trick you will meet exists to manage this: ReLU instead of sigmoid, residual connections, normalisation layers, careful starting weights and gradient clipping.',
        },
        {
          kind: 'note',
          tone: 'info',
          title: 'You will not implement this',
          body: 'Every framework records the operations as the forward pass runs and walks them backwards when you call `loss.backward()`. It is still worth understanding how it works, for debugging: when a loss turns into NaN, when a layer never updates, or when a detached tensor quietly breaks the chain, the fix only makes sense if you know what the backward pass is doing.',
        },
        {
          kind: 'steps',
          items: [
            { title: 'Forward pass', body: 'Work out the prediction, keeping every in-between value. Those saved values are what make backprop cheap, and what make activations take up memory.' },
            { title: 'Loss', body: 'Boil the prediction and the target down to a single number.' },
            { title: 'Backward pass', body: 'Walk back through the graph, multiplying each local derivative by the gradient coming in. That is the chain rule, applied once at each step.' },
            { title: 'Update', body: 'The optimiser moves each parameter against its gradient. Then reset the gradients to zero, or the next batch adds on top of them.' },
          ],
        },
        {
          kind: 'code',
          lang: 'python',
          caption: 'Backprop by hand for one linear layer, with a sigmoid and BCE loss',
          code: `import numpy as np

x = np.array([[1.0, 2.0]])      # one example, two features
y = np.array([[1.0]])
W = np.array([[0.3], [-0.1]])
b = np.array([[0.0]])

# Forward
z = x @ W + b
p = 1 / (1 + np.exp(-z))
loss = -(y * np.log(p) + (1 - y) * np.log(1 - p)).mean()

# Backward. For sigmoid + binary cross-entropy the two derivatives
# collapse into (p - y), which is why this pairing is standard.
dz = p - y                      # (1, 1)
dW = x.T @ dz                   # (2, 1)
db = dz

print(round(float(loss), 4), dW.ravel().round(4))   # 0.4741 [-0.3814 -0.7629]`,
        },
        { kind: 'heading', text: 'Two failure modes' },
        {
          kind: 'visual',
          id: 'backprop',
          caption: 'Forward to the loss, then back along the same graph in reverse.',
        },
        {
          kind: 'table',
          head: ['Symptom', 'Cause', 'Fix'],
          rows: [
            ['Loss stuck, early layers frozen', 'Vanishing gradients', 'ReLU or GELU, residual connections, normalisation, and better starting weights'],
            ['Loss spikes to NaN', 'Exploding gradients', 'Gradient clipping, a lower learning rate, and checking for division by zero'],
          ],
        },
        {
          kind: 'note',
          tone: 'tip',
          title: 'Residual connections are a fast lane for the gradient',
          body: 'A skip connection `y = x + f(x)` gives the gradient a path that goes straight through without being multiplied. That is why networks with hundreds of layers, and every transformer, can be trained at all.',
        },
        {
          kind: 'quiz',
          quiz: {
            id: 'bp-1',
            prompt: 'Why must gradients be zeroed between batches in PyTorch?',
            options: [
              'To free GPU memory',
              'Because `.backward()` adds into `.grad` instead of replacing it',
              'To reshuffle the data',
              'It is only needed when you use Adam',
            ],
            answer: 1,
            explanation:
              'The adding up is on purpose: it lets you build up gradients over several small batches. But forgetting `optimizer.zero_grad()` quietly adds together the gradients from every batch so far, and training gets worse with no error message.',
          },
        },
      ],
      resources: [
        { label: 'PyTorch autograd mechanics', url: 'https://docs.pytorch.org/docs/stable/notes/autograd.html', kind: 'docs' },
        { label: 'Karpathy, micrograd', url: 'https://github.com/karpathy/micrograd', kind: 'repo' },
      ],
      related: ['optimisers-and-schedules', 'neural-network-basics'],
    },
    {
      slug: 'optimisers-and-schedules',
      title: 'Optimisers, learning rates and batch size',
      module: 'deep-learning',
      level: 'intermediate',
      minutes: 9,
      summary: 'SGD, momentum, Adam and AdamW, plus the choices about schedules and batch size around them.',
      why: 'These are the settings you will actually adjust. The learning rate is the single most important setting in deep learning, and batch size directly affects it.',
      prerequisites: ['backpropagation'],
      outcomes: [
        'Choose an optimiser and a starting learning rate sensibly',
        'Explain momentum and adaptive learning rates in one sentence each',
        'Reason about the batch-size/learning-rate relationship',
      ],
      tags: ['optimisers', 'adam', 'learning rate', 'batch size'],
      blocks: [
        {
          kind: 'text',
          body: 'Gradient descent tells you which direction to step in. An optimiser decides how big each step is and how it changes over time. Plain gradient descent uses one fixed step size for every weight, which is slow and fragile on deep networks. Modern optimisers keep a running memory of past gradients and use it to take smoother, better-sized steps.',
        },
        {
          kind: 'table',
          head: ['Optimiser', 'Idea', 'In practice'],
          rows: [
            ['SGD', 'Step against the gradient', 'Needs tuning, but can generalise best on vision tasks'],
            ['SGD + momentum', 'Builds up speed in a steady direction to smooth out noise', 'Strong default for CNNs'],
            ['RMSProp', 'Each parameter gets its own step size, based on how big its recent gradients were', 'Largely superseded'],
            ['Adam', 'Momentum plus per-parameter scaling', 'Works well straight away, and is the usual first choice'],
            ['AdamW', 'Adam with decoupled weight decay', 'Standard for transformers'],
          ],
        },
        {
          kind: 'text',
          body: 'Sensible starting points: **3e-4** for Adam on a network trained from scratch, **1e-5 to 5e-5** when fine-tuning a pretrained transformer, and **0.1** for SGD with momentum on a CNN. Then change it by factors of 3, not by 10%.',
        },
        {
          kind: 'text',
          body: 'If you only remember one row, make it Adam (or AdamW). It works well across most problems with little tuning, which is why it is the default almost everywhere. SGD with momentum takes more effort to tune, but on some vision tasks it still ends up with models that do slightly better on new data.',
        },
        { kind: 'heading', text: 'Schedules' },
        {
          kind: 'list',
          items: [
            '**Warmup**: start small and increase over the first few hundred steps, so early unreliable gradients do not wreck the starting weights. Essential for transformers.',
            '**Cosine decay**: smoothly lower the rate to near zero. The usual modern default.',
            '**Step decay**: cut it by 10x at set points. Simple, and still works.',
            '**Reduce on plateau**: lower it when validation stops improving. Good when you cannot predict how long the run will be.',
          ],
        },
        {
          kind: 'code',
          lang: 'python',
          caption: 'A standard PyTorch training loop',
          code: `import torch
from torch import nn

model = nn.Sequential(nn.Linear(20, 64), nn.GELU(), nn.Linear(64, 1))
optimiser = torch.optim.AdamW(model.parameters(), lr=3e-4, weight_decay=0.01)
scheduler = torch.optim.lr_scheduler.CosineAnnealingLR(optimiser, T_max=epochs)
loss_fn = nn.BCEWithLogitsLoss()

for epoch in range(epochs):
    model.train()
    for xb, yb in train_loader:
        optimiser.zero_grad()
        loss = loss_fn(model(xb), yb)
        loss.backward()
        torch.nn.utils.clip_grad_norm_(model.parameters(), 1.0)
        optimiser.step()
    scheduler.step()`,
        },
        {
          kind: 'note',
          tone: 'info',
          title: 'Batch size and learning rate go together',
          body: 'A bigger batch gives a less noisy estimate of the gradient, so it can handle, and usually needs, a bigger learning rate. The common rule of thumb is to raise the learning rate in proportion to the batch size, with warmup. Batch size is also about memory: gradient accumulation lets a small GPU act as if it had a big batch.',
        },
        {
          kind: 'quiz',
          quiz: {
            id: 'opt-1',
            prompt: 'You move from batch size 32 to 256 and training gets worse. Most likely fix?',
            options: [
              'Revert: large batches never work',
              'Raise the learning rate (roughly in proportion) and add warmup',
              'Add more layers',
              'Remove weight decay',
            ],
            answer: 1,
            explanation:
              'With 8x fewer updates per epoch at the same learning rate, the model only moves a fraction as far. Raising the rate, with a short warmup, brings back the progress per epoch.',
          },
        },
      ],
      resources: [
        { label: 'PyTorch optim documentation', url: 'https://docs.pytorch.org/docs/stable/optim.html', kind: 'docs' },
        { label: 'Decoupled Weight Decay Regularization (AdamW)', url: 'https://arxiv.org/abs/1711.05101', kind: 'paper' },
      ],
      related: ['regularising-deep-networks', 'calculus-and-gradients'],
    },
    {
      slug: 'regularising-deep-networks',
      title: 'Dropout, normalisation and early stopping',
      module: 'deep-learning',
      level: 'intermediate',
      minutes: 8,
      summary: 'The techniques that stop a powerful model from memorising its training data.',
      why: 'Deep networks have enough parameters to memorise the data outright. Regularisation is what turns that capacity into the ability to handle new data.',
      prerequisites: ['optimisers-and-schedules', 'overfitting-and-regularisation'],
      outcomes: [
        'Use dropout in the right places, at the right rate',
        'Explain batch and layer normalisation, and where each one belongs',
        'Set up early stopping based on a validation score',
      ],
      tags: ['dropout', 'batch norm', 'layer norm', 'regularisation'],
      blocks: [
        {
          kind: 'text',
          body: 'Deep networks have so many weights that they can memorise almost any training set. Regularisation is the name for the tricks that stop them doing that and push them to learn patterns that carry over to new data. You know you need it when training loss keeps falling while validation loss stops falling and starts to rise.',
        },
        {
          kind: 'visual',
          id: 'training-curve',
          caption: 'Watch validation loss turn back up while training loss keeps falling.',
        },
        {
          kind: 'text',
          body: 'Read the curve as a story. At first both lines fall together, because the network is learning real patterns. Then they part: training loss keeps dropping while validation loss turns back up. From that point on, the network is learning details that only exist in the training set. The best moment to stop is where the validation curve is lowest.',
        },
        {
          kind: 'text',
          body: '**Dropout** switches off a random share of activations during training, so the network cannot rely on any single unit and has to spread what it learns. It is turned off when making predictions, which is what `model.eval()` does. Forgetting it is a classic cause of unsteady predictions.',
        },
        {
          kind: 'table',
          head: ['Technique', 'What it does', 'Notes'],
          rows: [
            ['Dropout', 'Randomly zeroes activations', 'Usually 0.1–0.3, and rarely used together with batch norm in CNNs'],
            ['Batch normalisation', 'Normalises each feature across the batch', 'Batch-size dependent; standard in CNNs'],
            ['Layer normalisation', 'Normalises across features per example', 'Batch independent; standard in transformers'],
            ['Weight decay', 'Penalises large weights', 'Use AdamW so it is applied correctly'],
            ['Early stopping', 'Stops when validation stops improving', 'Cheapest regulariser there is'],
            ['Data augmentation', 'Expands the effective dataset', 'Often the most valuable option of all'],
          ],
        },
        {
          kind: 'code',
          lang: 'python',
          caption: 'Early stopping that keeps the best weights',
          code: `import copy

best_loss, best_state, patience, waited = float("inf"), None, 5, 0

for epoch in range(200):
    train_one_epoch(model, train_loader)
    val_loss = evaluate(model, val_loader)

    if val_loss < best_loss - 1e-4:
        best_loss, best_state, waited = val_loss, copy.deepcopy(model.state_dict()), 0
    else:
        waited += 1
        if waited >= patience:
            print(f"stopped at epoch {epoch}, best val loss {best_loss:.4f}")
            break

model.load_state_dict(best_state)`,
        },
        {
          kind: 'note',
          tone: 'warn',
          title: 'model.eval() and torch.no_grad()',
          body: 'The first one turns dropout off and makes batch norm use its saved averages. The second stops building a graph you will not use. Missing the first gives noisy, worse predictions. Missing the second just wastes memory.',
        },
        {
          kind: 'quiz',
          quiz: {
            id: 'reg-2',
            prompt: 'Why do transformers use layer normalisation rather than batch normalisation?',
            options: [
              'It is faster to compute',
              'It normalises each example on its own, so it does not depend on batch size and works with sequences of different lengths',
              'It needs fewer parameters',
              'Batch norm cannot run on GPUs',
            ],
            answer: 1,
            explanation:
              'Averages over the batch are unreliable when batches are small, and awkward when sequences are padded to different lengths. Layer norm normalises across the features of each token, so it behaves the same at batch size 1 and at 1,024.',
          },
        },
      ],
      resources: [
        { label: 'Dropout paper', url: 'https://jmlr.org/papers/v15/srivastava14a.html', kind: 'paper' },
        { label: 'Layer Normalization paper', url: 'https://arxiv.org/abs/1607.06450', kind: 'paper' },
      ],
      related: ['pytorch-and-frameworks', 'overfitting-and-regularisation'],
    },
    {
      slug: 'pytorch-and-frameworks',
      title: 'PyTorch, TensorFlow, and which framework to use',
      module: 'deep-learning',
      level: 'intermediate',
      minutes: 10,
      summary: 'What each framework is good at, and the parts of the wider toolkit you will actually import.',
      why: 'Research and most open model releases use PyTorch, while a lot of production systems use TensorFlow. Knowing the shape of both keeps you employable and lets you read any codebase.',
      prerequisites: ['neural-network-basics'],
      outcomes: [
        'Write a small model and training loop in PyTorch',
        'Explain eager vs graph execution',
        'Know which library to use beyond the core framework',
      ],
      tags: ['pytorch', 'tensorflow', 'keras', 'frameworks'],
      blocks: [

        {
          kind: 'text',
          body: 'A deep learning framework exists to do three things you would otherwise have to write yourself: run tensor maths on a GPU, work out gradients automatically, and provide the layers and optimisers everyone needs. Everything else it offers is convenience on top of those three.',
        },
        {
          kind: 'text',
          body: 'The idea that makes it work is the **computation graph**. As your forward pass runs, the framework records every operation and what it was applied to. Calling `.backward()` walks that record in reverse, applying the chain rule at each step, and leaves a gradient on every tensor that asked for one. You never write a derivative. You write the forward calculation, and the graph gives you the backward one.',
        },
        {
          kind: 'heading',
          text: 'The four parts of every training loop',
        },
        {
          kind: 'text',
          body: 'A **Dataset** says how to fetch and prepare one example. A **DataLoader** groups examples into batches, shuffles them, and loads them in parallel. A **Module** holds the parameters and defines the forward pass. An **optimiser** holds the update rule. The loop that ties them together (reset the gradients, forward, work out the loss, backward, step) is the same five lines in almost every project, which is why higher-level wrappers exist to write it for you.',
        },
        {
          kind: 'note',
          tone: 'warn',
          title: 'Zero the gradients',
          body: 'By default gradients are added up rather than replaced. Forget `optimizer.zero_grad()` and every step uses the total of all gradients so far: training seems to run but the model never settles, and no error appears. This is the most common silent bug in PyTorch code.',
        },
        {
          kind: 'heading',
          text: 'Which one to learn',
        },
        {
          kind: 'text',
          body: 'PyTorch leads in research and has mostly won in industry too, so if you learn one, learn PyTorch. JAX is strong where function transformations and large TPU setups matter. TensorFlow is still in many existing deployments. The ideas carry over almost completely between them, so the choice matters much less than it looks from outside. In practice a lot of applied work now happens one level up, in libraries like Hugging Face Transformers, where you rarely write a training loop at all.',
        },
        {
          kind: 'table',
          head: ['', 'PyTorch', 'TensorFlow / Keras'],
          rows: [
            ['Style', 'Eager Python, define-by-run', 'Keras layers; graph via tf.function'],
            ['Debugging', 'Plain Python breakpoints', 'Harder inside compiled graphs'],
            ['Research share', 'Dominant', 'Smaller'],
            ['Mobile / edge', 'ExecuTorch, growing', 'TFLite, mature'],
            ['Serving', 'TorchServe, vLLM, custom', 'TF Serving, mature'],
            ['Learning curve', 'More explicit', 'Quicker to get a first model working, thanks to Keras'],
          ],
        },
        {
          kind: 'code',
          lang: 'python',
          caption: 'The idiomatic PyTorch model',
          code: `import torch
from torch import nn
from torch.utils.data import DataLoader, TensorDataset


class Classifier(nn.Module):
    def __init__(self, n_features: int, hidden: int = 64):
        super().__init__()
        self.net = nn.Sequential(
            nn.Linear(n_features, hidden),
            nn.GELU(),
            nn.Dropout(0.2),
            nn.Linear(hidden, 1),
        )

    def forward(self, x: torch.Tensor) -> torch.Tensor:
        return self.net(x)          # logits, not probabilities


device = "cuda" if torch.cuda.is_available() else "cpu"
model = Classifier(n_features=20).to(device)

loader = DataLoader(TensorDataset(X, y), batch_size=64, shuffle=True)`,
        },
        {
          kind: 'list',
          items: [
            '**Hugging Face Transformers**: pretrained models and tokenizers. The usual starting point for anything involving language, or images with language.',
            '**Datasets**: streaming, memory-mapped dataset loading.',
            '**Accelerate / DeepSpeed**: training on several GPUs and with mixed precision, without rewriting the loop.',
            '**PyTorch Lightning**: removes the repetitive training-loop code. Useful once writing the loop is a distraction rather than a lesson.',
            '**ONNX**: a portable file format for when the training and serving tools are different.',
          ],
        },
        {
          kind: 'quiz',
          quiz: {
            id: 'fw-1',
            prompt: 'A new research paper releases weights. Which framework will they almost certainly be in?',
            options: ['TensorFlow', 'PyTorch', 'JAX only', 'MXNet'],
            answer: 1,
            explanation:
              'PyTorch dominates published research and the models hosted on Hugging Face. JAX shows up in some big-lab work, and you can convert between them, but PyTorch is the default assumption.',
          },
        },
      ],
      resources: [
        { label: 'PyTorch learn-the-basics tutorial', url: 'https://docs.pytorch.org/tutorials/beginner/basics/intro.html', kind: 'docs' },
        { label: 'Keras developer guides', url: 'https://keras.io/guides/', kind: 'docs' },
        { label: 'Hugging Face Transformers docs', url: 'https://huggingface.co/docs/transformers/index', kind: 'docs' },
      ],
      related: ['transfer-learning-and-vits', 'serving-and-inference'],
    },
    {
      slug: 'autoencoders-and-self-supervision',
      title: 'Autoencoders and self-supervised learning',
      module: 'deep-learning',
      level: 'advanced',
      minutes: 12,
      summary:
        'Learning useful representations with no labels at all: compression, denoising and contrastive training, and why this is how every modern foundation model is pretrained.',
      why: 'Labels are the expensive part of machine learning, while raw data is almost free. Self-supervision is the trick that turns unlabelled data into a supervised problem: hide part of the input and ask the model to fill it back in. It is the reason models can be pretrained on the open internet at all.',
      prerequisites: ['neural-network-basics', 'backpropagation'],
      outcomes: [
        'Explain an autoencoder as a learned, non-linear version of PCA',
        'Say what the bottleneck is for, and what happens without one',
        'Tell apart denoising, variational and masked training goals',
        'Describe a contrastive training goal and why negative examples matter',
        'Connect all of this to how language and vision models are really pretrained',
      ],
      tags: ['autoencoder', 'self-supervised', 'contrastive learning', 'representation learning'],
      blocks: [
        {
          kind: 'text',
          body: 'An **autoencoder** is a network trained to output its own input. An encoder squeezes the input into a small code, a decoder expands it back, and the loss is how badly the rebuild matches. The output itself is worthless. The point is the code in the middle, which has to keep whatever matters and throw away the rest.',
        },
        {
          kind: 'visual',
          id: 'autoencoder',
          caption: 'Everything has to pass through a code with only two numbers, so copying is impossible.',
        },
        {
          kind: 'note',
          tone: 'info',
          title: 'It is PCA without the straight lines',
          body: 'An autoencoder with one linear layer and squared-error loss finds the same directions as PCA. Add non-linear activations and more layers, and it can follow curved shapes in the data that no straight-line projection can. That is the whole idea: the same goal, with a much richer set of functions.',
        },
        {
          kind: 'text',
          body: 'The **bottleneck** is what forces it to learn. Give the code as many dimensions as the input and the network can simply copy the input through and rebuild it perfectly, while understanding nothing. The limit is the teacher: with too few dimensions to copy, it has to compress.',
        },
        { kind: 'heading', text: 'Useful variants' },
        {
          kind: 'table',
          head: ['Variant', 'What changes', 'What you get'],
          rows: [
            ['Denoising', 'Damage the input, then rebuild the clean original', 'Sturdy features, and it cannot cheat by copying'],
            ['Sparse', 'Penalise having many units switched on in the code', 'Parts-based, more interpretable features'],
            ['Variational (VAE)', 'Encode a range of possible values, then sample from it', 'A smooth hidden space you can generate new examples from'],
            ['Masked', 'Hide patches or tokens, then predict them', 'The training goal behind BERT and modern vision models'],
          ],
        },
        {
          kind: 'text',
          body: 'A plain autoencoder learns to rebuild its input. A **VAE** learns a hidden space you can move around in. Because it encodes a range of values instead of a single point, and pulls that range towards a standard normal shape, nearby points turn into believable outputs. So you can sample brand new data, not just compress existing data.',
        },
        { kind: 'heading', text: 'Contrastive learning' },
        {
          kind: 'text',
          body: 'Rebuilding the input wastes effort on details nobody cares about, like exact pixel values and background texture. **Contrastive** training skips that. Take an image, make two altered copies of it, and train so those two land close together in embedding space while other images land far away. The model never rebuilds anything. It only learns what counts as \'the same thing\'.',
        },
        {
          kind: 'note',
          tone: 'tip',
          title: 'The negative examples are the hard part',
          body: 'With only matching pairs, a model that maps every input to the same fixed vector wins, and the embeddings collapse into one point. Negative examples prevent that, which is why contrastive methods used to need very large batches. Later methods (BYOL, DINO) avoid the collapse through their design instead, using a slowly updated copy of the network as a target.',
        },
        {
          kind: 'text',
          body: 'CLIP uses the same idea across images and text: pull an image and its caption together, and push mismatched pairs apart. That one training goal is what lets you search images using text.',
        },
        { kind: 'heading', text: 'Why this underpins everything later' },
        {
          kind: 'list',
          items: [
            '**Language models** are trained by hiding words or predicting the next token: self-supervision on raw text, with no human labelling anywhere.',
            '**Vision transformers** are pretrained by hiding patches, which is exactly the autoencoder idea at huge scale.',
            '**Embedding models** used for RAG are trained contrastively, on pairs of texts that should end up near each other.',
          ],
        },
        {
          kind: 'text',
          body: 'So the \'foundation model\' idea is not a new kind of network. It is this: pretrain with self-supervision on a huge unlabelled collection, then adapt with a small labelled set. The stages on transformers, language models and fine-tuning all build on the training goals described here.',
        },
        {
          kind: 'quiz',
          quiz: {
            id: 'ae-1',
            prompt: 'Your autoencoder reconstructs its input almost perfectly, but the codes are useless for any downstream task. What is wrong?',
            options: [
              'The learning rate is too low',
              'The bottleneck is too wide, so it learned to copy instead of compress',
              'It needs more training epochs',
              'The reconstruction loss is the wrong choice',
            ],
            answer: 1,
            explanation:
              'Perfect rebuilding with useless features is the classic sign of a code big enough to pass the input straight through. Without a limit that makes copying impossible, copying is the easiest answer and nothing is learned.',
          },
        },
        {
          kind: 'quiz',
          quiz: {
            id: 'ssl-1',
            prompt: 'Why do contrastive methods need negative examples?',
            options: [
              'To balance the classes within the batch',
              'To stop every input collapsing into the same embedding',
              'To provide labels for the later task',
              'To speed up convergence',
            ],
            answer: 1,
            explanation:
              'Pulling matching pairs together is easy to satisfy by mapping everything to one point. Negative examples push the other way and keep the space spread out, so the embedding has to tell things apart instead of collapsing.',
          },
        },
      ],
      resources: [
        {
          label: 'Auto-Encoding Variational Bayes (Kingma and Welling, 2013)',
          url: 'https://arxiv.org/abs/1312.6114',
          kind: 'paper',
        },
        {
          label: 'A Simple Framework for Contrastive Learning of Visual Representations (SimCLR)',
          url: 'https://arxiv.org/abs/2002.05709',
          kind: 'paper',
        },
        {
          label: 'Masked Autoencoders Are Scalable Vision Learners',
          url: 'https://arxiv.org/abs/2111.06377',
          kind: 'paper',
        },
      ],
      related: ['unsupervised-learning', 'word-embeddings', 'transfer-learning-and-vits', 'embeddings-explained'],
    },
  ],
};
