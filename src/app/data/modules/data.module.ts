import { Module } from '../../core/models/content.models';

export const dataModule: Module = {
  slug: 'data',
  title: 'Data and Feature Engineering',
  short: 'Data',
  stage: 3,
  level: 'beginner',
  tagline: 'NumPy, pandas, cleaning, building features, and the careful splitting that keeps results honest.',
  description:
    'Model choice is rarely what decides a project. Data quality and feature construction are. ' +
    'This stage covers the two libraries every Python data workflow runs on, the cleaning steps ' +
    'that come before any model, and the evaluation split rules that stop you fooling yourself.',
  topics: [
    {
      slug: 'numpy-arrays',
      title: 'NumPy: arrays, shapes and vectorisation',
      module: 'data',
      level: 'beginner',
      minutes: 8,
      summary: 'The multi-dimensional array, broadcasting, and why looping over rows is the wrong answer.',
      why: 'NumPy is the way data is laid out in memory underneath pandas, scikit-learn, PyTorch and TensorFlow. Once you understand arrays and broadcasting, the rest of the toolkit makes sense.',
      prerequisites: ['python-for-ml', 'vectors-and-matrices'],
      outcomes: [
        'Create, reshape and slice arrays with confidence',
        'Replace Python loops with whole-array operations',
        'Predict what broadcasting will do with two shapes',
      ],
      tags: ['numpy', 'arrays', 'vectorisation'],
      blocks: [
        {
          kind: 'text',
          body: 'A NumPy array is one solid block of numbers of the same type, plus a shape. That layout is why operations on it run in fast compiled code at full memory speed, instead of in the slow Python interpreter.',
        },
        {
          kind: 'code',
          lang: 'python',
          caption: 'Vectorised vs looped standardisation',
          code: `import numpy as np

x = np.random.default_rng(0).normal(50, 12, size=(100_000, 4))

# Loop: about 40x slower and three times the code.
# Vectorised: one expression, applied column-wise.
standardised = (x - x.mean(axis=0)) / x.std(axis=0)

print(x.shape, standardised.mean(axis=0).round(6))
# (100000, 4) [ 0. -0.  0. -0.]`,
        },
        {
          kind: 'text',
          body: 'The speed difference is not a detail. Data preparation runs over millions of values, and a Python loop does one at a time with a lot of overhead for each. A NumPy expression hands the whole column to compiled code in one call. As a rule of thumb, if you are writing a `for` loop over the rows of an array, there is almost always a one-line vectorised version.',
        },
        { kind: 'heading', text: 'Broadcasting' },
        {
          kind: 'text',
          body: 'When shapes differ, NumPy lines them up from the right and stretches any dimension of size 1. `(100000, 4)` minus `(4,)` works because the row vector is applied to every row. That is the whole trick behind scaling each feature and adding a bias.',
        },
        {
          kind: 'table',
          head: ['Shape A', 'Shape B', 'Result'],
          rows: [
            ['(3, 4)', '(4,)', '(3, 4), with B applied to each row'],
            ['(3, 4)', '(3, 1)', '(3, 4), with B applied to each column'],
            ['(3, 4)', '(3,)', 'An error, because 4 and 3 do not line up'],
            ['(2, 1, 4)', '(3, 4)', '(2, 3, 4)'],
          ],
        },
        {
          kind: 'note',
          tone: 'warn',
          title: 'Views share memory',
          body: 'Slicing gives you a view, not a copy: after `b = a[:5]`, setting `b[0] = 0` also changes `a`. Use `a[:5].copy()` when you want a real copy. This causes the most trouble when preparing training and validation slices.',
        },
        {
          kind: 'quiz',
          quiz: {
            id: 'np-1',
            prompt: 'You need the mean of each feature in an array shaped (1000, 20). Which call?',
            options: ['`x.mean()`', '`x.mean(axis=0)`', '`x.mean(axis=1)`', '`x.T.mean()`'],
            answer: 1,
            explanation:
              '`axis=0` squashes the rows and leaves one value per column, which gives 20 feature averages. `axis=1` would give 1,000 averages, one per sample.',
          },
        },
      ],
      resources: [
        { label: 'NumPy absolute beginners guide', url: 'https://numpy.org/doc/stable/user/absolute_beginners.html', kind: 'docs' },
        { label: 'NumPy broadcasting rules', url: 'https://numpy.org/doc/stable/user/basics.broadcasting.html', kind: 'docs' },
      ],
      related: ['pandas-dataframes', 'vectors-and-matrices'],
    },
    {
      slug: 'pandas-dataframes',
      title: 'pandas: loading, reshaping and grouping data',
      module: 'data',
      level: 'beginner',
      minutes: 9,
      summary: 'DataFrames, picking rows and columns, group-by totals and joins: the everyday tool for tables.',
      why: 'Most real datasets arrive as CSV, Parquet or rows from SQL. pandas is where you look at them, fix them, and turn them into the table of numbers a model needs.',
      prerequisites: ['numpy-arrays'],
      outcomes: [
        'Pick rows and columns without any ambiguity',
        'Summarise with group-by and read the result',
        'Join two tables and check what the join actually did',
      ],
      tags: ['pandas', 'dataframe', 'sql'],
      blocks: [
        {
          kind: 'text',
          body: 'A DataFrame is a set of named columns, each a typed array, all sharing one index. Almost everything you do is one of four things: select, transform, summarise or join.',
        },
        {
          kind: 'text',
          body: 'If you have used a spreadsheet, you already know the idea: rows of records and named columns. The difference is that in pandas each column has one type (all numbers, all dates, all text), and you work on whole columns at once instead of cell by cell. That is why `df["spend"] * 1.18` updates a million rows in a blink, while a Python loop over the same rows would take far longer.',
        },
        {
          kind: 'code',
          lang: 'python',
          caption: 'The first five minutes with any new dataset',
          code: `import pandas as pd

df = pd.read_csv("churn.csv")

df.shape             # rows, columns
df.dtypes            # what pandas inferred: check for object where you expect numbers
df.head(3)
df.describe()        # numeric ranges: spot impossible values
df.isna().sum()      # missing values per column
df["churned"].value_counts(normalize=True)  # class balance`,
        },
        {
          kind: 'text',
          body: 'Run these every time you open a new file. The most common surprise is in `dtypes`: a column of numbers shown as `object` usually means some rows contain text like "N/A" or "1,200", so pandas could not read the column as numbers. Fix that first, because every calculation after it will be wrong or fail.',
        },
        {
          kind: 'code',
          lang: 'python',
          caption: 'Selection, aggregation and joins',
          code: `# .loc is label-based, .iloc is position-based. Mixing them is the classic bug.
recent = df.loc[df["tenure_months"] > 12, ["customer_id", "monthly_spend", "churned"]]

by_plan = df.groupby("plan").agg(
    customers=("customer_id", "count"),
    avg_spend=("monthly_spend", "mean"),
    churn_rate=("churned", "mean"),
).sort_values("churn_rate", ascending=False)

# Always check row counts after a join: a duplicated key silently multiplies rows.
merged = df.merge(plans, on="plan", how="left", validate="many_to_one")`,
        },
        {
          kind: 'note',
          tone: 'tip',
          title: 'validate= is free insurance',
          body: 'Passing `validate="many_to_one"` makes pandas raise an error if the key in the right-hand table is not unique, instead of quietly giving you more rows than you started with. A jump in row count after a join is one of the most common silent data bugs.',
        },
        {
          kind: 'quiz',
          quiz: {
            id: 'pd-1',
            prompt: 'After a left join your DataFrame grew from 10,000 to 14,300 rows. What happened?',
            options: [
              'A left join always adds rows',
              'The join key appears more than once in the right-hand table',
              'Missing values were filled in',
              'The index was reset',
            ],
            answer: 1,
            explanation:
              'A left join keeps each left row once for every match on the right. Repeated keys on the right multiply the rows, so those customers get counted twice in every number calculated afterwards.',
          },
        },
      ],
      resources: [
        { label: 'pandas user guide', url: 'https://pandas.pydata.org/docs/user_guide/index.html', kind: 'docs' },
        { label: 'pandas 10 minutes tutorial', url: 'https://pandas.pydata.org/docs/user_guide/10min.html', kind: 'docs' },
      ],
      related: ['cleaning-and-preprocessing', 'exploratory-data-analysis'],
    },
    {
      slug: 'cleaning-and-preprocessing',
      title: 'Cleaning: missing values, categories and scaling',
      module: 'data',
      level: 'beginner',
      minutes: 12,
      summary: 'Filling gaps, encoding categories and scaling numbers, with the fit-then-transform rule that keeps it honest.',
      why: 'Models cannot read blanks, text or numbers on wildly different scales. How you fill, encode and scale is a modelling decision, and doing it before the split leaks information from the test set.',
      prerequisites: ['pandas-dataframes'],
      outcomes: [
        'Choose how to fill missing values, and explain why',
        'Encode categories without inventing an order that is not there',
        'Explain when to standardise numbers and when it makes no difference',
      ],
      tags: ['preprocessing', 'encoding', 'scaling'],
      blocks: [
        { kind: 'flow', id: 'cleaning-and-preprocessing' },

        {
          kind: 'text',
          body: 'This is where most of the time goes, and that is not bad planning. It is the job. A model depends on its input, so every decision made here carries through to everything after it, and a modelling trick almost never makes up for a bad data decision.',
        },
        {
          kind: 'text',
          body: 'Before changing anything, find out why the data looks the way it does. A missing value might mean the sensor failed, the question was skipped, the field did not exist before 2023, or the value was zero and got lost. Each needs a different fix, and no amount of staring at the numbers will tell you which. Ask whoever produced the data.',
        },
        {
          kind: 'heading',
          text: 'Missing values',
        },
        {
          kind: 'text',
          body: 'Why the values are missing decides the fix. If they are missing completely at random, dropping those rows is fair but wasteful. If whether they are missing depends on another column you have, filling them in based on that column works. If it depends on the *missing value itself* (high earners not stating their income), no fill-in is safe, and the honest move is to add a column that marks the value as missing. That marker column is often useful for prediction in its own right.',
        },
        {
          kind: 'heading',
          text: 'Outliers are not automatically errors',
        },
        {
          kind: 'text',
          body: 'An impossible value is an error: a negative age, or a heart rate of 400. A value that is just extreme may be the most important row in the dataset: the fraud, the failure, the outage. Deleting outliers because they are awkward is how the very signal you need quietly disappears. Decide by asking whether the value is *possible*, not whether it is *rare*.',
        },
        {
          kind: 'note',
          tone: 'warn',
          title: 'Fit on the training data, apply to everything',
          body: 'Every number used for cleaning (an average for filling gaps, a scaler\'s range, a list of categories) must come from the training split only. Working it out over the whole dataset is the most common leak in applied machine learning, and it inflates every score you report after that. Put the steps in a pipeline so it cannot happen by accident.',
        },
        { kind: 'heading', text: 'Choosing an imputation strategy' },
        {
          kind: 'table',
          head: ['Strategy', 'When it fits', 'Risk'],
          rows: [
            ['Drop rows', 'Only a few rows are affected, and they are missing at random', 'Throws data away, and is biased if being missing means something'],
            ['Drop column', 'Mostly empty column', 'Loses information if being missing is itself a useful signal'],
            ['Mean / median fill', 'Numeric, roughly symmetric', 'Makes the values less spread out. The median is safer when there are outliers'],
            ['Category "missing"', 'Categorical features', 'Nothing serious, and it is often the best option'],
            ['Model-based (KNN, iterative)', 'Few columns, strong correlations', 'Slow, and can leak if fitted on all the data'],
          ],
        },
        {
          kind: 'note',
          tone: 'info',
          title: 'Missingness is a feature',
          body: 'A blank income field on a loan application is not random. Add a true/false `income_missing` column next to the filled-in value. Models often find it more useful than the value itself.',
        },
        { kind: 'heading', text: 'Encoding categories' },
        {
          kind: 'list',
          items: [
            '**One-hot**: one yes/no column per category. The default for categories with no order and not too many values.',
            '**Ordinal**: whole numbers, but only when the order is real (`small < medium < large`). Used on city names, it invents a ranking that does not exist.',
            '**Target or frequency encoding**: replace each category with a number based on the target or how often it appears. Powerful when there are many categories, and it leaks badly if worked out before the split.',
            '**Embeddings**: learned lists of numbers, used when there are thousands of categories (user ids, product ids).',
          ],
        },
        { kind: 'heading', text: 'Scaling' },
        {
          kind: 'table',
          head: ['Method', 'Formula', 'Use when'],
          rows: [
            ['Standardisation', '(x - mean) / std', 'The default for linear models, SVMs, neural networks and PCA'],
            ['Min-max', '(x - min) / (max - min)', 'When inputs must stay within a fixed range, such as image pixels'],
            ['Robust', '(x - median) / IQR', 'Heavy outliers'],
            ['None', ' (', 'Not needed for trees and gradient boosting, because their splits only care about order'],
          ],
        },
        {
          kind: 'code',
          lang: 'python',
          caption: 'A pipeline learns its settings from the training data only',
          code: `from sklearn.compose import ColumnTransformer
from sklearn.impute import SimpleImputer
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import OneHotEncoder, StandardScaler

numeric = ["monthly_spend", "tenure_months"]
categorical = ["plan", "region"]

prep = ColumnTransformer([
    ("num", Pipeline([
        ("impute", SimpleImputer(strategy="median")),
        ("scale", StandardScaler()),
    ]), numeric),
    ("cat", Pipeline([
        ("impute", SimpleImputer(strategy="most_frequent")),
        ("encode", OneHotEncoder(handle_unknown="ignore")),
    ]), categorical),
])

model = Pipeline([("prep", prep), ("clf", LogisticRegression(max_iter=1000))])

# fit() learns medians, category lists and scaling parameters from X_train only.
# Everything applied to X_test is a transform with those stored values.
model.fit(X_train, y_train)
print(model.score(X_test, y_test))`,
        },
        {
          kind: 'note',
          tone: 'warn',
          title: 'The fit/transform rule',
          body: 'Fit on the training data, transform everything. Calling `fit` on the whole dataset, even just for a scaler, lets facts about the test set into training, and the score you report ends up better than it should be.',
        },
        {
          kind: 'quiz',
          quiz: {
            id: 'clean-1',
            prompt: 'You standardise the whole dataset, then split into train and test. What is wrong?',
            options: [
              'Nothing, scaling is harmless',
              'The test set\'s average and spread affected the training features, which is mild leakage',
              'Standardisation requires a normal distribution',
              'The split has to happen before the data is loaded',
            ],
            answer: 1,
            explanation:
              'The scaler learned numbers that included test rows, so the test score no longer tells you how the model does on truly unseen data. Fit the scaler inside the pipeline, after the split.',
          },
        },
      ],
      resources: [
        { label: 'scikit-learn preprocessing guide', url: 'https://scikit-learn.org/stable/modules/preprocessing.html', kind: 'docs' },
        { label: 'scikit-learn pipelines', url: 'https://scikit-learn.org/stable/modules/compose.html', kind: 'docs' },
      ],
      related: ['feature-engineering', 'validation-strategy'],
    },
    {
      slug: 'feature-engineering',
      title: 'Feature engineering',
      module: 'data',
      level: 'intermediate',
      minutes: 10,
      summary: 'Turning raw columns into useful signals: ratios, totals, time features and combinations of columns.',
      why: 'On table data, a well-built set of features with a simple model usually beats raw columns with a complicated model. Features are where your knowledge of the subject gets into the model.',
      prerequisites: ['cleaning-and-preprocessing'],
      outcomes: [
        'Create features that capture what the data means in the real world',
        'Handle dates, repeating cycles and text length sensibly',
        'Spot a feature that will not exist when the prediction is made',
      ],
      tags: ['features', 'tabular', 'domain knowledge'],
      blocks: [

        {
          kind: 'text',
          body: 'A model can only use what you give it. Feature engineering means turning raw columns into inputs that show the patterns you believe are there, and on table data it often improves accuracy more than switching to a different model.',
        },
        {
          kind: 'text',
          body: 'The clearest example is a timestamp. As one raw number it is nearly useless: the model would have to learn that certain huge numbers mean \'Saturday\'. Split it into hour of day, day of week, month and a holiday flag, and the pattern becomes something a tree can use in one step. Nothing new was added to the data. It was only made visible.',
        },
        {
          kind: 'heading',
          text: 'The common moves',
        },
        {
          kind: 'text',
          body: '**Categories** need encoding. One-hot is safe when there are only a few values. When there are many, it creates far too many columns, and the usual answer is target encoding (replacing each category with the average outcome for it), worked out strictly inside the training fold. **Lopsided numbers** often do better with a log transform, because most models care about relative differences and a long tail would otherwise dominate. **Ratios and differences** between columns often matter more than either column alone: price per square metre beats price and area on their own.',
        },
        {
          kind: 'heading',
          text: 'The mistake that ruins everything',
        },
        {
          kind: 'text',
          body: 'Every number used to build a feature (an average, a standard deviation, how often a category appears) must be worked out from the training data only, then applied to validation and test. Work it out over the whole dataset first and information about the test set leaks into training. The score goes up, but the improvement is not real. This is what `Pipeline` is for: it ties the transformation to the fit, so cross-validation cannot cheat by accident.',
        },
        {
          kind: 'note',
          tone: 'warn',
          title: 'Features from the future',
          body: 'The sneakier leak is a feature that would not exist yet when the prediction is made. A column like `days_until_cancelled` or `final_invoice_total` predicts churn brilliantly in training, but cannot be worked out at the moment you actually need the prediction. For every feature, ask what time it was when that value became known.',
        },
        {
          kind: 'list',
          items: [
            '**Ratios and differences.** `spend / tenure` or `balance - credit_limit` often carry a signal that neither column has on its own.',
            '**Totals over history**: each customer\'s average, maximum and count over past events, joined back onto every row.',
            '**Time**: hour of day, day of week, days since the last event. Encode repeating values with sine and cosine so 23:00 and 00:00 end up next to each other.',
            '**Counts and lengths**: number of words, number of earlier support tickets, number of failed logins.',
            '**Combinations**: two features multiplied or joined together, when the effect of one depends on the other.',
            '**Binning**: turn a continuous number into ranges when the effect jumps in steps rather than rising smoothly.',
          ],
        },
        {
          kind: 'code',
          lang: 'python',
          caption: 'Repeating time features and a ratio',
          code: `import numpy as np
import pandas as pd

df["hour"] = pd.to_datetime(df["created_at"]).dt.hour
df["hour_sin"] = np.sin(2 * np.pi * df["hour"] / 24)
df["hour_cos"] = np.cos(2 * np.pi * df["hour"] / 24)

df["spend_per_month"] = df["total_spend"] / df["tenure_months"].clip(lower=1)
df["used_support"] = (df["support_tickets"] > 0).astype(int)`,
        },
        {
          kind: 'note',
          tone: 'warn',
          title: 'Ask when each feature becomes known',
          body: 'A churn model that uses `cancellation_reason` as a feature will look brilliant in validation and be useless in production, because that column only exists after the customer has already left. For every feature, ask: will this be available at the moment of prediction?',
        },
        {
          kind: 'quiz',
          quiz: {
            id: 'fe-1',
            prompt: 'Your model reaches 0.99 AUC on a churn dataset. What should you do first?',
            options: [
              'Ship it',
              'Look for a leaking feature that gives away the answer',
              'Add more layers',
              'Collect more data',
            ],
            answer: 1,
            explanation:
              'Almost perfect results on a messy business problem nearly always mean a feature contains the answer. Before celebrating, check every feature against what is actually known at prediction time.',
          },
        },
      ],
      resources: [
        { label: 'scikit-learn feature extraction', url: 'https://scikit-learn.org/stable/modules/feature_extraction.html', kind: 'docs' },
        { label: 'Kaggle feature engineering course', url: 'https://www.kaggle.com/learn/feature-engineering', kind: 'course' },
      ],
      related: ['exploratory-data-analysis', 'trees-and-ensembles'],
    },
    {
      slug: 'exploratory-data-analysis',
      title: 'Exploratory data analysis',
      module: 'data',
      level: 'beginner',
      minutes: 7,
      summary: 'Looking at the data before modelling it: how values are spread, how columns relate, outliers and imbalance.',
      why: 'Every serious modelling mistake shows up in the data first. Exploring the data is the cheapest debugging you will ever do, and it tells you which kind of model even makes sense.',
      prerequisites: ['pandas-dataframes'],
      outcomes: [
        'Do a methodical first pass over a dataset you have not seen before',
        'Spot lopsided values, outliers and rare classes',
        'Decide what needs fixing before you touch a model',
      ],
      tags: ['eda', 'visualisation', 'matplotlib'],
      blocks: [
        {
          kind: 'text',
          body: 'Exploratory data analysis means looking at your data properly before you model it. It sounds like a formality, but this is where most real problems get caught: a date stored as text, a column that is 40% empty, an "age" of 212, or a label that quietly leaks the answer. A model trained on data you have not looked at will learn those problems as if they were facts.',
        },
        {
          kind: 'steps',
          items: [
            { title: 'Shape and types', body: 'How many rows and columns are there? Which columns arrived as text when they should be numbers or dates?' },
            { title: 'Target distribution', body: 'For classification, check how balanced the classes are. For regression, check the shape and the tail: very lopsided values usually need a log transform.' },
            { title: 'Per-feature distributions', body: 'Histograms for numbers and value counts for categories. Look for impossible values: an age of 200, negative prices, or one category holding 98% of the rows.' },
            { title: 'Relationships', body: 'Correlation with the target for number columns, and the average target for each category. This is also how you find duplicate columns.' },
            { title: 'Missingness', body: 'How much is missing, in which columns, and whether it is linked to the target.' },
            { title: 'Duplicates and identifiers', body: 'Exact duplicate rows inflate scores. ID columns must be dropped, not used as features.' },
          ],
        },
        {
          kind: 'code',
          lang: 'python',
          caption: 'A compact first look',
          code: `import matplotlib.pyplot as plt

fig, axes = plt.subplots(1, 3, figsize=(13, 3.5))

df["monthly_spend"].plot.hist(bins=40, ax=axes[0], title="Monthly spend")
df["churned"].value_counts().plot.bar(ax=axes[1], title="Class balance")
df.plot.scatter(x="tenure_months", y="monthly_spend", alpha=0.2, ax=axes[2])

plt.tight_layout()
plt.show()

print("duplicate rows:", df.duplicated().sum())
print(df.corr(numeric_only=True)["churned"].sort_values(ascending=False).head(6))`,
        },
        {
          kind: 'text',
          body: 'Read the three plots together. The histogram shows whether spending is spread evenly or bunched up with a long tail. The bar chart shows how rare churn is. The scatter shows whether two features move together. The last two lines catch duplicate rows, and features that line up suspiciously well with the target, which often turns out to be leakage rather than a great signal.',
        },
        { kind: 'heading', text: 'Class imbalance' },
        {
          kind: 'text',
          body: 'If only 2% of rows are positive, accuracy means nothing, and most models will learn to always predict the common class. The options, roughly in order of preference: use measures that cope with imbalance (precision, recall, PR-AUC), give the rare class more weight in the loss, resample the data (SMOTE or undersampling), or treat it as a ranking or anomaly detection problem instead.',
        },
        {
          kind: 'quiz',
          quiz: {
            id: 'eda-1',
            prompt: 'A numeric column is strongly right-skewed with a long tail. Common first move for a linear model?',
            options: [
              'Drop the column',
              'Apply a log transform (log1p) to squash the long tail',
              'One-hot encode it',
              'Nothing, because linear models are not affected by scale',
            ],
            answer: 1,
            explanation:
              'A log transform pulls in the long tail so a few extreme values stop dominating the fit. Tree-based models are not affected by transforms that keep the order, so this matters most for linear and distance-based models.',
          },
        },
      ],
      resources: [
        { label: 'Matplotlib user guide', url: 'https://matplotlib.org/stable/users/index.html', kind: 'docs' },
        { label: 'seaborn tutorial', url: 'https://seaborn.pydata.org/tutorial.html', kind: 'docs' },
      ],
      related: ['feature-engineering', 'validation-strategy'],
    },
  ],
};
