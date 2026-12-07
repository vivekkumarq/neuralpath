import { Module } from '../../core/models/content.models';

export const mathematicsModule: Module = {
  slug: 'mathematics',
  title: 'Mathematics for ML',
  short: 'Mathematics',
  stage: 2,
  level: 'beginner',
  tagline: 'Linear algebra, probability and calculus: only the parts that models are actually built from.',
  description:
    'You do not need a mathematics degree to do machine learning, and you cannot debug a model ' +
    'without the intuition. This stage covers the three areas that actually appear in model code: ' +
    'linear algebra for representation, probability for uncertainty, and calculus for learning.',
  topics: [
    {
      slug: 'vectors-and-matrices',
      title: 'Vectors, matrices, and why everything ends up as one',
      module: 'mathematics',
      level: 'beginner',
      minutes: 9,
      summary: 'Data as vectors, transformations as matrices, and the shape rules that every layer follows.',
      why: 'A model never sees text or pixels. It only sees arrays of numbers. Linear algebra is the language for describing those arrays and what is done to them, which is why nearly every error message you get will be about shapes.',
      prerequisites: ['python-for-ml'],
      outcomes: [
        'Read a tensor\'s shape and know what each dimension means',
        'Predict the shape of the result of a matrix multiplication',
        'Explain why a dot product measures how similar two things are',
      ],
      tags: ['linear algebra', 'vectors', 'matrices'],
      blocks: [
        {
          kind: 'text',
          body: 'A **vector** is an ordered list of numbers that describes one thing: a house as `[bedrooms, area, age]`, or a word as a list of 768 numbers (an embedding). A **matrix** is a stack of vectors. A dataset of 1,000 houses with 3 features each is a 1000x3 matrix.',
        },
        {
          kind: 'math',
          expr: 'A (m x n) · B (n x p) = C (m x p)',
          note: 'The inner sizes must match, and they disappear in the result. The outer ones stay. This one rule explains most shape errors in deep learning.',
        },
        { kind: 'heading', text: 'The dot product is a similarity score' },
        {
          kind: 'text',
          body: 'The dot product of two vectors is large when they point the same way, zero when they are at right angles, and negative when they point opposite ways. Cosine similarity is the same number with the vectors\' lengths divided out, which is why it is the usual way to compare embeddings.',
        },
        {
          kind: 'math',
          expr: 'cos(θ) = (a · b) / (‖a‖ ‖b‖)',
          note: 'It goes from -1 (opposite), through 0 (unrelated), to 1 (pointing exactly the same way).',
        },
        {
          kind: 'code',
          lang: 'python',
          caption: 'Similarity between three tiny embeddings',
          code: `import numpy as np

king = np.array([0.9, 0.8, 0.1])
queen = np.array([0.88, 0.75, 0.15])
laptop = np.array([0.1, 0.05, 0.95])


def cosine(a: np.ndarray, b: np.ndarray) -> float:
    return float(a @ b / (np.linalg.norm(a) * np.linalg.norm(b)))


print(round(cosine(king, queen), 3))   # 0.999: near-identical direction
print(round(cosine(king, laptop), 3))  # 0.253: unrelated`,
        },
        {
          kind: 'text',
          body: 'A neural network layer is `output = activation(input @ W + b)`. The matrix `W` is a transformation the model learns. Training is the search for the right numbers inside it.',
        },
        {
          kind: 'note',
          tone: 'tip',
          title: 'Debugging by shape',
          body: 'When a model will not run, print the shapes at every step before reading the code. Seeing `(32, 128)` meet `(768, 256)` tells you exactly which layer does not fit the one before it.',
        },
        {
          kind: 'quiz',
          quiz: {
            id: 'lin-1',
            prompt: 'A batch of 64 sentences, each 128 tokens, each token a 768-dim embedding. What is the tensor shape?',
            options: ['(128, 64, 768)', '(64, 128, 768)', '(768, 128, 64)', '(64, 768)'],
            answer: 1,
            explanation:
              'The usual order is batch first, then sequence, then features: (batch=64, sequence=128, model width=768).',
          },
        },
      ],
      resources: [
        { label: '3Blue1Brown, Essence of Linear Algebra', url: 'https://www.3blue1brown.com/topics/linear-algebra', kind: 'video' },
        { label: 'NumPy linear algebra reference', url: 'https://numpy.org/doc/stable/reference/routines.linalg.html', kind: 'docs' },
      ],
      related: ['numpy-arrays', 'embeddings-explained'],
    },
    {
      slug: 'probability-and-statistics',
      title: 'The probability and statistics you will actually use',
      module: 'mathematics',
      level: 'beginner',
      minutes: 10,
      summary: 'Distributions, averages, spread, conditional probability and Bayes: the words we use to talk about uncertainty.',
      why: 'Every model output is a guess made under uncertainty. Probability lets you state that guess precisely, and statistics tells you whether an improvement you measured is real or just noise.',
      prerequisites: ['vectors-and-matrices'],
      outcomes: [
        'Read the mean, the variance and the shape of the distribution from data',
        'Use Bayes\' theorem on a realistic medical screening problem',
        'Explain why a test that is 99% accurate can still be wrong most of the time',
      ],
      tags: ['probability', 'statistics', 'bayes'],
      blocks: [
        {
          kind: 'text',
          body: 'Machine learning is mostly about making good guesses when you are not sure, and probability is the language for "not sure". You do not need much of it to start, but a handful of ideas come up constantly: the average, how spread out the values are, the shape of a distribution, and how one fact changes the odds of another.',
        },
        {
          kind: 'table',
          head: ['Quantity', 'Question it answers', 'Where it shows up'],
          rows: [
            ['Mean', 'Where is the centre?', 'Feature scaling, baseline predictors'],
            ['Variance / std dev', 'How spread out is it?', 'Standardisation, weight initialisation'],
            ['Distribution', 'What shape is the data?', 'Choosing a loss function, and spotting skewed data and outliers'],
            ['Conditional probability', 'Given A, how likely is B?', 'Classification, language modelling'],
            ['Expectation', 'What is the long-run average?', 'Loss functions, reinforcement learning'],
          ],
        },
        { kind: 'heading', text: 'Bayes\' theorem, and why base rates win' },
        {
          kind: 'math',
          expr: 'P(A | B) = P(B | A) · P(A) / P(B)',
          note: 'Posterior = likelihood x prior / evidence. In words: what you believe after the evidence depends on what you believed before it.',
        },
        {
          kind: 'text',
          body: 'A disease affects 1 in 1,000 people. A test catches 99% of cases but also flags 5% of healthy people. You test positive. The gut answer is \'I am 99% likely to be ill\'. The correct answer is under 2%.',
        },
        {
          kind: 'text',
          body: 'Why so low? Picture 100,000 people. Only 100 are ill, and the test catches 99 of them. But 5% of the 99,900 healthy people also test positive, which is about 4,995 false alarms. So of roughly 5,094 positive results, only 99 are real. The rare condition is swamped by false alarms from the huge healthy group. That is what "base rates win" means.',
        },
        {
          kind: 'code',
          lang: 'python',
          caption: 'Worked out on 100,000 people',
          code: `prior = 0.001          # 100 ill out of 100,000
sensitivity = 0.99     # 99 of them test positive
false_positive = 0.05  # 4,995 of the 99,900 healthy also test positive

true_positives = 100_000 * prior * sensitivity           # 99
false_positives = 100_000 * (1 - prior) * false_positive # 4,995

posterior = true_positives / (true_positives + false_positives)
print(f"{posterior:.1%}")  # 1.9%`,
        },
        {
          kind: 'note',
          tone: 'warn',
          title: 'This is the fraud-detection trap',
          body: 'Classifiers for rare events get flooded with false alarms for exactly this reason. That is why accuracy is a useless measure on unbalanced data, and why precision and recall exist.',
        },
        {
          kind: 'quiz',
          quiz: {
            id: 'prob-1',
            prompt: 'A model is 99.9% accurate at detecting fraud, where 0.1% of transactions are fraudulent. What does that tell you?',
            options: [
              'The model is excellent',
              'Almost nothing, because predicting \'not fraud\' every time also scores 99.9%',
              'The dataset is too small',
              'It will have high recall',
            ],
            answer: 1,
            explanation:
              'When only 0.1% of cases are fraud, a model that always says \'not fraud\' is 99.9% accurate and catches no fraud at all. On unbalanced data, accuracy mostly measures how rare the event is, not how good the model is.',
          },
        },
      ],
      resources: [
        { label: 'Seeing Theory, visual probability', url: 'https://seeing-theory.brown.edu/', kind: 'course' },
        { label: 'SciPy statistics reference', url: 'https://docs.scipy.org/doc/scipy/reference/stats.html', kind: 'docs' },
      ],
      related: ['classification-metrics', 'svm-knn-and-naive-bayes'],
    },
    {
      slug: 'calculus-and-gradients',
      title: 'Derivatives, gradients and optimisation',
      module: 'mathematics',
      level: 'intermediate',
      minutes: 9,
      summary: 'What a gradient is, why it points uphill, and how that one fact makes learning possible.',
      why: 'Training is optimisation. A model learns by working out how much each parameter added to the error, then nudging it the other way. That \'how much\' is a partial derivative.',
      prerequisites: ['vectors-and-matrices'],
      outcomes: [
        'Explain a gradient as a list of partial derivatives',
        'Describe gradient descent as a rule for updating parameters',
        'Think through what happens when the learning rate is too big or too small',
      ],
      tags: ['calculus', 'gradients', 'optimisation'],
      blocks: [
        { kind: 'flow', id: 'calculus-and-gradients' },
        {
          kind: 'text',
          body: 'A derivative answers one question: if I nudge this input a little, how much does the output move? For a function with many parameters, collect one partial derivative per parameter and you have the **gradient**: a vector pointing in the direction where the output rises fastest.',
        },
        {
          kind: 'math',
          expr: 'θ ← θ − η · ∇L(θ)',
          note: 'New parameters = old parameters minus the learning rate times the gradient of the loss. This one line is the engine behind nearly all modern machine learning.',
        },
        {
          kind: 'text',
          body: 'Read the update rule as: find the direction that makes the loss go up, then step a little the other way. Repeat it millions of times. Every model you will train, from a two-feature regression to a large language model, learns this way. The only differences are how the gradient is computed and how the step is sized.',
        },
        { kind: 'visual', id: 'gradient-descent', caption: 'Change the learning rate and watch the path down to the lowest point.' },
        {
          kind: 'code',
          lang: 'python',
          caption: 'Gradient descent worked by hand on a problem with one parameter',
          code: `def loss(w: float) -> float:
    return (w - 3) ** 2          # minimum at w = 3


def gradient(w: float) -> float:
    return 2 * (w - 3)           # derivative of the loss


w, lr = 0.0, 0.1
for step in range(5):
    w -= lr * gradient(w)
    print(f"step {step}: w={w:.3f} loss={loss(w):.3f}")

# step 0: w=0.600 loss=5.760
# step 1: w=1.080 loss=3.686
# step 2: w=1.464 loss=2.359
# step 3: w=1.771 loss=1.510
# step 4: w=2.017 loss=0.966`,
        },
        {
          kind: 'table',
          head: ['Learning rate', 'Behaviour'],
          rows: [
            ['Too small', 'It gets there, but slowly, and may get stuck on a flat stretch'],
            ['About right', 'The loss drops steadily and then levels off'],
            ['Too large', 'The loss bounces around or blows up to NaN'],
          ],
        },
        {
          kind: 'note',
          tone: 'info',
          title: 'You will not work these out by hand',
          body: 'PyTorch and TensorFlow record the steps of the calculation and work out the derivatives automatically (this is called autograd). Understanding how it works still matters, because it explains vanishing and exploding gradients, and why the choice of activation function really matters.',
        },
        {
          kind: 'quiz',
          quiz: {
            id: 'calc-1',
            prompt: 'Training loss jumps around and then becomes NaN. Most likely cause?',
            options: [
              'The dataset is too small',
              'The learning rate is set too high',
              'Too few epochs',
              'The model does not have enough parameters',
            ],
            answer: 1,
            explanation:
              'Steps that are too big jump past the lowest point, get bigger each time, and end up as NaN. Lowering the learning rate (or clipping the gradients) is the first thing to try.',
          },
        },
      ],
      resources: [
        { label: '3Blue1Brown, Essence of Calculus', url: 'https://www.3blue1brown.com/topics/calculus', kind: 'video' },
        { label: 'PyTorch autograd guide', url: 'https://docs.pytorch.org/docs/stable/notes/autograd.html', kind: 'docs' },
      ],
      related: ['backpropagation', 'optimisers-and-schedules'],
    },
  ],
};
