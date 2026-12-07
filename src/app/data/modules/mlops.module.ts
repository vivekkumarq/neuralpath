import { Module } from '../../core/models/content.models';

export const mlopsModule: Module = {
  slug: 'mlops',
  title: 'MLOps and Career',
  short: 'MLOps',
  stage: 17,
  level: 'advanced',
  tagline: 'Tracking experiments, pipelines, automated testing and deploys, spotting drift, and which job title is which.',
  description:
    'MLOps is the operational discipline that keeps models working after the first deploy. This ' +
    'stage also maps the roles in the field, because "AI engineer", "ML engineer" and "data ' +
    'scientist" mean different things and the distinction decides what you should be learning next.',
  topics: [
    {
      slug: 'experiment-tracking',
      title: 'Experiment tracking and model versioning',
      module: 'mlops',
      level: 'intermediate',
      minutes: 10,
      summary: 'Keeping a record of what you ran, so a result can be explained, compared and repeated.',
      why: 'A project involves dozens of runs. Without tracking, within about two weeks nobody can answer \'which settings produced the model in production?\'',
      prerequisites: ['environments-and-packaging', 'ml-fundamentals'],
      outcomes: [
        'Log the settings, results and output files for every run',
        'Explain what a model registry gives you that a file on disk does not',
        'Version data alongside code',
      ],
      tags: ['mlflow', 'tracking', 'versioning'],
      blocks: [

        {
          kind: 'text',
          body: 'A model run depends on much more than code: the data snapshot, the preprocessing, the settings, the random seed, the library versions and the hardware. Change any one of them and the result changes. Tracking exists so that a number you reported three weeks ago can still be explained, and ideally repeated.',
        },
        {
          kind: 'text',
          body: 'The failure this prevents is specific and very common. A model is in production. Someone asks why it behaves strangely for one group of users. Nobody can say which data it was trained on, which settings won, or what else was tried and dropped. The only option left is to retrain from scratch and hope, which is expensive and may not give the same model.',
        },
        {
          kind: 'heading',
          text: 'What each run needs to record',
        },
        {
          kind: 'list',
          items: [
            '**The git commit** of the training code, and whether there were uncommitted changes.',
            '**The data version**: a snapshot id, a hash, or a query with a timestamp. \'The customers table\' is not a version.',
            '**Every setting**, including the ones left at their defaults, because defaults change between library versions.',
            '**Results over time**, not just the final number, so you can see whether training settled or was stopped early.',
            '**The output files**: the weights together with the fitted preprocessing, versioned as a pair, since a mismatch between them gives wrong predictions with no error.',
            '**The environment**, as a lockfile or a container image digest.',
          ],
        },
        {
          kind: 'heading',
          text: 'Seeds buy repeatability, not reproducibility',
        },
        {
          kind: 'text',
          body: 'Setting a seed makes a run repeatable on the same machine with the same versions. It does not survive a different GPU, a different cuDNN version, or GPU code that is not deterministic. Treat an exact repeat as a bonus. Aim instead for results that hold up across several seeds. If they do not, the finding was noise, and it is better to discover that before it ships.',
        },
        {
          kind: 'note',
          tone: 'tip',
          title: 'Log the failures too',
          body: 'The runs that failed are your record of what you have already ruled out. Without them, the team repeats the same dead ends every few months, usually with a new hire doing the repeating.',
        },
        {
          kind: 'list',
          items: [
            '**Settings**: every hyperparameter, the list of features and the random seed.',
            '**Results**: training and validation curves, final test numbers and timings.',
            '**Output files**: the model file, the preprocessing objects, charts and the confusion matrix.',
            '**Origin**: the git commit, the data snapshot id, library versions, and who ran it and when.',
          ],
        },
        {
          kind: 'code',
          lang: 'python',
          caption: 'A tracked run',
          code: `import mlflow

mlflow.set_experiment("churn-classifier")

with mlflow.start_run(run_name="hgb-lr005"):
    mlflow.log_params({"model": "hist_gb", "learning_rate": 0.05, "max_leaf_nodes": 31})
    mlflow.log_param("data_snapshot", "2026-09-01")

    model.fit(X_train, y_train)

    mlflow.log_metrics({
        "val_pr_auc": val_pr_auc,
        "test_pr_auc": test_pr_auc,
        "train_seconds": elapsed,
    })
    mlflow.sklearn.log_model(model, "model")
    mlflow.log_artifact("reports/confusion_matrix.png")`,
        },
        {
          kind: 'text',
          body: 'A **model registry** adds the model\'s life cycle on top: named models, versions, stages (staging, then production, then archived), and a record of who promoted what. It is what lets you roll back to the previous model in one step.',
        },
        {
          kind: 'note',
          tone: 'tip',
          title: 'Version the data too',
          body: 'A model depends on code *and* data. Tools such as DVC or LakeFS, or a dated snapshot in object storage, give you a data reference you can pin in the run record. Without one, repeating a run is just pretending.',
        },
        {
          kind: 'quiz',
          quiz: {
            id: 'mlops-1',
            prompt: 'Production accuracy dropped after a deploy. What lets you respond in minutes?',
            options: [
              'Retraining from scratch',
              'A registry holding the previous version, so you can roll back first and investigate after',
              'Reading the training logs',
              'Adding more features',
            ],
            answer: 1,
            explanation:
              'Get the service working again first, and diagnose second. That only works if the previous model version can be found and deployed as a file, not something you have to rebuild.',
          },
        },
      ],
      resources: [
        { label: 'MLflow documentation', url: 'https://mlflow.org/docs/latest/index.html', kind: 'docs' },
        { label: 'DVC documentation', url: 'https://dvc.org/doc', kind: 'docs' },
        { label: 'Weights & Biases documentation', url: 'https://docs.wandb.ai/', kind: 'tool' },
      ],
      related: ['ci-cd-for-ml', 'monitoring-and-drift'],
    },
    {
      slug: 'ci-cd-for-ml',
      title: 'Pipelines and CI/CD for ML',
      module: 'mlops',
      level: 'advanced',
      minutes: 10,
      summary: 'Automating the path from data to a deployed model, with checkpoints that can say no.',
      why: 'Training and deploying by hand falls apart as soon as there is a second model or a second person. Pipelines make the process repeatable and easy to audit.',
      prerequisites: ['experiment-tracking', 'git-and-collaboration'],
      outcomes: [
        'Split training into separate stages whose results can be cached',
        'Set up quality checks that stop a bad model from shipping',
        'Choose how to roll out a model change',
      ],
      tags: ['ci/cd', 'pipelines', 'airflow', 'deployment'],
      blocks: [

        {
          kind: 'text',
          body: 'One more reason the model check matters: machine learning has no compiler. A pipeline can run from start to finish, produce a model file, pass every unit test and deploy a model that always predicts the same value. Nothing in the tools complains, because nothing in the tools knows what the output should mean. An evaluation check is the only thing standing between that and production.',
        },

        {
          kind: 'text',
          body: 'Automated testing for normal software asks one question: does the code still work? Machine learning needs three, because a model has three inputs that can each break on their own: the code, the data and the trained model. A pipeline that only tests the code will ship a broken model with every test passing.',
        },
        {
          kind: 'heading',
          text: 'The gates worth having',
        },
        {
          kind: 'text',
          body: 'Test the **code** as usual: unit tests on the data transformations, plus a quick test that trains on a tiny sample so the pipeline itself runs on every commit. Test the **data** with checks on its structure and values (column types, allowed ranges, how many nulls, which categories), because changes upstream are the most common reason a model quietly gets worse, and they arrive without a pull request. Test the **model** by comparing it with the version in production on a fixed evaluation set, and refuse to promote it if it is worse.',
        },
        {
          kind: 'text',
          body: 'That last check is the one teams skip and the one that matters most. Without it, \'the tests passed\' only means the code ran, not that the model is any good.',
        },
        {
          kind: 'heading',
          text: 'Deployment is separate from release',
        },
        {
          kind: 'text',
          body: 'Getting a model onto a server and sending it real traffic are two separate decisions, and keeping them separate is what makes rollback possible. **Shadow mode** runs the new model next to the old one on real requests, logging its predictions without using them. It is the cheapest way to see how it behaves on production data. A **canary** release sends it a small share of traffic and watches the numbers before giving it more.',
        },
        {
          kind: 'note',
          tone: 'warn',
          title: 'Rollback means data too',
          body: 'Rolling back a model is not just redeploying the previous file. The feature transformations have to match the model, and a mismatch between the two gives predictions that are quietly wrong rather than errors you would notice. Version the model and its preprocessing together, as one unit.',
        },
        {
          kind: 'steps',
          items: [
            { title: 'Ingest and validate', body: 'Fetch the data and check its structure, value ranges and size. Fail here instead of training on bad input.' },
            { title: 'Transform', body: 'Work out the features, using the same code for training and serving so they cannot drift apart.' },
            { title: 'Train', body: 'Repeatable, driven by settings, and logged to the tracking server.' },
            { title: 'Evaluate', body: 'Compared with the current production model, on the same held-back data.' },
            { title: 'Gate', body: 'Promote it only if it beats the current model by an agreed margin and passes fairness and speed checks.' },
            { title: 'Deploy', body: 'Register, then roll out gradually.' },
            { title: 'Monitor', body: 'Which feeds the next iteration.' },
          ],
        },
        {
          kind: 'table',
          head: ['Rollout', 'How', 'Good for'],
          rows: [
            ['Shadow', 'The new model scores real traffic without its answers being used', 'Checking it on real inputs with no risk'],
            ['Canary', 'A small percentage of traffic', 'Catching problems with limited exposure'],
            ['A/B', 'Split traffic and compare outcomes', 'Measuring the effect on the business, not just offline scores'],
            ['Blue/green', 'Move all traffic over, and keep the old model ready', 'Fast rollback'],
          ],
        },
        {
          kind: 'note',
          tone: 'warn',
          title: 'Training/serving skew',
          body: 'If features are calculated one way in the training notebook and another way in the serving code, the model sees different inputs in production from the ones it learned on. Share the transformation code, or use a feature store so both paths use one definition.',
        },
        {
          kind: 'quiz',
          quiz: {
            id: 'cicd-1',
            prompt: 'Offline metrics improved but the business metric got worse after deploy. What would have caught this?',
            options: [
              'More training data',
              'A shadow or canary rollout, plus an A/B test that measures the business result',
              'A larger model',
              'More cross-validation folds',
            ],
            answer: 1,
            explanation:
              'Offline scores are a stand-in. Only a careful rollout measured against the real goal tells you whether the stand-in held up, which is why deploying a model is an experiment, not just a release step.',
          },
        },
      ],
      resources: [
        { label: 'GitHub Actions documentation', url: 'https://docs.github.com/en/actions', kind: 'docs' },
        { label: 'Kubeflow Pipelines', url: 'https://www.kubeflow.org/docs/components/pipelines/', kind: 'docs' },
      ],
      related: ['monitoring-and-drift', 'serving-and-inference'],
    },
    {
      slug: 'monitoring-and-drift',
      title: 'Monitoring, drift and retraining',
      module: 'mlops',
      level: 'advanced',
      minutes: 8,
      summary: 'Models wear out over time. How to notice it, tell the kinds apart, and decide when to retrain.',
      why: 'Accuracy is measured once at launch and then assumed to stay the same forever. But the world changes, and a model trained on last year\'s behaviour is predicting for a world that no longer exists.',
      prerequisites: ['ci-cd-for-ml', 'validation-strategy'],
      outcomes: [
        'Tell data drift apart from concept drift',
        'Monitor a model when you do not get the true answers straight away',
        'Choose a retraining trigger',
      ],
      tags: ['drift', 'monitoring', 'retraining'],
      blocks: [
        { kind: 'flow', id: 'monitoring-and-drift' },
        {
          kind: 'text',
          body: 'A model is a snapshot of the world at the moment its training data was collected. The world keeps moving: prices change, users change their habits, fraudsters adapt, an upstream team renames a field. None of this causes an error message. The model keeps answering confidently, just less correctly each week. Monitoring exists to notice that slow decline before your users or your finance team do.',
        },
        {
          kind: 'table',
          head: ['Kind', 'What changed', 'Example'],
          rows: [
            ['Data drift', 'The input distribution', 'A new market changes the age mix of users'],
            ['Concept drift', 'The input–output relationship', 'Fraudsters change their tricks, so the same signals now mean something else'],
            ['Label drift', 'The target distribution', 'The churn rate doubles after a price change'],
            ['Upstream change', 'A pipeline, not the world', 'A column starts arriving in a different unit'],
          ],
        },
        {
          kind: 'text',
          body: 'The true answers usually arrive late, sometimes months later, so you cannot track accuracy directly. Track stand-ins instead: how input features compare with the training data, how the predicted scores are spread, how often each feature is empty or set to a default, and any quick user signal such as click rate or how often people override the model.',
        },
        {
          kind: 'visual',
          id: 'drift',
          caption: 'Eight weeks of one feature\'s values sliding away from what the model was trained on.',
        },
        {
          kind: 'text',
          body: 'The check below compares two histograms: one feature\'s values at training time, and the same feature\'s values this week. If the shapes have moved apart, the PSI number goes up. It does not tell you that accuracy has dropped, only that the model is now seeing data it was not trained on. That is your cue to look closer.',
        },
        {
          kind: 'code',
          lang: 'python',
          caption: 'A cheap, dependency-free drift check',
          code: `import numpy as np


def psi(expected: np.ndarray, actual: np.ndarray, bins: int = 10) -> float:
    """Population Stability Index. Below 0.1 stable, 0.1-0.25 watch, above 0.25 drifted."""
    edges = np.quantile(expected, np.linspace(0, 1, bins + 1))
    edges[0], edges[-1] = -np.inf, np.inf

    e = np.histogram(expected, bins=edges)[0] / len(expected)
    a = np.histogram(actual, bins=edges)[0] / len(actual)

    e, a = np.clip(e, 1e-6, None), np.clip(a, 1e-6, None)
    return float(np.sum((a - e) * np.log(a / e)))


print(round(psi(train_scores, last_week_scores), 3))`,
        },
        {
          kind: 'list',
          items: [
            '**Scheduled retraining**: weekly or monthly. Simple and predictable, but sometimes wasteful.',
            '**Triggered retraining**: when drift or a performance stand-in crosses a threshold. Efficient, but you need monitoring you trust.',
            '**Continuous**: a pipeline that keeps learning online. Powerful, and the hardest to run safely.',
            '**Whichever you choose**, the new model must pass the same evaluation check. Automatic retraining without that check just automates shipping a worse model.',
          ],
        },
        {
          kind: 'quiz',
          quiz: {
            id: 'drift-1',
            prompt: 'Input distributions are unchanged but accuracy is falling. What kind of drift?',
            options: [
              'Data drift',
              'Concept drift: the link between the inputs and what you predict has changed',
              'Label drift',
              'There is no drift. It is a bug',
            ],
            answer: 1,
            explanation:
              'Stable inputs with falling performance means the link between input and answer has itself shifted. Retraining on recent labelled data is the fix. Watching the features alone would never have caught it.',
          },
        },
      ],
      resources: [
        { label: 'Evidently AI documentation', url: 'https://docs.evidentlyai.com/', kind: 'tool' },
        { label: 'Google: rules of machine learning', url: 'https://developers.google.com/machine-learning/guides/rules-of-ml', kind: 'docs' },
      ],
      related: ['observability-and-evals', 'ai-roles'],
    },
    {
      slug: 'ai-roles',
      title: 'The roles: who does what',
      module: 'mlops',
      level: 'beginner',
      minutes: 10,
      summary: 'Data scientist, ML engineer, AI engineer, LLM engineer and ML platform engineer, and what each one is interviewed on.',
      why: 'These titles are used loosely, and the daily work differs a lot. Knowing which one you are aiming for tells you which parts of this course to study deeply.',
      prerequisites: ['ml-fundamentals'],
      outcomes: [
        'Tell the roles apart by what they actually produce',
        'Know which skills each kind of interview focuses on',
        'Choose an area to go deep in',
      ],
      tags: ['career', 'roles', 'interview'],
      blocks: [

        {
          kind: 'text',
          body: 'Job titles in this field are used so loosely that two companies can mean almost opposite things by the same word. What stays the same is the *work*, so judge roles by what they actually do, not by what they are called.',
        },
        {
          kind: 'text',
          body: 'Roughly, the field splits two ways: how close you are to the data versus the production system, and whether you create models or use existing ones. Almost every title sits somewhere on that grid.',
        },
        {
          kind: 'heading',
          text: 'What each one actually spends the day doing',
        },
        {
          kind: 'text',
          body: 'A **data analyst** answers questions with existing data (SQL, statistics, charts), and the output is a decision. A **data scientist** adds modelling and experiment design, and much of the value is turning a vague business question into something measurable. A **machine learning engineer** builds and ships models and is a software engineer first: the hard parts are pipelines, serving and reliability. A **data engineer** makes the data exist and keeps it flowing, which is why they are usually the first hire that unblocks everyone else.',
        },
        {
          kind: 'text',
          body: '**AI engineer** is the newest and vaguest title. It usually means building applications on top of models you did not train: prompting, retrieval, agents, evaluation, cost and speed. The skills overlap far more with backend engineering than with research. A **research scientist** invents new methods and usually needs a PhD. These are a small share of the jobs, and the one most people overestimate.',
        },
        {
          kind: 'note',
          tone: 'tip',
          title: 'The most available route',
          body: 'If you can already write software, AI engineering is the shortest way in, because it rewards engineering discipline more than mathematics and there are currently more jobs than people. If you come from analysis or statistics, data science is closer. Either way, what sets you apart in interviews is the same: something that runs, and whose failures you can explain.',
        },
        {
          kind: 'table',
          head: ['Role', 'Output', 'Core skills', 'Interview weight'],
          rows: [
            ['Data scientist', 'Analysis, experiments, and models that help people make decisions', 'Statistics, SQL, experiment design, communication', 'Stats, A/B testing, case studies'],
            ['ML engineer', 'Trained models running in production', 'Python, ML depth, pipelines, serving', 'ML theory, plus coding, plus system design'],
            ['AI engineer', 'Products built on existing models', 'APIs, RAG, agents, evaluation and a feel for the product', 'LLM system design, integration, evals'],
            ['LLM engineer', 'Model adaptation and serving', 'Transformers, fine-tuning, quantisation, inference', 'Transformer internals, PEFT, GPU reality'],
            ['ML platform engineer', 'The infrastructure others build on', 'Kubernetes, GPUs, CI/CD, observability', 'Distributed systems, infrastructure'],
            ['Research engineer', 'Novel methods and experiments', 'Maths, papers, large-scale training', 'Depth, derivations, paper discussion'],
          ],
        },
        {
          kind: 'note',
          tone: 'info',
          title: 'AI engineering is currently the widest way in',
          body: 'It rewards software engineering skill plus practical knowledge of language models, and needs less mathematics than research or core ML roles. If you are a developer moving into AI, it is usually the shortest believable path, and the RAG, agents and production stages here are the ones to master.',
        },
        {
          kind: 'list',
          items: [
            '**Every role expects**: solid Python, git, reading a result honestly, and explaining trade-offs clearly.',
            '**A portfolio beats certificates.** Two or three deployed projects with an honest write-up of what did not work say more than a list of courses.',
            '**Depth beats breadth in interviews.** One project you can defend in detail, including where it failed, beats eight shallow ones.',
          ],
        },
        {
          kind: 'quiz',
          quiz: {
            id: 'role-1',
            prompt: 'You are a backend developer wanting the fastest credible route into AI work. Which role fits best?',
            options: [
              'Research engineer',
              'AI engineer, because it builds directly on software engineering skill plus practical language model knowledge',
              'Data scientist',
              'ML platform engineer',
            ],
            answer: 1,
            explanation:
              'AI engineering reuses what you are already good at (APIs, systems, testing, deployment) and adds prompting, retrieval, agents and evaluation on top, instead of needing research-level mathematics first.',
          },
        },
      ],
      resources: [
        { label: 'Full Stack Deep Learning course', url: 'https://fullstackdeeplearning.com/', kind: 'course' },
        { label: 'Made With ML', url: 'https://madewithml.com/', kind: 'course' },
      ],
      related: ['monitoring-and-drift', 'serving-and-inference'],
    },
  ],
};
