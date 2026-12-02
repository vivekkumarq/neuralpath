import { InterviewQuestion } from '../../core/models/content.models';

/** Machine learning, evaluation, deep learning and computer vision. */
export const mlQuestions: InterviewQuestion[] = [
  {
    id: 'ml-bias-variance',
    question: 'Explain the bias-variance trade-off.',
    category: 'Machine Learning',
    difficulty: 'beginner',
    kind: 'conceptual',
    answer:
      'Bias is error from a model too simple to capture the pattern. Variance is error from a model so flexible that it fits the noise. More capacity lowers bias and raises variance, and total error is lowest somewhere in between.',
    explanation:
      'Two numbers tell you which: low training and low validation scores mean high bias, and a high training score with a much lower validation score means high variance.',
    mistake: 'Describing it as a property of the dataset, instead of how much capacity the model has compared with the data.',
    followUps: ['Where do ensembles sit on this trade-off?', 'Does more data reduce bias or variance?'],
  },
  {
    id: 'ml-overfit-fix',
    question: 'Your model scores 0.97 on training and 0.68 on validation. What do you do, in order?',
    category: 'Machine Learning',
    difficulty: 'intermediate',
    kind: 'scenario',
    answer:
      'First check the split for problems (leakage, duplicates, groups split across sides). Then make the model simpler or add regularisation, add data or augmentation, and use early stopping. Use cross-validation so you are not chasing one unlucky split.',
    mistake: 'Jumping straight to a bigger model or more epochs, which makes the gap wider.',
    followUps: ['Which regularisers would you try first for a tree ensemble?', 'How would you detect duplicate leakage?'],
  },
  {
    id: 'ml-l1-l2',
    question: 'L1 versus L2 regularisation?',
    category: 'Machine Learning',
    difficulty: 'intermediate',
    kind: 'mathematical',
    answer:
      'L1 penalises the size of each weight and pushes some all the way to zero, so it picks features. L2 penalises the squared weights and shrinks all of them smoothly without removing any.',
    explanation:
      'Drawn as a shape, the L1 limit has sharp corners on the axes, which is why the best solution often lands at zero for some weights.',
    followUps: ['What is elastic net for?', 'Why must features be scaled before regularising?'],
  },
  {
    id: 'ml-bagging-boosting',
    question: 'Bagging versus boosting?',
    category: 'Machine Learning',
    difficulty: 'intermediate',
    kind: 'conceptual',
    answer:
      'Bagging trains models separately on random resamples of the data and averages them, which reduces variance. Boosting trains models one after another, each fixing the errors of the ones before, which reduces bias.',
    explanation:
      'That is why forests use deep trees (high variance, averaged away) and boosting uses shallow ones (high bias, corrected step by step).',
    mistake: 'Saying boosting cannot overfit. Too many rounds or too high a learning rate will make it overfit.',
    followUps: ['Why can bagging run in parallel when boosting cannot?', 'How does early stopping fit in?'],
  },
  {
    id: 'ml-imbalance',
    question: 'How do you handle a dataset that is 1% positive?',
    category: 'Machine Learning',
    difficulty: 'intermediate',
    kind: 'scenario',
    answer:
      'Change the metric first: precision, recall and PR-AUC instead of accuracy. Then add class weights to the loss, tune the threshold on a validation set, and resample (SMOTE or undersampling) if needed. Sometimes treating it as ranking or anomaly detection works better than classification.',
    mistake: 'Oversampling before the split, which copies the same rows into both training and validation and inflates the score.',
    followUps: ['Why is PR-AUC preferred over ROC-AUC here?', 'What does SMOTE actually do?'],
  },
  {
    id: 'ml-feature-importance',
    question: 'Is feature importance from a gradient boosting model a causal statement?',
    category: 'Machine Learning',
    difficulty: 'advanced',
    kind: 'conceptual',
    answer:
      'No. It reports what the model used to reduce the loss, which reflects correlation, how features were encoded and how many distinct values they have. Importance based on splits is biased towards features with many distinct values.',
    explanation:
      'Permutation importance and SHAP behave better, but they still describe the model, not the real world.',
    followUps: ['How do related features share out the importance between them?', 'What would you need for a causal claim?'],
  },
  {
    id: 'ml-kmeans-k',
    question: 'How do you choose k for k-means?',
    category: 'Machine Learning',
    difficulty: 'intermediate',
    kind: 'conceptual',
    answer:
      'An elbow curve of how tight the clusters are, silhouette scores across several values of k, and most importantly, whether the clusters mean something to a subject expert.',
    mistake: 'Treating the elbow as objective. It is often unclear, which is why silhouette scores and whether the clusters make sense matter.',
    followUps: ['When would DBSCAN be better?', 'Why scale features before k-means?'],
  },
  {
    id: 'ml-generative-discriminative',
    question: 'Generative versus discriminative models?',
    category: 'Machine Learning',
    difficulty: 'advanced',
    kind: 'conceptual',
    answer:
      'A discriminative model learns P(y | x), the boundary between classes. A generative model learns P(x, y), so it can also produce new data. Logistic regression is discriminative, while Naive Bayes and language models are generative.',
    followUps: ['Why does Naive Bayes work well with little data?', 'Is an LLM generative or discriminative?'],
  },
  {
    id: 'eval-precision-recall',
    question: 'Precision or recall: which matters for spam filtering, and which for cancer screening?',
    category: 'Model Evaluation',
    difficulty: 'beginner',
    kind: 'scenario',
    answer:
      'Spam filtering favours precision: a real email in the spam folder is worse than a spam message in the inbox. Screening favours recall: a missed diagnosis costs far more than an extra follow-up test.',
    explanation: 'The metric follows which mistake costs more, and that is a business question, not a modelling one.',
    followUps: ['How would you set the threshold in each case?', 'What is F-beta for?'],
  },
  {
    id: 'eval-roc-pr',
    question: 'When does ROC-AUC mislead, and what do you use instead?',
    category: 'Model Evaluation',
    difficulty: 'advanced',
    kind: 'conceptual',
    answer:
      'When one class is very rare. The false positive rate divides by the huge negative class, so thousands of false positives barely move it. PR-AUC (average precision) shows that problem directly.',
    mistake: 'Presenting 0.95 ROC-AUC on a problem with only 1% positives as strong evidence.',
    followUps: ['What does average precision measure?', 'Is ROC-AUC threshold dependent?'],
  },
  {
    id: 'eval-cv-timeseries',
    question: 'Why can you not use random k-fold on time-series data?',
    category: 'Model Evaluation',
    difficulty: 'intermediate',
    kind: 'conceptual',
    answer:
      'Random folds put later data in the training set and earlier data in validation, so the model uses information that would not exist at prediction time. Use a split that only moves forward in time.',
    followUps: ['How do you handle seasonal patterns in the split?', 'What is a gap or embargo period?'],
  },
  {
    id: 'eval-metric-vs-loss',
    question: 'Why train with cross-entropy but report F1?',
    category: 'Model Evaluation',
    difficulty: 'advanced',
    kind: 'conceptual',
    answer:
      'Gradient descent needs a smooth loss. F1 jumps in steps as counts change, so it cannot be used. Cross-entropy is a smooth stand-in that tracks what you care about, and the threshold is tuned afterwards.',
    followUps: ['How would you optimise for recall at fixed precision?', 'What does class weighting do to the loss?'],
  },
  {
    id: 'eval-calibration',
    question: 'What does it mean for a model to be calibrated, and how do you check it?',
    category: 'Model Evaluation',
    difficulty: 'advanced',
    kind: 'conceptual',
    answer:
      'Out of all predictions of 0.7, about 70% should turn out positive. Check with a reliability diagram or Brier score, and fix it with Platt scaling or isotonic regression on held-back data.',
    explanation:
      'It matters whenever the probability feeds into a decision rule or an expected-value calculation, rather than just a ranking.',
    followUps: ['Are boosted trees well calibrated?', 'Does calibration change ranking metrics?'],
  },
  {
    id: 'dl-vanishing',
    question: 'What causes vanishing gradients and what fixes them?',
    category: 'Deep Learning',
    difficulty: 'advanced',
    kind: 'conceptual',
    answer:
      'Activations that flatten out have slopes below 1, and backpropagation multiplies those slopes across layers, so the signal reaching the early layers shrinks to almost nothing. Fixes: ReLU or GELU, residual connections, normalisation layers, and careful starting weights.',
    explanation: 'Sigmoid\'s slope is at most 0.25, so ten layers shrink the gradient by a factor of about a million or more.',
    followUps: ['What is the opposite failure and how is it handled?', 'Why do residuals help specifically?'],
  },
  {
    id: 'dl-batchnorm',
    question: 'Batch normalisation versus layer normalisation?',
    category: 'Deep Learning',
    difficulty: 'advanced',
    kind: 'conceptual',
    answer:
      'Batch norm normalises each feature across the batch, so it depends on batch size and needs running averages at prediction time. Layer norm normalises across the features of each example, so batch size does not matter, which is why transformers use it.',
    followUps: ['What breaks with batch norm at batch size 1?', 'What is pre-norm versus post-norm?'],
  },
  {
    id: 'dl-dropout-eval',
    question: 'What happens if you forget `model.eval()` before inference?',
    category: 'Deep Learning',
    difficulty: 'intermediate',
    kind: 'debugging',
    answer:
      'Dropout stays switched on and batch norm keeps using batch averages, so predictions are noisy, depend on batch size, and are worse than they should be, with no error shown.',
    followUps: ['What does `torch.no_grad()` do differently?', 'How would you detect this in production?'],
  },
  {
    id: 'dl-lr-symptoms',
    question: 'How do you tell a learning rate is too high or too low from the loss curve?',
    category: 'Deep Learning',
    difficulty: 'intermediate',
    kind: 'debugging',
    answer:
      'Too high: the loss bounces around, levels off at a poor value, or blows up to NaN. Too low: it falls smoothly but far too slowly, or stalls early. A learning-rate range test quickly finds values that work.',
    followUps: ['What does warmup fix?', 'How does batch size interact with the learning rate?'],
  },
  {
    id: 'dl-params',
    question: 'A network is 784 → 256 → 128 → 10, fully connected with biases. Parameter count?',
    category: 'Deep Learning',
    difficulty: 'intermediate',
    kind: 'mathematical',
    answer:
      '(784x256 + 256) + (256x128 + 128) + (128x10 + 10) = 200,960 + 32,896 + 1,290 = 235,146.',
    explanation: 'Worth being able to do quickly, because it is how you estimate memory before starting a run.',
    followUps: ['How much memory does that need in fp32 while training?', 'Where do most parameters sit in a transformer?'],
  },
  {
    id: 'dl-augmentation',
    question: 'You have 2,000 labelled images and the model overfits immediately. Options?',
    category: 'Deep Learning',
    difficulty: 'intermediate',
    kind: 'scenario',
    answer:
      'Transfer learning from a pretrained base with the early layers frozen, strong augmentation that keeps the labels true, strong regularisation, and early stopping. Training from scratch with that little data will not work.',
    mistake: 'Adding more layers to \'learn more\' from 2,000 images.',
    followUps: ['Which augmentations would be wrong for medical imaging?', 'When would you unfreeze the backbone?'],
  },
  {
    id: 'cv-conv-vs-dense',
    question: 'Why use convolution instead of a fully connected layer on images?',
    category: 'Computer Vision',
    difficulty: 'intermediate',
    kind: 'conceptual',
    answer:
      'Convolution looks at small local areas and reuses the same filter everywhere, so the parameter count depends on the filter size, not the image size, and a learned feature works anywhere in the image. A dense layer on a 224x224x3 image needs 150,528 weights for each unit, and learns every position separately.',
    followUps: ['What is translation equivariance?', 'Why do ViTs work without this built-in assumption?'],
  },
  {
    id: 'cv-output-size',
    question: 'Input 128x128, kernel 3x3, stride 2, padding 1. Output size?',
    category: 'Computer Vision',
    difficulty: 'intermediate',
    kind: 'mathematical',
    answer: 'floor((128 + 2 − 3) / 2) + 1 = floor(63.5) + 1 = 64. So 64x64.',
    followUps: ['What combination preserves spatial size?', 'How does dilation change this?'],
  },
  {
    id: 'cv-nms',
    question: 'What is non-maximum suppression and why is it needed?',
    category: 'Computer Vision',
    difficulty: 'intermediate',
    kind: 'conceptual',
    answer:
      'Detectors produce many overlapping boxes for each object. NMS keeps the box with the highest score and removes the others that overlap it by more than a threshold, leaving one box per object.',
    followUps: ['What does the IoU threshold trade off?', 'What is soft-NMS?'],
  },
  {
    id: 'cv-transfer',
    question: 'Would you freeze or fine-tune a pretrained backbone for satellite imagery?',
    category: 'Computer Vision',
    difficulty: 'advanced',
    kind: 'scenario',
    answer:
      'Fine-tune it at a low learning rate, if you have enough data. Satellite images are very different from the everyday photos used in pretraining, so the later layers\' features carry over poorly, even though the early edge detectors still help.',
    explanation: 'The rule of thumb: the more different the new images are, the deeper you need to retrain.',
    followUps: ['What learning rate would you use relative to a new head?', 'What does it mean to use different learning rates for different layers?'],
  },
];
