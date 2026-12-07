import { Module } from '../../core/models/content.models';

export const machineLearningModule: Module = {
  slug: 'machine-learning',
  title: 'Machine Learning',
  short: 'ML',
  stage: 4,
  level: 'intermediate',
  tagline: 'Supervised and unsupervised learning, and the ideas that carry over to everything after.',
  description:
    'Classical machine learning is not a stepping stone you discard once you reach deep learning. ' +
    'It is where the vocabulary comes from: loss, generalisation, bias and variance, ' +
    'regularisation, validation, and it is still the right answer for most tabular problems.',
  topics: [
    {
      slug: 'ml-fundamentals',
      title: 'What learning means',
      module: 'machine-learning',
      level: 'beginner',
      minutes: 8,
      summary: 'Features, labels, training, prediction, loss and generalisation, all in one clear picture.',
      why: 'Machine learning means fitting a function to examples so that it works on examples you have not seen. Every technique later on is a variation on that sentence, so it pays to be precise about it.',
      prerequisites: ['calculus-and-gradients', 'cleaning-and-preprocessing'],
      outcomes: [
        'Clearly tell apart training, prediction and evaluation',
        'Explain what a loss function does',
        'Say what generalisation means, and why it is the only thing that matters',
      ],
      tags: ['fundamentals', 'training', 'loss'],
      blocks: [
        {
          kind: 'text',
          body: 'Ordinary programming means writing rules: if the amount is over ₹50,000 and the card is new, flag it. Machine learning flips that around. You give it examples together with the right answers, and it works out the rules itself. That pays off when the rules are too many or too fuzzy to write by hand, like telling a cat from a dog or spotting a fraudulent payment among millions of honest ones.',
        },
        { kind: 'flow', id: 'ml-fundamentals' },
        {
          kind: 'table',
          head: ['Term', 'Meaning'],
          rows: [
            ['Feature (X)', 'An input the model can see'],
            ['Label (y)', 'The answer you want predicted'],
            ['Model', 'A function with adjustable numbers that turns X into a prediction'],
            ['Loss', 'A number that measures how wrong a prediction is'],
            ['Training', 'Adjusting the numbers to lower the loss on examples you already have'],
            ['Inference', 'Running the trained model on new inputs'],
            ['Generalisation', 'How well it does on data never used for training'],
          ],
        },
        {
          kind: 'text',
          body: 'Three kinds of problem cover nearly everything. **Supervised** learning has labels (classification and regression). **Unsupervised** learning has no labels (clustering and reducing dimensions). **Reinforcement** learning has an agent acting to earn rewards. Most commercial machine learning is supervised.',
        },
        { kind: 'heading', text: 'The loss function is the specification' },
        {
          kind: 'table',
          head: ['Task', 'Loss', 'Penalises'],
          rows: [
            ['Regression', 'Mean squared error', 'Punishes big errors much more (squared), so it is sensitive to outliers'],
            ['Regression', 'Mean absolute error', 'Punishes all errors evenly, so it copes well with outliers'],
            ['Binary classification', 'Binary cross-entropy', 'Confident wrong answers heavily'],
            ['Multi-class', 'Categorical cross-entropy', 'Same as above, across a softmax probability spread'],
          ],
        },
        {
          kind: 'note',
          tone: 'info',
          title: 'The model optimises the loss, but you care about the metric',
          body: 'They are often different. You might train with cross-entropy but be judged on recall at a fixed precision. Keep both in mind: the loss guides the learning, and the metric decides whether to ship.',
        },
        { kind: 'visual', id: 'bias-variance', caption: 'Model complexity against error: the curve every project moves along.' },
        {
          kind: 'quiz',
          quiz: {
            id: 'mlf-1',
            prompt: 'A model scores 0.98 on training data and 0.61 on held-out data. What is happening?',
            options: [
              'Underfitting, because the model is too simple',
              'Overfitting, because it memorised the training set',
              'The learning rate is too low',
              'The labels are wrong',
            ],
            answer: 1,
            explanation:
              'A big gap between training performance and performance on held-back data is exactly what overfitting means. The fixes are more data, fewer parameters or regularisation, not more training.',
          },
        },
      ],
      resources: [
        { label: 'scikit-learn: getting started', url: 'https://scikit-learn.org/stable/getting_started.html', kind: 'docs' },
        { label: 'Google Machine Learning Crash Course', url: 'https://developers.google.com/machine-learning/crash-course', kind: 'course' },
      ],
      related: ['overfitting-and-regularisation', 'classification-metrics'],
    },
    {
      slug: 'linear-and-logistic-regression',
      title: 'Linear and logistic regression',
      module: 'machine-learning',
      level: 'beginner',
      minutes: 9,
      summary: 'The two models worth trying first, and the only ones whose numbers you can read directly.',
      why: 'Linear models are fast, easy to explain, and a real baseline. If a gradient boosting model cannot beat logistic regression by a clear margin, the extra complexity is not paying for itself.',
      prerequisites: ['ml-fundamentals'],
      outcomes: [
        'Fit and explain a linear model and a logistic model',
        'Explain what a logistic model really outputs',
        'Apply L1 and L2 regularisation and say what each one does',
      ],
      tags: ['regression', 'classification', 'baseline'],
      blocks: [
        {
          kind: 'text',
          body: 'Linear regression is the simplest useful model there is, and it is worth learning well because so much else builds on it. It predicts a number by adding up the features, each multiplied by a weight it has learned. Its big advantage is that you can read the weights directly and explain every prediction.',
        },
        {
          kind: 'math',
          expr: 'ŷ = w₁x₁ + w₂x₂ + ... + wₙxₙ + b',
          note: 'Linear regression is a weighted sum. Each weight is how much the prediction changes when that feature goes up by one, with the other features held fixed.',
        },
        {
          kind: 'text',
          body: 'Take a concrete case: predicting a flat\'s rent from its size and distance to the station. If the model learns +₹40 per square foot and -₹1,500 per kilometre, those two numbers are the whole model. Training means finding the weights that make the predictions as close as possible to the real rents.',
        },
        {
          kind: 'visual',
          id: 'sigmoid',
          caption: 'A score with no limits becomes a probability, and only a threshold turns it into a class.',
        },
        {
          kind: 'text',
          body: 'Logistic regression takes the same weighted sum and squashes it through a sigmoid into the range 0 to 1, giving a **probability** instead of a class. The class comes afterwards, by comparing with a threshold you choose. 0.5 is just a default, not a rule.',
        },
        {
          kind: 'math',
          expr: 'p = 1 / (1 + e^-(w·x + b))',
        },
        {
          kind: 'code',
          lang: 'python',
          caption: 'Reading the coefficients',
          code: `import numpy as np
from sklearn.linear_model import LogisticRegression

model = LogisticRegression(C=1.0, max_iter=1000).fit(X_train, y_train)

# Odds ratio per feature: exp(coefficient). Above 1 pushes towards the positive
# class, below 1 pushes away from it.
for name, coef in zip(feature_names, model.coef_[0]):
    print(f"{name:>22}  {np.exp(coef):.2f}x odds")

probs = model.predict_proba(X_test)[:, 1]   # probabilities, not classes
preds = (probs > 0.35).astype(int)          # threshold chosen for recall`,
        },
        { kind: 'heading', text: 'Regularisation' },
        {
          kind: 'text',
          body: 'Regularisation adds a penalty for large weights, so the model prefers simpler explanations. Without it, a model with many features will happily give big weights to noise that happened to line up with the target in the training data.',
        },
        {
          kind: 'table',
          head: ['Penalty', 'Effect', 'Use when'],
          rows: [
            ['L2 (ridge)', 'Shrinks all weights smoothly', 'Default; correlated features'],
            ['L1 (lasso)', 'Pushes some weights all the way to zero', 'You want feature selection'],
            ['Elastic net', 'A mix of both', 'Many related features, and you also want some weights at zero'],
          ],
        },
        {
          kind: 'note',
          tone: 'warn',
          title: 'Scale before you regularise',
          body: 'A penalty on weight size makes no sense if one feature is in rupees and another in years. The penalty lands on whichever one happens to have small units. Standardise inside the pipeline.',
        },
        {
          kind: 'quiz',
          quiz: {
            id: 'lin-2',
            prompt: 'Logistic regression outputs 0.62 for a customer. What does that mean?',
            options: [
              'The model is 62% confident in its own design',
              'The estimated probability of the positive class is 0.62',
              '62% of similar customers were in the training set',
              'The prediction is class 62',
            ],
            answer: 1,
            explanation:
              'It is a rough probability estimate for the positive class. Turning it into a decision needs a threshold, and that threshold is a business choice about the cost of each kind of mistake.',
          },
        },
      ],
      resources: [
        { label: 'scikit-learn linear models', url: 'https://scikit-learn.org/stable/modules/linear_model.html', kind: 'docs' },
        { label: 'An Introduction to Statistical Learning (free PDF)', url: 'https://www.statlearning.com/', kind: 'book' },
      ],
      related: ['classification-metrics', 'overfitting-and-regularisation'],
    },
    {
      slug: 'trees-and-ensembles',
      title: 'Decision trees, random forests and gradient boosting',
      module: 'machine-learning',
      level: 'intermediate',
      minutes: 10,
      summary: 'Why groups of trees still win on table data, and how bagging differs from boosting.',
      why: 'For structured table data, gradient-boosted trees have been the best approach for years. Knowing when to use them, and how they differ from a random forest, is knowledge that gets you hired.',
      prerequisites: ['ml-fundamentals'],
      outcomes: [
        'Explain how a tree chooses where to split',
        'Say how bagging and boosting differ',
        'Tune the few settings that really matter',
      ],
      tags: ['trees', 'xgboost', 'ensembles', 'tabular'],
      blocks: [
        {
          kind: 'text',
          body: 'A decision tree asks a series of yes/no questions about thresholds. At each step it picks the feature and cut-off that best separate the target, measured by Gini impurity or entropy for classification, or by how much the spread drops for regression. One deep tree fits the training data almost perfectly and handles new data badly.',
        },
        {
          kind: 'text',
          body: 'Think of a tree as a game of twenty questions. "Is monthly spend above 500?" If yes, "Has the customer been with us under six months?" Each answer narrows things down until a leaf gives the prediction. The trouble is that a tree allowed to keep asking questions will end up with a leaf for nearly every training row, which is memorising, not learning.',
        },
        { kind: 'visual', id: 'tree-splits', caption: 'A tree cuts the feature space into rectangles, and a group of trees averages many of them.' },
        {
          kind: 'text',
          body: 'The fix is to combine many trees. A **random forest** grows hundreds of deep trees, each on a slightly different random sample of the data, and lets them vote. Their individual mistakes point in different directions and largely cancel out. **Gradient boosting** builds small, simple trees one at a time, where each new tree focuses on the rows the earlier ones got wrong. For tables of business data, boosting is usually the strongest model you can train, and the one to beat.',
        },
        {
          kind: 'table',
          head: ['', 'Random forest (bagging)', 'Gradient boosting'],
          rows: [
            ['How trees are built', 'Separately, side by side, each on a random resample of the data', 'One after another, each tree fixing the mistakes of the ones before'],
            ['Tree depth', 'Deep, low bias, high variance', 'Shallow and too simple on their own, corrected by the sequence'],
            ['Reduces', 'Variance', 'Bias'],
            ['Overfits if', 'Rarely: more trees is safe', 'Too many rounds, or too high a learning rate'],
            ['Tuning effort', 'Low', 'Moderate: worth it'],
            ['Typical accuracy', 'Strong', 'Usually the best choice for table data'],
          ],
        },
        {
          kind: 'code',
          lang: 'python',
          caption: 'Gradient boosting with early stopping',
          code: `from sklearn.ensemble import HistGradientBoostingClassifier
from sklearn.metrics import roc_auc_score

model = HistGradientBoostingClassifier(
    learning_rate=0.05,      # smaller needs more trees but generalises better
    max_depth=None,
    max_leaf_nodes=31,       # the real capacity dial
    l2_regularization=1.0,
    early_stopping=True,     # stops when validation loss stops improving
    validation_fraction=0.1,
    random_state=42,
).fit(X_train, y_train)

print(model.n_iter_, "trees kept")
print(roc_auc_score(y_test, model.predict_proba(X_test)[:, 1]).round(4))`,
        },
        {
          kind: 'list',
          items: [
            '**XGBoost, LightGBM, CatBoost**: three mature boosting libraries. CatBoost handles categories without extra work, LightGBM is fastest on data with many columns, and XGBoost is the most widely used. Tuning matters more than which one you pick.',
            '**No scaling needed**: splits depend on the order of values, not their size.',
            '**Feature importance does not mean cause**: it shows what the model used, not what drives the outcome. Use permutation importance or SHAP if you need to explain a prediction.',
          ],
        },
        {
          kind: 'quiz',
          quiz: {
            id: 'tree-1',
            prompt: 'You lower the boosting learning rate from 0.3 to 0.05. What else must change?',
            options: [
              'Nothing',
              'Increase the number of trees, because each one now adds less',
              'Reduce the number of features',
              'Switch to a random forest',
            ],
            answer: 1,
            explanation:
              'Learning rate and number of rounds trade off directly. A smaller rate takes smaller steps, so it needs more rounds, which is why early stopping on a validation set is the practical way to set both.',
          },
        },
      ],
      resources: [
        { label: 'scikit-learn ensembles', url: 'https://scikit-learn.org/stable/modules/ensemble.html', kind: 'docs' },
        { label: 'XGBoost documentation', url: 'https://xgboost.readthedocs.io/en/stable/', kind: 'docs' },
        { label: 'LightGBM documentation', url: 'https://lightgbm.readthedocs.io/en/stable/', kind: 'docs' },
      ],
      related: ['feature-engineering', 'overfitting-and-regularisation'],
    },
    {
      slug: 'svm-knn-and-naive-bayes',
      title: 'SVM, KNN and Naive Bayes',
      module: 'machine-learning',
      level: 'intermediate',
      minutes: 8,
      summary: 'Three classic models that are still the right tool in certain situations you can recognise.',
      why: 'These come up all the time in interviews and now and then in production. Each one is built on a different idea worth knowing: margins, neighbours, and assuming features are independent.',
      prerequisites: ['linear-and-logistic-regression', 'probability-and-statistics'],
      outcomes: [
        'Explain the margin idea behind SVMs and what a kernel adds',
        'Say why KNN has no training step, and what that costs',
        'Explain the \'naive\' assumption, and why it works anyway',
      ],
      tags: ['svm', 'knn', 'naive bayes'],
      blocks: [
        { kind: 'heading', text: 'Support vector machines' },
        {
          kind: 'text',
          body: 'An SVM looks for the boundary with the widest gap between the classes, set only by the points closest to it (the support vectors). A **kernel** lets it draw a curved boundary by acting as if the features were mapped into a higher-dimensional space, without ever building that space. Strong on small, clean datasets with many features, and slow beyond about a hundred thousand rows.',
        },
        { kind: 'heading', text: 'K-nearest neighbours' },
        {
          kind: 'text',
          body: 'KNN keeps the training set and classifies a new point by a vote among its `k` nearest neighbours. There is no training, and all the cost comes when predicting, which makes it a poor fit when answers must be fast. It is still a useful baseline, and the idea that vector search grew out of.',
        },
        {
          kind: 'note',
          tone: 'warn',
          title: 'Distance stops working in high dimensions',
          body: 'With hundreds of features, all the distances between points end up almost the same, and \'nearest\' stops meaning anything. Reduce the number of dimensions first, or use a model that does not rely on raw distance.',
        },
        { kind: 'heading', text: 'Naive Bayes' },
        {
          kind: 'text',
          body: 'Uses Bayes\' theorem while assuming every feature is independent once you know the class. That assumption is clearly false for text, since words are linked, yet the model is still a strong, near-instant spam and topic classifier. The ranking of probabilities survives the wrong assumption even when the values themselves do not.',
        },
        {
          kind: 'code',
          lang: 'python',
          caption: 'A complete spam baseline in six lines',
          code: `from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.naive_bayes import MultinomialNB
from sklearn.pipeline import make_pipeline

model = make_pipeline(TfidfVectorizer(ngram_range=(1, 2), min_df=2), MultinomialNB())
model.fit(train_texts, train_labels)

print(model.score(test_texts, test_labels))
print(model.predict(["claim your free prize now"]))  # [1]`,
        },
        {
          kind: 'quiz',
          quiz: {
            id: 'clf-1',
            prompt: 'Which model needs no training time but the most prediction time?',
            options: ['SVM with an RBF kernel', 'K-nearest neighbours', 'Naive Bayes', 'Logistic regression'],
            answer: 1,
            explanation:
              'KNN is a \'lazy\' learner: fitting just stores the data, and every prediction searches through it. That trade-off is exactly what the approximate nearest-neighbour indexes in vector databases exist to fix.',
          },
        },
      ],
      resources: [
        { label: 'scikit-learn SVM guide', url: 'https://scikit-learn.org/stable/modules/svm.html', kind: 'docs' },
        { label: 'scikit-learn Naive Bayes', url: 'https://scikit-learn.org/stable/modules/naive_bayes.html', kind: 'docs' },
      ],
      related: ['vector-search-and-hybrid', 'bag-of-words-and-tfidf'],
    },
    {
      slug: 'unsupervised-learning',
      title: 'Clustering and dimensionality reduction',
      module: 'machine-learning',
      level: 'intermediate',
      minutes: 9,
      summary: 'K-means, hierarchical clustering, DBSCAN and PCA: finding structure without labels.',
      why: 'Labels are expensive. Unsupervised methods let you group customers, compress features, spot anomalies and draw high-dimensional embeddings, and all of these show up again when working with language models.',
      prerequisites: ['ml-fundamentals', 'numpy-arrays'],
      outcomes: [
        'Choose between k-means, hierarchical clustering and DBSCAN',
        'Explain what PCA keeps and what it throws away',
        'Judge a clustering when there are no right answers to compare with',
      ],
      tags: ['clustering', 'pca', 'unsupervised'],
      blocks: [
        {
          kind: 'text',
          body: 'Sometimes you have data but no labels. Nobody has marked which customers belong together or what the "types" of support tickets are. Unsupervised learning looks for structure on its own: groups of similar items (clustering), or a smaller set of directions that capture most of the variation (dimensionality reduction). It is mostly used for exploring data and preparing it, not as a final product.',
        },
        {
          kind: 'table',
          head: ['Method', 'Assumes', 'Needs k?', 'Handles noise'],
          rows: [
            ['K-means', 'Round, similarly sized clusters', 'Yes', 'No, every point joins some cluster'],
            ['Hierarchical', 'A nested structure exists', 'No (cut the dendrogram)', 'Poorly'],
            ['DBSCAN', 'Clusters are dense regions', 'No (needs eps, min_samples)', 'Yes: labels outliers as noise'],
            ['Gaussian mixture', 'Clusters are Gaussian blobs', 'Yes', 'Soft assignment'],
          ],
        },
        {
          kind: 'text',
          body: 'Every method makes an assumption about what a "group" looks like, and it will find groups of that kind even when they are not really there. So choose a method whose assumption fits your data\'s shape. When in doubt, plot the data first.',
        },
        {
          kind: 'text',
          body: 'K-means makes clusters as tight as possible by repeating two steps: give each point to its nearest centre, then move each centre to the average of its points. It is fast, and it will happily split one long, stretched cluster into three, because to k-means a cluster is always a round blob.',
        },
        {
          kind: 'visual',
          id: 'kmeans',
          caption: 'Assign, move, repeat, until no point changes cluster.',
        },
        { kind: 'heading', text: 'PCA' },
        {
          kind: 'text',
          body: 'Principal component analysis finds the directions, at right angles to each other, along which the data varies most, and describes the data using those directions. Keeping the first few gives a compact version. What it throws away is variation, which is not always the same thing as noise. Use it to compress features, untangle related inputs, or flatten embeddings to 2-D for a chart.',
        },
        {
          kind: 'code',
          lang: 'python',
          caption: 'Choosing k, and checking it with a silhouette score',
          code: `from sklearn.cluster import KMeans
from sklearn.decomposition import PCA
from sklearn.metrics import silhouette_score

reduced = PCA(n_components=0.95, random_state=0).fit_transform(X_scaled)
print(reduced.shape[1], "components keep 95% of the variance")

for k in range(2, 7):
    labels = KMeans(n_clusters=k, n_init=10, random_state=0).fit_predict(reduced)
    print(k, round(silhouette_score(reduced, labels), 3))`,
        },
        {
          kind: 'note',
          tone: 'info',
          title: 'Clusters are hypotheses, not findings',
          body: 'K-means returns k clusters for any k, even on pure noise. Check with a silhouette score or elbow curve, then make sure the clusters mean something to a subject expert before building anything on them.',
        },
        {
          kind: 'quiz',
          quiz: {
            id: 'unsup-1',
            prompt: 'Your data has two crescent-shaped interleaved clusters. K-means fails. Better choice?',
            options: ['More clusters', 'DBSCAN', 'PCA then k-means', 'Logistic regression'],
            answer: 1,
            explanation:
              'K-means can only divide space into rounded regions around centres. DBSCAN grows clusters through areas where points are packed closely, so it can follow any shape.',
          },
        },
      ],
      resources: [
        { label: 'scikit-learn clustering', url: 'https://scikit-learn.org/stable/modules/clustering.html', kind: 'docs' },
        { label: 'scikit-learn decomposition (PCA)', url: 'https://scikit-learn.org/stable/modules/decomposition.html', kind: 'docs' },
      ],
      related: ['embeddings-explained', 'vector-search-and-hybrid'],
    },
    {
      slug: 'overfitting-and-regularisation',
      title: 'Overfitting, bias, variance and cross-validation',
      module: 'machine-learning',
      level: 'intermediate',
      minutes: 11,
      summary: 'The central tension of the field, and the tools for managing it.',
      why: 'Every modelling choice (how complex the model is, how strong the regularisation, how much data, when to stop training) is a position on the bias-variance trade-off. This topic carries over unchanged to deep learning and to fine-tuning language models.',
      prerequisites: ['ml-fundamentals'],
      outcomes: [
        'Spot underfitting and overfitting from two numbers',
        'Pick a cross-validation method that suits the data',
        'Tune settings without contaminating the test set',
      ],
      tags: ['overfitting', 'bias-variance', 'cross-validation'],
      blocks: [
        { kind: 'flow', id: 'overfitting-and-regularisation' },

        {
          kind: 'text',
          body: 'Overfitting is the main failure in machine learning, and it is not a bug. It is what you get when a model does exactly what you asked. You asked it to keep training error as low as possible, and a model with enough capacity can do that by memorising, which is perfect on the examples and useless on anything new.',
        },
        {
          kind: 'text',
          body: 'The clue is the gap between training error and validation error. Both high: the model is too simple to capture the pattern, which is underfitting. Training low and validation high: it is memorising. Both low and close together: you are done, as long as the split was honest.',
        },
        {
          kind: 'heading',
          text: 'Why a penalty helps',
        },
        {
          kind: 'text',
          body: 'Memorising usually needs large, finely balanced weights: extreme numbers that cancel each other out to reproduce individual points. Adding the size of the weights to the loss makes that expensive, so the model only keeps a large weight if it buys enough accuracy to pay for itself. That is all regularisation is: a price on complexity.',
        },
        {
          kind: 'math',
          expr: 'L_total = L_data + λ · penalty(w)',
          note: 'λ sets the exchange rate between fitting the data and staying simple. Too low and nothing changes, too high and the model underfits. It is a setting you choose using validation data.',
        },
        {
          kind: 'text',
          body: '**L2** squares the weights, which punishes big ones hardest and shrinks everything smoothly towards zero without reaching it. It is the sensible default. **L1** uses the size of each weight, and the way it works pushes some weights exactly to zero, so it picks features as a side effect. **Elastic net** mixes the two, and is the usual choice when features are related to each other.',
        },
        {
          kind: 'heading',
          text: 'The other levers',
        },
        {
          kind: 'text',
          body: 'More training data is the most effective regulariser there is, and the one most often available. **Early stopping** ends training when validation error starts to rise, which costs nothing. **Dropout** randomly switches off units during training so the network cannot depend on any single path. **Making the model simpler** (fewer trees, shallower trees, fewer features) tackles the cause instead of the symptom.',
        },
        {
          kind: 'note',
          tone: 'warn',
          title: 'Overfitting the validation set',
          body: 'Tune settings against a validation set for long enough and you overfit to that too, by picking rather than by training. The validation score creeps up while real performance stays the same. That is why the test set is kept untouched, and why a result that only shows up after fifty experiments deserves suspicion.',
        },
        {
          kind: 'table',
          head: ['Training score', 'Validation score', 'Diagnosis', 'Fix'],
          rows: [
            ['Low', 'Low', 'Underfitting (high bias)', 'More capacity, better features, or longer training'],
            ['High', 'Much lower', 'Overfitting (high variance)', 'More data, regularisation, less capacity, or early stopping'],
            ['High', 'High', 'Healthy', 'Confirm the result on the untouched test set'],
            ['Low', 'High', 'A bug', 'Check your split, look for leakage, and check the metric code'],
          ],
        },
        { kind: 'visual', id: 'bias-variance', caption: 'Total error splits into bias, variance and noise that cannot be removed.' },
        { kind: 'heading', text: 'Cross-validation' },
        {
          kind: 'list',
          items: [
            '**K-fold**: split the data into k parts, train on k-1 of them, validate on the last one, and rotate. The default.',
            '**Stratified k-fold**: keeps the same class mix in every fold. A must when one class is rare.',
            '**Group k-fold**: keeps all the rows for one patient, customer or document inside a single fold, so the model cannot see the same one in both training and validation.',
            '**Time-series split**: always train on the past and validate on the future. A random split on time-ordered data leaks the future and gives a fantasy score.',
          ],
        },
        {
          kind: 'code',
          lang: 'python',
          caption: 'Search for settings inside cross-validation, then score once on the test set',
          code: `from sklearn.model_selection import GridSearchCV, StratifiedKFold, train_test_split

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, stratify=y, random_state=42
)

search = GridSearchCV(
    pipeline,
    {"clf__C": [0.01, 0.1, 1, 10]},
    cv=StratifiedKFold(5, shuffle=True, random_state=42),
    scoring="average_precision",
    n_jobs=-1,
).fit(X_train, y_train)

print(search.best_params_, round(search.best_score_, 4))
print("held out:", round(search.score(X_test, y_test), 4))   # touched once`,
        },
        {
          kind: 'note',
          tone: 'warn',
          title: 'You can only really use the test set once',
          body: 'Every time you look at the test score and change something, you use up a little of its independence. Tune on the validation folds, and use the test set to report results, not to make decisions.',
        },
        {
          kind: 'quiz',
          quiz: {
            id: 'cv-split',
            prompt: 'You are predicting next month’s demand from historical sales. Which split?',
            options: [
              'Random 80/20',
              'Stratified k-fold',
              'Time-series split: train on earlier periods and validate on later ones',
              'Leave-one-out',
            ],
            answer: 2,
            explanation:
              'A random split lets the model train on July and validate on June, using the future to predict the past. Only a split that always moves forward in time measures what you will actually be asked to do.',
          },
        },
      ],
      resources: [
        { label: 'scikit-learn cross-validation', url: 'https://scikit-learn.org/stable/modules/cross_validation.html', kind: 'docs' },
        { label: 'scikit-learn model selection', url: 'https://scikit-learn.org/stable/modules/grid_search.html', kind: 'docs' },
      ],
      related: ['validation-strategy', 'regularising-deep-networks'],
    },
    {
      slug: 'anomaly-detection',
      title: 'Anomaly and outlier detection',
      module: 'machine-learning',
      level: 'intermediate',
      minutes: 10,
      summary:
        'Finding the rare, the broken and the fraudulent when you have almost no examples of them, and usually no labels at all.',
      why: 'Fraud, equipment failure and break-ins share a pattern that breaks normal classification. The positive class is a tiny fraction of a percent, the examples you do have do not look like the next one, and often nobody labelled anything. A classifier that always says \'normal\' scores 99.9% accuracy and is worthless.',
      prerequisites: ['ml-fundamentals', 'unsupervised-learning'],
      outcomes: [
        'Choose whether to treat a rare-event problem as supervised, semi-supervised or unsupervised',
        'Explain how isolation forest, one-class SVM and LOF each decide what is \'unusual\'',
        'Set a threshold from how many cases you expect, instead of from a score',
        'Say why precision at k is the measure that operations teams really care about',
      ],
      tags: ['anomaly detection', 'isolation forest', 'outliers', 'fraud'],
      blocks: [
        {
          kind: 'text',
          body: 'Start by working out what you actually have. If you have a fair number of labelled anomalies, it is an **imbalanced classification** problem and the tools from that stage apply. If you only have normal data, it is **novelty detection**. If you have unlabelled data that probably already contains some anomalies, it is **outlier detection**. Each one needs different algorithms.',
        },
        {
          kind: 'visual',
          id: 'isolation',
          caption: 'Random cuts separate the outlier in two splits, while the crowded point takes nine.',
        },
        {
          kind: 'table',
          head: ['Method', 'How it defines unusual', 'Where it fits'],
          rows: [
            ['Isolation forest', 'Points that random splits cut off quickly', 'The default first try. Scales well and assumes little'],
            ['One-class SVM', 'Points outside a learned boundary drawn around normal data', 'Clean training data, with no anomalies mixed in'],
            ['Local outlier factor', 'Points in a sparser area than the points around them', 'Clusters of differing density'],
            ['Gaussian / elliptic envelope', 'Points that are very unlikely under a fitted distribution', 'Roughly normal, low-dimensional data'],
            ['Autoencoder reconstruction error', 'Points the model cannot reconstruct', 'High-dimensional data: images, signals'],
          ],
        },
        { kind: 'heading', text: 'Why isolation forest is the sensible default' },
        {
          kind: 'text',
          body: 'Most methods learn what normal looks like and measure how far a point is from it. Isolation forest turns this around: build random trees by picking a feature and a random cut-off, and count how many cuts it takes to separate each point on its own. Anomalies are easy to separate by definition, so they need very few cuts. It needs no distance measure, assumes nothing about how the data is spread, and its cost grows only in step with the number of samples.',
        },
        {
          kind: 'code',
          lang: 'python',
          caption: 'Contamination is the share of anomalies you expect, and it sets the threshold.',
          code: `from sklearn.ensemble import IsolationForest

model = IsolationForest(
    n_estimators=200,
    contamination=0.01,   # you expect ~1% anomalies
    random_state=0,
).fit(X_train)

# -1 is an anomaly, 1 is normal.
labels = model.predict(X_test)

# The raw score is more useful: rank by it and work down the list.
scores = -model.score_samples(X_test)`,
        },
        {
          kind: 'note',
          tone: 'tip',
          title: 'Set the threshold from capacity, not from the score',
          body: 'A fraud team can perhaps look into two hundred cases a day. That number, not a score cut-off, is the real threshold: rank by anomaly score and take the top two hundred. It also gives you the honest measure, **precision at k**, which answers \'of the cases we actually checked, how many were real?\'',
        },
        {
          kind: 'note',
          tone: 'warn',
          title: 'Scale the features first, and watch for drift',
          body: 'Every method based on distance (one-class SVM, LOF) is meaningless on unscaled features, just like k-means. And normal behaviour changes over time: a model trained on last year may decide this whole year is an anomaly. Anomaly detection needs the monitoring habits from the MLOps stage more than most models do.',
        },
        {
          kind: 'quiz',
          quiz: {
            id: 'anom-1',
            prompt: 'You have 5 million transactions and 300 confirmed frauds. Which framing is usually best?',
            options: [
              'Unsupervised outlier detection, ignoring the labels',
              'Supervised classification with class weights, using anomaly scores as an extra feature',
              'Train a one-class SVM on the 300 frauds',
              'Cut the normal transactions down to 300 and train as usual',
            ],
            answer: 1,
            explanation:
              'Three hundred labels is not many, but it is not zero, and labels tell you much more than any unsupervised score. Use them in a weighted classifier, and add an unsupervised anomaly score as a feature so the model still benefits from the patterns in the unlabelled data.',
          },
        },
      ],
      resources: [
        {
          label: 'scikit-learn: outlier and novelty detection',
          url: 'https://scikit-learn.org/stable/modules/outlier_detection.html',
          kind: 'docs',
        },
        {
          label: 'Isolation Forest (Liu, Ting and Zhou, 2008)',
          url: 'https://ieeexplore.ieee.org/document/4781136',
          kind: 'paper',
        },
      ],
      related: ['unsupervised-learning', 'classification-metrics', 'monitoring-and-drift'],
    },

    {
      slug: 'time-series-forecasting',
      title: 'Time series forecasting',
      module: 'machine-learning',
      level: 'intermediate',
      minutes: 13,
      summary:
        'Data where order matters: stationarity, seasons, ARIMA, and the validation habits that stop you fooling yourself.',
      why: 'Every cross-validation habit you have learned is wrong here. Shuffle a time series and you train on the future to predict the past: the score looks excellent and the model is useless. Demand, traffic, prices and load are all time series, and they are where leakage does the most damage.',
      prerequisites: ['ml-fundamentals', 'validation-strategy'],
      outcomes: [
        'Split a series into trend, seasonal pattern and what is left over',
        'Explain stationarity and how differencing achieves it',
        'Read the p, d and q of an ARIMA model',
        'Design a walk-forward split, and say why k-fold does not work here',
        'Choose between a statistical model and gradient boosting on past-value features',
      ],
      tags: ['time series', 'arima', 'stationarity', 'forecasting'],
      blocks: [
        {
          kind: 'text',
          body: 'A time series is a sequence of measurements in order, and the order carries information: today looks like yesterday, and this December looks like last December. Three parts are usually worth separating: the **trend** (the long-term direction), the **seasonal pattern** (a cycle that repeats over a known period), and the **residual** that is left over.',
        },
        {
          kind: 'visual',
          id: 'decomposition',
          caption: 'The same series split into trend, seasonal pattern and what is left over.',
        },
        { kind: 'heading', text: 'Stationarity' },
        {
          kind: 'text',
          body: 'A series is **stationary** if its overall behaviour does not change over time: the same average, the same spread, and links between values that depend only on how far apart they are. Classical models need this, because a model fitted to a series whose average is drifting ends up fitting the drift instead of the real pattern. The usual fix is **differencing**: model the change from one step to the next instead of the value itself.',
        },
        {
          kind: 'table',
          head: ['Symptom', 'What it means', 'Fix'],
          rows: [
            ['Mean rises over time', 'Trend', 'First difference'],
            ['A cycle of fixed period', 'Seasonality', 'Seasonal difference at the period'],
            ['Variance grows with level', 'Multiplicative behaviour', 'Log transform first'],
          ],
        },
        {
          kind: 'text',
          body: 'The **augmented Dickey-Fuller** test gives a formal check, but plotting the series and its rolling average answers the question most of the time. **Autocorrelation** plots are the other key check: they show which earlier values actually carry useful signal.',
        },
        { kind: 'heading', text: 'ARIMA and its relatives' },
        {
          kind: 'text',
          body: 'ARIMA(p, d, q) combines three ideas. **AR(p)** predicts from the previous *p* values. **I(d)** differences the series *d* times to make it stationary. **MA(q)** predicts from the previous *q* forecast errors. **SARIMA** adds a second set of these at the length of the season. **Exponential smoothing** is the other classical family: it gives recent values more weight, and extends naturally to trends and seasons (Holt-Winters).',
        },
        {
          kind: 'note',
          tone: 'tip',
          title: 'Always beat the simplest forecast first',
          body: 'The baseline for a time series is \'tomorrow will be the same as today\', or for seasonal data \'this December will be the same as last December\'. A surprising number of published models fail to beat it. Report your error next to that baseline, not on its own. An MAE of 40 means nothing until you know the simple forecast scores 38.',
        },
        { kind: 'heading', text: 'Validating without leaking' },
        {
          kind: 'text',
          body: 'K-fold cross-validation assumes the examples can be swapped around freely. In a time series they cannot. The only sound approach is **walk-forward** validation: train on everything up to time *t*, predict the period just after it, move forward and repeat. Every fold only trains on its own past.',
        },
        {
          kind: 'code',
          lang: 'python',
          caption: 'TimeSeriesSplit never lets a fold see its own future.',
          code: `from sklearn.model_selection import TimeSeriesSplit

splitter = TimeSeriesSplit(n_splits=5, test_size=30)

for train_idx, test_idx in splitter.split(X):
    # train_idx is always strictly earlier than test_idx
    model.fit(X[train_idx], y[train_idx])
    score(model, X[test_idx], y[test_idx])`,
        },
        {
          kind: 'note',
          tone: 'warn',
          title: 'The sneaky leak is in the features',
          body: 'Splitting correctly is not enough. Scaling with numbers worked out over the whole series, filling gaps using later values, or using a rolling average centred on each point instead of trailing behind it all leak the future into the past. Every feature must be something you could work out at the moment of prediction.',
        },
        {
          kind: 'text',
          body: 'Machine learning models also work, and often win on messy real data. Build **lag features** (the value at t−1, t−7 and t−365), rolling statistics and calendar flags, then use gradient boosting. You lose the statistical explanation, but you can bring in outside signals like promotions and weather.',
        },
        {
          kind: 'quiz',
          quiz: {
            id: 'ts-1',
            prompt: 'Your demand forecast scores an R² of 0.95 in five-fold cross-validation and fails in production. What is the most likely cause?',
            options: [
              'The model is underfitting',
              'Random folds let it train on future data to predict the past',
              'The learning rate was too high',
              'There was not enough training data',
            ],
            answer: 1,
            explanation:
              'Random k-fold on a time series puts later data in the training set of a fold whose test data comes earlier. Points close together in time are nearly identical, so the model effectively remembers the answer. Walk-forward validation removes that illusion.',
          },
        },
        {
          kind: 'quiz',
          quiz: {
            id: 'ts-2',
            prompt: 'What does the "I" in ARIMA do?',
            options: [
              'Adds an intercept term',
              'Differences the series to make it stationary',
              'Interpolates missing values',
              'Includes external regressors',
            ],
            answer: 1,
            explanation:
              'I stands for integrated: the series is differenced d times so the trend is removed and what remains is stationary, which is what the AR and MA parts need.',
          },
        },
      ],
      resources: [
        {
          label: 'Forecasting: Principles and Practice (Hyndman and Athanasopoulos)',
          url: 'https://otexts.com/fpp3/',
          kind: 'book',
        },
        {
          label: 'statsmodels: time series analysis',
          url: 'https://www.statsmodels.org/stable/tsa.html',
          kind: 'docs',
        },
      ],
      related: ['validation-strategy', 'regression-metrics', 'feature-engineering'],
    },

    {
      slug: 'recommender-systems',
      title: 'Recommender systems',
      module: 'machine-learning',
      level: 'intermediate',
      minutes: 12,
      summary:
        'Recommending by item features, recommending by what similar people liked, matrix factorisation, and why the cold-start problem never fully goes away.',
      why: 'Recommendation is the biggest money-maker for machine learning in most consumer products, and it does not fit the usual supervised pattern. There is no label, only behaviour. Almost all the data is missing. And the model changes the very behaviour it learns from.',
      prerequisites: ['ml-fundamentals', 'unsupervised-learning'],
      outcomes: [
        'Compare content-based and collaborative filtering, and how each one fails',
        'Explain matrix factorisation as learning hidden factors for users and items',
        'Handle implicit signals without treating \'not clicked\' as \'disliked\'',
        'Name three ways to deal with the cold-start problem',
        'Say why offline accuracy is a poor guide to recommendation quality',
      ],
      tags: ['recommenders', 'collaborative filtering', 'matrix factorisation', 'cold start'],
      blocks: [
        {
          kind: 'text',
          body: 'There are two ways to guess what someone will like. **Content-based** filtering describes the items and recommends things similar to what the person already chose. **Collaborative** filtering ignores the items completely and uses the crowd: people who behaved like you also liked this.',
        },
        {
          kind: 'visual',
          id: 'matrix-factorisation',
          caption: 'A mostly empty ratings table rebuilt from two small factor tables.',
        },
        {
          kind: 'table',
          head: ['', 'Content-based', 'Collaborative'],
          rows: [
            ['Needs', 'Item features', 'Interaction history'],
            ['New item', 'Works immediately', 'Invisible until someone interacts'],
            ['New user', 'Needs one interaction', 'Needs several'],
            ['Weakness', 'Recommends more of the same', 'Popularity bias'],
            ['Strength', 'Explainable', 'Finds non-obvious connections'],
          ],
        },
        { kind: 'heading', text: 'Matrix factorisation' },
        {
          kind: 'text',
          body: 'Put users along one side and items along the other, and you get a table that is almost completely empty. A typical user has touched only a tiny fraction of the catalogue. Factorisation assumes this sparse table is roughly the product of two much smaller ones: a list of hidden factors for each user, and one for each item.',
        },
        {
          kind: 'math',
          expr: 'r̂(u,i) = μ + b_u + b_i + p_u · q_i',
          note: 'An overall average, an adjustment for how generous this user is, an adjustment for how popular this item is, and the dot product of the two hidden-factor lists. The two adjustments alone make a surprisingly strong baseline.',
        },
        {
          kind: 'text',
          body: 'Nobody labels the factors. They are learned. In practice they often turn out to mean something anyway, such as one dimension that separates documentaries from action films, or mainstream from niche. It is the same idea as the embeddings used throughout the language model stages: a list of numbers whose positions capture similarity.',
        },
        { kind: 'heading', text: 'Implicit feedback' },
        {
          kind: 'text',
          body: 'Ratings people give on purpose are rare and lean towards the extremes. Most systems run on **implicit** signals: clicks, plays, purchases and time spent. The key difference is that a missing entry is not a \'no\'. A film you never watched might be one you would love, or one you never saw listed. Implicit models treat what was observed as positive, with a **confidence** weight, and treat unobserved pairs as weak negatives rather than confirmed dislikes.',
        },
        {
          kind: 'note',
          tone: 'warn',
          title: 'The feedback loop is the real danger',
          body: 'A recommender learns from interactions it caused. Show popular items, they get more clicks, they look more popular, and you show them even more. Left alone, the catalogue shrinks to a handful of items and the model looks excellent on every offline measure while the experience gets narrower. Deliberately exploring and enforcing variety are not optional extras.',
        },
        { kind: 'heading', text: 'Cold start' },
        {
          kind: 'list',
          items: [
            '**New item.** Fall back to its content features until interactions build up. A hybrid model handles this by design.',
            '**New user.** Ask them directly while signing up, or recommend popular but varied items and learn fast from their first few actions.',
            '**Everything new.** Use whatever context exists: device, location, where they came from, and time of day. Weak signals beat none.',
          ],
        },
        {
          kind: 'text',
          body: 'Judge with ranking measures (precision at k, recall at k, NDCG), not RMSE on predicted ratings. Users see a list, not a number, and getting the top five right matters far more than being accurate about item nine hundred. Offline measures also reward recommending things the user would have found anyway, so the honest test is a live one.',
        },
        {
          kind: 'quiz',
          quiz: {
            id: 'rec-1',
            prompt: 'In an implicit-feedback system, what does an unobserved user-item pair mean?',
            options: [
              'The user disliked the item',
              'Unknown, because it may never have been seen rather than rejected',
              'The item is not available to that user',
              'It should be removed from training',
            ],
            answer: 1,
            explanation:
              'A missing entry mixes up \'did not like it\' with \'never came across it\'. Treating every unobserved pair as a firm \'no\' teaches the model that most of the catalogue is bad, which is why implicit models weight observed interactions by confidence instead.',
          },
        },
      ],
      resources: [
        {
          label: 'Matrix Factorization Techniques for Recommender Systems (Koren, Bell and Volinsky)',
          url: 'https://ieeexplore.ieee.org/document/5197422',
          kind: 'paper',
        },
        {
          label: 'Collaborative Filtering for Implicit Feedback Datasets (Hu, Koren and Volinsky)',
          url: 'https://ieeexplore.ieee.org/document/4781121',
          kind: 'paper',
        },
      ],
      related: ['unsupervised-learning', 'embeddings-explained', 'feature-engineering'],
    },
  ],
};
