import { Module } from '../../core/models/content.models';

export const evaluationModule: Module = {
  slug: 'evaluation',
  title: 'Model Evaluation',
  short: 'Evaluation',
  stage: 5,
  level: 'intermediate',
  tagline: 'Measures that tell you the truth, and the careful data splitting behind them.',
  description:
    'A model is only as trustworthy as its evaluation. This stage covers the classification and ' +
    'regression metrics you will be asked about in every interview, how to read a confusion ' +
    'matrix, and how to design a split that does not flatter you.',
  topics: [
    {
      slug: 'classification-metrics',
      title: 'Classification metrics and the confusion matrix',
      module: 'evaluation',
      level: 'intermediate',
      minutes: 11,
      summary: 'Precision, recall, F1, ROC-AUC and PR-AUC: what each one hides, and when to use it.',
      why: 'Picking the wrong measure is how a model that looks excellent in a notebook does damage in production. When one class is rare, accuracy actively misleads you.',
      prerequisites: ['ml-fundamentals', 'probability-and-statistics'],
      outcomes: [
        'Work out every classification measure from a confusion matrix',
        'Pick the measure that matches what each kind of mistake costs',
        'Explain when ROC-AUC makes a model look better than it is, and PR-AUC does not',
      ],
      tags: ['metrics', 'precision', 'recall', 'roc-auc'],
      blocks: [
        { kind: 'flow', id: 'classification-metrics' },
        {
          kind: 'text',
          body: 'Everything starts from four counts. **TP** (true positives) and **TN** (true negatives) are correct. **FP** is a false alarm and **FN** is a miss. Which mistake is worse is a business question, and the answer decides which measure to use.',
        },
        {
          kind: 'visual',
          id: 'confusion-matrix',
          caption: 'Change the four counts and watch every metric move.',
        },
        {
          kind: 'table',
          head: ['Metric', 'Formula', 'Answers', 'Use when'],
          rows: [
            ['Accuracy', '(TP+TN) / all', 'How often is it right?', 'Balanced classes only'],
            ['Precision', 'TP / (TP+FP)', 'When it says yes, how often is it right?', 'False alarms are expensive'],
            ['Recall', 'TP / (TP+FN)', 'Of all the real positives, how many did it catch?', 'Misses are expensive'],
            ['F1', 'Harmonic mean of the two', 'One number balancing both', 'When you need one single score to compare models'],
            ['Specificity', 'TN / (TN+FP)', 'How well does it leave the negatives alone?', 'Screening contexts'],
            ['ROC-AUC', 'Area under TPR/FPR curve', 'Ranking quality across thresholds', 'Roughly balanced classes'],
            ['PR-AUC', 'Area under precision/recall curve', 'How well it ranks the positive class above the rest', 'Rare positives'],
          ],
        },
        {
          kind: 'text',
          body: 'Here is a quick way to keep precision and recall apart. Precision is about the alarms you raised: how many were real? Recall is about the real cases out there: how many did you catch? A spam filter needs high precision, because losing a genuine email is costly. A cancer screening needs high recall, because missing a case is far worse than a false alarm.',
        },
        {
          kind: 'visual',
          id: 'threshold',
          caption: 'One dial. Move it and watch precision and recall pull in opposite directions.',
        },
        {
          kind: 'note',
          tone: 'info',
          title: 'Precision and recall trade off against each other',
          body: 'They sit at the two ends of one threshold dial. Lower the threshold and recall goes up while precision goes down. No setting gives you the best of both, so decide which mistake you can least afford and fix that one.',
        },
        {
          kind: 'code',
          lang: 'python',
          caption: 'Choosing a threshold from the precision-recall curve',
          code: `import numpy as np
from sklearn.metrics import (
    average_precision_score,
    classification_report,
    precision_recall_curve,
)

probs = model.predict_proba(X_test)[:, 1]
precision, recall, thresholds = precision_recall_curve(y_test, probs)

# The lowest threshold that still holds precision at 0.90.
ok = precision[:-1] >= 0.90
chosen = thresholds[ok][np.argmax(recall[:-1][ok])]

print(f"threshold {chosen:.3f}  PR-AUC {average_precision_score(y_test, probs):.3f}")
print(classification_report(y_test, probs >= chosen, digits=3))`,
        },
        { kind: 'heading', text: 'ROC-AUC vs PR-AUC' },
        {
          kind: 'text',
          body: 'ROC-AUC uses the false positive rate, which divides by the large negative class. If only 1% of cases are positive, thousands of false alarms barely change it, so a poor model can still score 0.95. PR-AUC compares false alarms with true positives, so it drops sharply when precision is bad. **When one class is rare, report PR-AUC.**',
        },
        {
          kind: 'quiz',
          quiz: {
            id: 'metric-1',
            prompt: 'A cancer screening model. Which error do you minimise first?',
            options: [
              'False positives: unnecessary follow-up tests',
              'False negatives: a missed diagnosis',
              'Both equally, via accuracy',
              'Neither; optimise ROC-AUC',
            ],
            answer: 1,
            explanation:
              'Missing a cancer costs far more than an extra follow-up scan, so recall on the positive class matters most. You then report precision too, so the number of follow-ups stays manageable.',
          },
        },
        {
          kind: 'quiz',
          quiz: {
            id: 'metric-2',
            prompt: 'TP=40, FP=10, FN=60, TN=890. What is recall?',
            options: ['0.80', '0.40', '0.93', '0.29'],
            answer: 1,
            explanation:
              'Recall = TP / (TP + FN) = 40 / 100 = 0.40. Precision is 0.80 and accuracy is 0.93, which shows exactly why it matters which single number you quote.',
          },
        },
      ],
      resources: [
        { label: 'scikit-learn model evaluation', url: 'https://scikit-learn.org/stable/modules/model_evaluation.html', kind: 'docs' },
        { label: 'Google: classification metrics', url: 'https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall', kind: 'course' },
      ],
      related: ['regression-metrics', 'validation-strategy'],
    },
    {
      slug: 'regression-metrics',
      title: 'Regression metrics',
      module: 'evaluation',
      level: 'beginner',
      minutes: 10,
      summary: 'MAE, MSE, RMSE and R²: what each one punishes, and which to report.',
      why: 'Regression errors have units and a spread. The measure you pick decides whether one huge miss counts for more than twenty small ones.',
      prerequisites: ['ml-fundamentals'],
      outcomes: [
        'Explain how MAE and RMSE react differently to outliers',
        'Read R² honestly, including when it is negative',
        'Report an error in units that non-technical people understand',
      ],
      tags: ['metrics', 'regression', 'rmse'],
      blocks: [

        {
          kind: 'text',
          body: 'Classification asks whether you were right. Regression asks how far off you were. The measure you choose decides which kind of wrongness you are willing to accept, so it says something about the problem, not just about the model.',
        },
        {
          kind: 'visual',
          id: 'metric-sensitivity',
          caption: 'Watch RMSE pull away from MAE as one prediction drifts further off.',
        },
        {
          kind: 'text',
          body: 'The difference between the two common choices comes down to squaring. **MAE** averages the size of the errors, so being off by 10 is exactly twice as bad as being off by 5. **RMSE** squares them first, so being off by 10 is four times as bad. If one big miss is much worse than several small ones (a delivery estimate two hours out, a medicine dose, a load on a bridge), RMSE fits. If every unit of error costs the same, MAE fits.',
        },
        {
          kind: 'math',
          expr: 'MAE = mean(|y − ŷ|)      RMSE = sqrt(mean((y − ŷ)²))',
          note: 'Both are in the same units as the thing you predict, so either can be told straight to a non-technical person: \'on average we are 4.2 minutes off\'.',
        },
        {
          kind: 'heading',
          text: 'Why R² is not an accuracy score',
        },
        {
          kind: 'text',
          body: 'R² compares your model with the simplest possible baseline: always predicting the average. An R² of 0.8 means you removed 80% of the variation that baseline left behind. It has no units, so you can compare it across problems, but it also goes up whenever you add a feature, even a random one, which is why **adjusted R²** exists. A negative R² is not a bug. It means you are doing worse than just predicting the average, which is worth knowing.',
        },
        {
          kind: 'heading',
          text: 'When percentages mislead',
        },
        {
          kind: 'text',
          body: '**MAPE** gives the error as a percentage of the true value. That feels natural until the true value is close to zero. Then a tiny error becomes a huge percentage, and the smallest cases take over the measure. It is also lopsided: predicting too high can cost at most 100%, while predicting too low has no limit, so it quietly rewards models that guess low.',
        },
        {
          kind: 'note',
          tone: 'tip',
          title: 'Always report against a baseline',
          body: 'An RMSE of 12 means nothing on its own. Report it next to a simple baseline: the average, or last week\'s value for a time series. \'RMSE 12 against a baseline of 31\' is a result, while \'RMSE 12\' is just a number. The other habit worth keeping is plotting the errors against the predictions. Any pattern there means there is something the model has not picked up.',
        },
        {
          kind: 'table',
          head: ['Metric', 'Units', 'Outliers', 'Reads as'],
          rows: [
            ['MAE', 'Same as target', 'Treated linearly', 'Average miss, in rupees/degrees/days'],
            ['MSE', 'Target squared', 'Punished heavily', 'Optimisation target, hard to interpret'],
            ['RMSE', 'Same as target', 'Punished heavily', 'Like MAE, but the large errors dominate'],
            ['R²', 'None (0–1, can go negative)', 'Indirect', 'Fraction of variance explained'],
            ['MAPE', 'Percent', 'Explodes near zero', 'Error as a percentage. Avoid it if the true value can be near zero'],
          ],
        },
        {
          kind: 'text',
          body: 'When RMSE is much bigger than MAE, the errors have a long tail: most predictions are fine and a few are badly wrong. That gap tells you something, so report both.',
        },
        {
          kind: 'code',
          lang: 'python',
          code: `from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score

pred = model.predict(X_test)

mae = mean_absolute_error(y_test, pred)
rmse = mean_squared_error(y_test, pred) ** 0.5

print(f"MAE  {mae:,.0f}")        # MAE  18,420
print(f"RMSE {rmse:,.0f}")       # RMSE 41,880  -> a few large misses
print(f"R2   {r2_score(y_test, pred):.3f}")`,
        },
        {
          kind: 'note',
          tone: 'warn',
          title: 'A negative R² is possible, and it means something',
          body: 'R² compares your model with predicting the average every time. Below zero means you are doing worse than that constant guess. It usually points to leakage during training, data that has changed, or a bug in the code that makes predictions.',
        },
        {
          kind: 'quiz',
          quiz: {
            id: 'reg-1',
            prompt: 'House prices with a handful of luxury properties. You care about typical accuracy. Which metric?',
            options: ['RMSE', 'MAE', 'MSE', 'MAPE'],
            answer: 1,
            explanation:
              'RMSE and MSE would be dominated by the few mansions. MAE gives the typical miss in money, which is the question being asked.',
          },
        },
      ],
      resources: [
        { label: 'scikit-learn regression metrics', url: 'https://scikit-learn.org/stable/modules/model_evaluation.html#regression-metrics', kind: 'docs' },
      ],
      related: ['classification-metrics', 'linear-and-logistic-regression'],
    },
    {
      slug: 'validation-strategy',
      title: 'Splits, leakage and honest evaluation',
      module: 'evaluation',
      level: 'intermediate',
      minutes: 11,
      summary: 'Train, validation and test sets, the kinds of leakage, and how to split data the way the model will really be used.',
      why: 'Most stories of \'great model, terrible in production\' are about the split, not the model. Leakage is the single most expensive mistake in applied machine learning.',
      prerequisites: ['overfitting-and-regularisation'],
      outcomes: [
        'Explain the separate job of each of the three splits',
        'Name four kinds of leakage and how to catch each one',
        'Design a split that matches how the model will actually be used',
      ],
      tags: ['leakage', 'validation', 'splits'],
      blocks: [

        {
          kind: 'text',
          body: 'A test score is a forecast of how the model will do on data it has not seen. The split is what keeps that forecast honest, and almost every inflated result in machine learning comes from a split that quietly let the model see something it should not have.',
        },
        {
          kind: 'visual',
          id: 'walk-forward',
          caption: 'Why random folds leak on time-ordered data, and what walk-forward splitting does instead.',
        },
        {
          kind: 'text',
          body: 'The standard setup is three sets. **Train** is where the model learns its parameters. **Validation** is where you choose between models and settings. **Test** is used once, at the end, to report a number. Keeping validation and test separate matters for a subtle reason: if you pick the model that scores best on a set, that score no longer tells you anything neutral, because you optimised for it. Run forty experiments against your test set and you have fitted to it by hand.',
        },
        {
          kind: 'heading',
          text: 'When a random split is the wrong choice',
        },
        {
          kind: 'text',
          body: 'A random split assumes rows are independent and interchangeable. Often they are not, and then a random split leaks information:',
        },
        {
          kind: 'list',
          items: [
            '**Time matters.** Shuffle a time series and the model learns from the future to predict the past. Split by date instead.',
            '**Rows belong to groups.** Several scans from one patient, several sessions from one user, several photos of one product. If the same group shows up on both sides, the model can learn to recognise the group instead of the pattern. Split by group.',
            '**One class is rare.** A random split can leave a fold with almost none of the rare class. Use a stratified split so every fold keeps the same class mix.',
            '**There are near-duplicates.** Scraped data often has the same record twice. Remove duplicates before splitting, or the test set is partly the training set.',
          ],
        },
        {
          kind: 'heading',
          text: 'Why use cross-validation, and when not to',
        },
        {
          kind: 'text',
          body: 'A single validation split gives one noisy estimate, and on a small dataset the number changes depending on which rows ended up where. K-fold repeats the split k times so every row is used for validation exactly once. That gives you both an average and a spread. People ignore the spread, but it is the part that matters: if two models differ by less than the variation between folds, they are not really different.',
        },
        {
          kind: 'note',
          tone: 'warn',
          title: 'The pipeline is not optional',
          body: 'Scaling, filling in missing values or encoding before you split leaks facts about the test data into training. Putting every step inside a pipeline, and passing the pipeline to cross-validation, makes this impossible instead of something you have to remember.',
        },
        {
          kind: 'list',
          items: [
            '**Training set**: where the model learns its parameters.',
            '**Validation set**: where you choose settings, features and thresholds. You look at it many times.',
            '**Test set**: used once, at the end, to report results. Every decision you make based on it uses up its independence.',
          ],
        },
        { kind: 'heading', text: 'Four kinds of leakage' },
        {
          kind: 'table',
          head: ['Kind', 'Example', 'Caught by'],
          rows: [
            ['Preprocessing leakage', 'Fitting a scaler or imputer on all the rows before splitting', 'Doing all the preprocessing inside a pipeline'],
            ['Target leakage', 'A feature that only exists after the outcome has happened', 'Asking when each feature becomes known in real life'],
            ['Duplicate leakage', 'Almost identical rows in both the training and test sets', 'Deduplicating; grouping by entity'],
            ['Temporal leakage', 'Training on the future to predict the past', 'Time-ordered splits'],
          ],
        },
        {
          kind: 'note',
          tone: 'tip',
          title: 'Make the split look like real use',
          body: 'If the model will score new customers, hold back whole customers. If it will forecast next week, hold back the most recent weeks. If it will read documents from a new client, hold back a whole client. The split is a rehearsal of the real job.',
        },
        {
          kind: 'code',
          lang: 'python',
          caption: 'Grouped split: no customer, patient or item appears on both sides',
          code: `from sklearn.model_selection import GroupShuffleSplit

splitter = GroupShuffleSplit(n_splits=1, test_size=0.2, random_state=42)
train_idx, test_idx = next(splitter.split(X, y, groups=df["customer_id"]))

assert set(df.loc[train_idx, "customer_id"]).isdisjoint(df.loc[test_idx, "customer_id"])`,
        },
        {
          kind: 'quiz',
          quiz: {
            id: 'val-1',
            prompt: 'A medical model scores 0.97 in validation and 0.68 in the clinic. Most likely cause?',
            options: [
              'The clinic’s hardware is slower',
              'Scans from the same patient ended up in both training and validation',
              'The learning rate was too low',
              'Not enough epochs',
            ],
            answer: 1,
            explanation:
              'If each patient has several images and they are split at random, the model learns to recognise patients instead of the disease. Splitting by patient id makes validation match the real task.',
          },
        },
      ],
      resources: [
        { label: 'scikit-learn: common pitfalls', url: 'https://scikit-learn.org/stable/common_pitfalls.html', kind: 'docs' },
      ],
      related: ['classification-metrics', 'monitoring-and-drift'],
    },
  ],
};
