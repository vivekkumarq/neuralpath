import { InterviewQuestion } from '../../core/models/content.models';

/** Python, NumPy/pandas, mathematics and statistics. */
export const foundationsQuestions: InterviewQuestion[] = [
  {
    id: 'py-list-tuple',
    question: 'When would you use a tuple instead of a list?',
    category: 'Python',
    difficulty: 'beginner',
    kind: 'conceptual',
    answer:
      'When the collection is a fixed record that should not change, and when it needs to be hashable. A tuple can be a dictionary key or go in a set, but a list cannot.',
    explanation:
      'Being unchangeable also makes your intent clear: a tuple says \'these values belong together\', like an array shape or a coordinate.',
    mistake: 'Saying tuples are used mainly because they are faster. The speed difference is tiny. The real reasons are that they cannot change and can be hashed.',
    followUps: ['Why can a list not be a dict key?', 'What does hashable mean?'],
  },
  {
    id: 'py-mutable-default',
    question: 'What is wrong with `def add(item, bucket=[])`?',
    category: 'Python',
    difficulty: 'intermediate',
    kind: 'debugging',
    answer:
      'The default value is created once, when the function is defined. So every call that does not pass a list shares the same one, and items pile up across calls.',
    code: {
      lang: 'python',
      code: `def add(item, bucket=None):
    if bucket is None:
        bucket = []
    bucket.append(item)
    return bucket`,
    },
    mistake: 'Believing a new list is created on every call.',
    followUps: ['Which other types have this problem?', 'When might you want the shared default?'],
  },
  {
    id: 'py-generator',
    question: 'What is a generator and why does it matter for large datasets?',
    category: 'Python',
    difficulty: 'intermediate',
    kind: 'conceptual',
    answer:
      'A generator produces values one at a time and keeps only the current one in memory. It lets you loop over a file or stream bigger than your RAM, and it is the pattern behind data loaders.',
    code: {
      lang: 'python',
      code: `def read_examples(path):
    with open(path) as handle:
        for line in handle:        # one line in memory at a time
            yield json.loads(line)`,
    },
    mistake: 'Saying a generator is just a faster list. It only works out values when asked and can only be read once. You cannot index it or loop over it twice.',
    followUps: ['What does `yield` do to the function?', 'How do you get the length of a generator?'],
  },
  {
    id: 'py-shallow-deep',
    question: 'Shallow copy versus deep copy. Where does this cause trouble in ML code?',
    category: 'Python',
    difficulty: 'intermediate',
    kind: 'debugging',
    answer:
      'A shallow copy copies the outer container but shares everything inside it. Changing a nested config dict, or a list of arrays, then changes both copies, which quietly breaks experiment settings and augmentation pipelines.',
    mistake: 'Using `dict(config)` on a nested configuration and assuming the copy is separate.',
    followUps: ['How do you deep copy a PyTorch model?', 'Why is deep copying a large array expensive?'],
  },
  {
    id: 'py-decorator',
    question: 'What is a decorator? Give an example that is useful in ML.',
    category: 'Python',
    difficulty: 'intermediate',
    kind: 'coding',
    answer:
      'A decorator wraps a function to add behaviour without changing the function\'s own code. In ML code they are used for caching, timing, retrying and registering model variants.',
    code: {
      lang: 'python',
      code: `from functools import lru_cache


@lru_cache(maxsize=4096)
def embed(text: str) -> tuple[float, ...]:
    """Identical inputs are embedded once, not once per call."""
    return tuple(model.encode(text))`,
    },
    followUps: ['Why must the cached function\'s arguments be hashable?', 'What breaks if the wrapped function is not pure?'],
  },
  {
    id: 'np-view-copy',
    question: 'Does NumPy slicing return a view or a copy? Why does it matter?',
    category: 'NumPy & pandas',
    difficulty: 'intermediate',
    kind: 'debugging',
    answer:
      'Basic slicing returns a view that shares memory, so writing to the slice changes the original. Fancy indexing (a list of positions or a true/false mask) returns a copy.',
    explanation:
      'This is how a \'validation split\' can get changed by a training transform that edits data in place. Call `.copy()` when you need a separate copy.',
    mistake: 'Assuming every kind of indexing makes a copy, which leads to bugs that only show up when a transform edits data in place.',
    followUps: ['How do you check whether an array owns its data?', 'What does `np.may_share_memory` tell you?'],
  },
  {
    id: 'np-broadcast',
    question: 'Explain broadcasting and give a case where it silently does the wrong thing.',
    category: 'NumPy & pandas',
    difficulty: 'intermediate',
    kind: 'conceptual',
    answer:
      'Shapes are lined up from the right, and any dimension of size 1 is stretched to fit. The silent failure is subtracting a vector of shape `(n,)` from an `(n, n)` matrix: it is applied across each row when you may have meant each column, and no error appears.',
    code: {
      lang: 'python',
      code: `x = np.ones((3, 3))
col = np.array([1, 2, 3])

x - col              # applied to each ROW
x - col[:, None]     # applied to each COLUMN, usually what was meant`,
    },
    followUps: ['What shapes are incompatible?', 'How does this relate to adding a bias vector in a layer?'],
  },
  {
    id: 'pd-loc-iloc',
    question: 'Difference between `.loc` and `.iloc`?',
    category: 'NumPy & pandas',
    difficulty: 'beginner',
    kind: 'conceptual',
    answer:
      '`.loc` selects by label, and its slices include the end point. `.iloc` selects by position number, and its slices leave out the end, like Python lists.',
    mistake: 'Using `.loc[0:5]` on a default number index and expecting five rows. You get six.',
    followUps: ['What happens after `reset_index`?', 'Why does chained indexing raise a warning?'],
  },
  {
    id: 'pd-merge-explosion',
    question: 'A join grew your DataFrame from 10k to 14k rows. What happened and how do you prevent it?',
    category: 'NumPy & pandas',
    difficulty: 'intermediate',
    kind: 'debugging',
    answer:
      'The right-hand table has repeated join keys, so each left row matched several rows. Prevent it with `validate="many_to_one"` on the merge, or remove the duplicates on the right side first.',
    explanation: 'Checking the row count before and after every join catches this kind of bug in one line.',
    followUps: ['How does this break the totals and averages you calculate later?', 'What does `indicator=True` show you?'],
  },
  {
    id: 'pd-groupby',
    question: 'How would you compute per-customer aggregates and attach them back to each row?',
    category: 'NumPy & pandas',
    difficulty: 'intermediate',
    kind: 'coding',
    answer:
      'Use `groupby(...).transform(...)`. It returns a series lined up with the original rows, so no merge is needed.',
    code: {
      lang: 'python',
      code: `df["cust_avg_spend"] = df.groupby("customer_id")["spend"].transform("mean")
df["spend_vs_avg"] = df["spend"] / df["cust_avg_spend"]`,
    },
    mistake: 'Using `agg` and then merging back, which is slower and risks the duplicated-rows bug.',
    followUps: ['Why is this feature a leakage risk if computed before the split?'],
  },
  {
    id: 'stat-bayes',
    question: 'A test is 99% sensitive with a 5% false positive rate, for a disease that affects 1 in 1,000 people. You test positive. What is the chance you are ill?',
    category: 'Statistics',
    difficulty: 'intermediate',
    kind: 'mathematical',
    answer:
      'About 2%. Out of 100,000 people, 100 are ill and 99 of them test positive. 99,900 are healthy and 4,995 of them test positive. 99 / (99 + 4,995) ≈ 1.9%.',
    explanation:
      'How common the disease is matters most. The same arithmetic makes accuracy useless when one class is rare, and explains why fraud detection is flooded with false alarms.',
    mistake: 'Answering 99%, by mixing up P(positive | ill) with P(ill | positive).',
    followUps: ['How does this change if the base rate is 1 in 10?', 'Which metric captures this problem?'],
  },
  {
    id: 'stat-pvalue',
    question: 'What does a p-value of 0.03 mean?',
    category: 'Statistics',
    difficulty: 'intermediate',
    kind: 'conceptual',
    answer:
      'If the null hypothesis were true, there would be a 3% chance of seeing data at least this extreme. It is not the chance that the null hypothesis is false, and it says nothing about how big the effect is.',
    mistake: 'Reading it as \'a 97% chance the result is real\'.',
    followUps: ['What is a confidence interval and why is it often more useful?', 'What is p-hacking?'],
  },
  {
    id: 'stat-clt',
    question: 'What does the central limit theorem let you do?',
    category: 'Statistics',
    difficulty: 'intermediate',
    kind: 'conceptual',
    answer:
      'The averages of many samples follow a bell curve more and more closely as the samples get bigger, whatever the original data looks like. That is what makes confidence intervals and t-tests valid on data that is not bell-shaped.',
    mistake: 'Saying it makes the data itself bell-shaped. It is about the spread of the sample averages, not the raw values.',
    followUps: ['When does it fail?', 'How large a sample is enough?'],
  },
  {
    id: 'stat-correlation',
    question: 'Two features have correlation 0.02. Can you conclude they are unrelated?',
    category: 'Statistics',
    difficulty: 'intermediate',
    kind: 'conceptual',
    answer:
      'No. Pearson correlation only measures straight-line relationships. A perfect curved or repeating relationship can have almost zero correlation, and tree models would still use it.',
    followUps: ['What does Spearman capture that Pearson does not?', 'How would you detect a non-linear relationship?'],
  },
  {
    id: 'math-dotproduct',
    question: 'Why is cosine similarity the default for comparing embeddings?',
    category: 'Mathematics',
    difficulty: 'intermediate',
    kind: 'conceptual',
    answer:
      'It compares direction and ignores length. An embedding\'s length often reflects how long or common the text is rather than its meaning, so ignoring it makes the comparison about meaning.',
    explanation:
      'If vectors are scaled to length 1, the dot product equals cosine similarity, which is why vector stores scale them when they are added.',
    followUps: ['When would Euclidean distance be preferable?', 'What is the range of cosine similarity?'],
  },
  {
    id: 'math-gradient',
    question: 'What is a gradient, and what does its sign tell you?',
    category: 'Mathematics',
    difficulty: 'intermediate',
    kind: 'mathematical',
    answer:
      'A gradient is the list of how much a function changes as each parameter changes. It points in the direction of steepest increase, so training steps the opposite way.',
    mistake: 'Mixing up the gradient with the loss value. A small loss with a large gradient is possible, and the other way round too.',
    followUps: ['What does a zero gradient mean?', 'Why divide attention scores by √d_k?'],
  },
  {
    id: 'math-eigen',
    question: 'Where do eigenvectors appear in machine learning?',
    category: 'Mathematics',
    difficulty: 'advanced',
    kind: 'conceptual',
    answer:
      'Principal component analysis: the eigenvectors of the covariance matrix are the directions in which the data varies most, and their eigenvalues say how much variation each one explains. They also appear in spectral clustering and graph methods.',
    followUps: ['What does PCA discard?', 'Why standardise before PCA?'],
  },
  {
    id: 'py-oom',
    question: 'Your training script is killed by the operating system partway through. How do you work out why?',
    category: 'Python',
    difficulty: 'advanced',
    kind: 'debugging',
    answer:
      'That is usually the out-of-memory killer. Check whether the whole dataset is loaded at once, whether results are collected in a list every epoch, and whether tensors still carrying their gradient history are being stored (use `.detach()` or `.item()`).',
    explanation:
      'Computer memory and GPU memory fail differently: being killed by the operating system means RAM ran out, and a CUDA out-of-memory error means the GPU did.',
    followUps: ['How does gradient accumulation help GPU memory?', 'What does a DataLoader with workers change?'],
  },
  {
    id: 'stat-ab-test',
    question: 'How would you design an A/B test for a new recommendation model?',
    category: 'Statistics',
    difficulty: 'advanced',
    kind: 'scenario',
    answer:
      'Choose one main metric and some safety metrics before starting, work out the sample size needed to detect the effect you care about, split by user (not by session), run for a full business cycle, and decide using the metric you chose in advance.',
    explanation:
      'Splitting by session lets one user see both versions, which spoils the comparison. Stopping as soon as a result looks significant leads to more false positives.',
    mistake: 'Checking every day and stopping at the first significant result.',
    followUps: ['What is a novelty effect?', 'How do you handle network effects between users?'],
  },
];
