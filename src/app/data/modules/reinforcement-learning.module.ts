import { Module } from '../../core/models/content.models';

export const reinforcementLearningModule: Module = {
  slug: 'reinforcement-learning',
  title: 'Reinforcement Learning',
  short: 'RL',
  stage: 14,
  level: 'advanced',
  tagline: 'Learning from what happens after you act, instead of from labelled right answers.',
  description:
    'The third paradigm. Supervised learning needs the right answer for every example and ' +
    'unsupervised learning needs no answer at all; reinforcement learning has neither, only a ' +
    'reward that arrives late and says how well things went. This stage covers the formalism, the ' +
    'deep methods built on it, and RLHF. The reason a chat model answers the way it does.',
  topics: [
    {
      slug: 'rl-foundations',
      title: 'Agents, rewards, and the Markov decision process',
      module: 'reinforcement-learning',
      level: 'advanced',
      minutes: 13,
      summary:
        'States, actions, rewards and policies: the framework under every RL method, with Q-learning as the first algorithm that uses it.',
      why: 'Some problems have no labelled right answer, only results you can score afterwards: a game you win or lose, a recommendation someone clicks or ignores, a robot that stays upright or falls over. Supervised learning cannot handle that, because there is nothing to put in the label column.',
      prerequisites: ['ml-fundamentals', 'probability-and-statistics'],
      outcomes: [
        'Describe a problem as an MDP: states, actions, rewards, transitions and discount',
        'Explain the difference between a value function and a policy',
        'Write tabular Q-learning, and say why it needs to explore',
        'Say why a late reward makes it hard to know which action deserves the credit',
      ],
      tags: ['reinforcement learning', 'q-learning', 'mdp', 'exploration'],
      blocks: [
        { kind: 'flow', id: 'rl-foundations' },
        {
          kind: 'text',
          body: 'An **agent** looks at a **state**, takes an **action**, and the environment gives back a **reward** and a new state. That loop is the whole setup. What makes it hard is that the reward usually comes late: the move that lost you the game happened twenty moves before you lost.',
        },
        {
          kind: 'visual',
          id: 'mdp-loop',
          caption: 'Step through the loop. The reward comes after the action, and the big one only at the very end.',
        },
        {
          kind: 'table',
          head: ['Paradigm', 'What it is given', 'What it optimises'],
          rows: [
            ['Supervised', 'The correct output for every input', 'Error against the label'],
            ['Unsupervised', 'Inputs only', 'Structure in the data'],
            ['Reinforcement', 'A reward signal after acting', 'Total reward over time'],
          ],
          caption: 'RL is not supervised learning with extra steps. It has no labels to copy.',
        },
        { kind: 'heading', text: 'The Markov decision process' },
        {
          kind: 'text',
          body: 'An MDP is the formal version of that loop: a set of states, a set of actions, a transition function giving the chance of each next state, a reward function, and a discount factor. **Markov** means the next state depends only on the current state and action. Once you know where you are, the history adds nothing.',
        },
        {
          kind: 'math',
          expr: 'G_t = r_t + γ·r_(t+1) + γ²·r_(t+2) + ...',
          note: 'The return is the sum of all future rewards, with later ones shrunk by the discount. A γ near 0 makes the agent chase immediate rewards, and a γ near 1 makes it patient. γ also keeps the sum finite when the task never ends.',
        },
        {
          kind: 'text',
          body: 'A **policy** is what the agent does: a rule from state to action. A **value function** is what a state is worth: the return you expect from it if you follow the policy. Every RL method either learns values and works out a policy from them, learns the policy directly, or does both.',
        },
        { kind: 'heading', text: 'Q-learning' },
        {
          kind: 'text',
          body: 'The **action value** Q(s, a) is the return you expect from taking action *a* in state *s* and then behaving well afterwards. If you knew Q exactly, the best policy would be easy: in each state, take the action with the highest Q.',
        },
        {
          kind: 'math',
          expr: 'Q(s,a) ← Q(s,a) + α·[ r + γ·max_a′ Q(s′,a′) − Q(s,a) ]',
          note: 'The part in brackets is the temporal-difference error: what the reward plus the next state turned out to be worth, minus what you predicted. Learning means nudging the prediction towards what you saw.',
        },
        {
          kind: 'code',
          lang: 'python',
          caption: 'Tabular Q-learning. The whole algorithm is the one update line.',
          code: `import numpy as np

q = np.zeros((n_states, n_actions))
alpha, gamma, epsilon = 0.1, 0.99, 0.1

for episode in range(episodes):
    state, done = env.reset(), False
    while not done:
        # Explore sometimes, otherwise take the current best guess.
        if np.random.rand() < epsilon:
            action = np.random.randint(n_actions)
        else:
            action = int(np.argmax(q[state]))

        next_state, reward, done = env.step(action)

        target = reward + gamma * np.max(q[next_state]) * (not done)
        q[state, action] += alpha * (target - q[state, action])

        state = next_state`,
        },
        {
          kind: 'note',
          tone: 'warn',
          title: 'Exploration is not optional',
          body: 'An agent that always takes the action it currently thinks is best never finds out that another one is better. It settles firmly on an average policy. ε-greedy is the rough fix: act randomly a small part of the time. The same trade-off appears without any states at all in the **multi-armed bandit** problem, which is a good place to start if the full MDP feels too abstract.',
        },
        { kind: 'heading', text: 'On-policy and off-policy' },
        {
          kind: 'text',
          body: '**SARSA** learns towards the action the agent actually took next. **Q-learning** learns towards the best available action, whether or not it took it. So Q-learning can learn the best policy while still exploring, which is called *off-policy*. That difference decides whether you can learn from logged data someone else collected, which in production is usually the only data you have.',
        },
        {
          kind: 'quiz',
          quiz: {
            id: 'rl-1',
            prompt: 'Why does a discount factor γ < 1 appear in the return?',
            options: [
              'To make the model train faster',
              'To keep the sum finite and to prefer rewards that come sooner',
              'To scale the rewards into the range 0–1',
              'To stop the agent overfitting to the training episodes',
            ],
            answer: 1,
            explanation:
              'In a task that never ends, adding up rewards without discounting goes on forever, so every policy looks equally infinite. Discounting keeps the return finite and says how much a reward now is worth compared with a reward later.',
          },
        },
        {
          kind: 'quiz',
          quiz: {
            id: 'rl-2',
            prompt: 'Your agent reaches a decent score quickly and then never improves. What do you check first?',
            options: [
              'The learning rate is too low',
              'Exploration has dropped to nothing, so it stopped trying other options',
              'The network is too small',
              'The discount factor is too high',
            ],
            answer: 1,
            explanation:
              'Getting stuck early on an average policy is the classic sign of too little exploration. The agent keeps using the first strategy that worked and never tries the actions that would show it a better one.',
          },
        },
      ],
      resources: [
        {
          label: 'Sutton and Barto, Reinforcement Learning: An Introduction',
          url: 'https://www.andrew.cmu.edu/course/10-703/textbook/BartoSutton.pdf',
          kind: 'book',
        },
        {
          label: 'Gymnasium. The standard RL environment API',
          url: 'https://gymnasium.farama.org/',
          kind: 'docs',
        },
      ],
      related: ['what-is-an-agent', 'deep-rl-and-policy-methods'],
    },

    {
      slug: 'deep-rl-and-policy-methods',
      title: 'Deep Q-networks, policy gradients and PPO',
      module: 'reinforcement-learning',
      level: 'expert',
      minutes: 12,
      summary:
        'What changes when there are too many states for a table: using a network to estimate values, and learning a policy directly instead of a value.',
      why: 'A Q-table needs one row per state. A video frame or a sentence has more possible states than there are atoms in the universe, so the table has to become a network. At that same moment, almost every guarantee that kept tabular Q-learning stable disappears.',
      prerequisites: ['rl-foundations', 'backpropagation'],
      outcomes: [
        'Explain why swapping the Q-table for a network makes training unstable',
        'Describe what replay buffers and target networks each fix',
        'Contrast value-based and policy-gradient methods',
        'Say what PPO clips, and why unlimited policy updates fall apart',
      ],
      tags: ['dqn', 'policy gradient', 'ppo', 'actor-critic'],
      blocks: [
        {
          kind: 'text',
          body: 'Replace Q(s, a) with a network Q(s, a; θ) and the update becomes a regression: predict the temporal-difference target and take a gradient step. That is a **deep Q-network**. It also breaks two assumptions that supervised learning depends on.',
        },
        {
          kind: 'list',
          items: [
            '**The data is not independent.** Frames that follow each other are nearly identical, so a batch carries almost nothing new, and the network overfits to whatever it is doing right now.',
            '**The target keeps moving.** You are learning towards a value calculated by the same network you are updating, so the thing you are chasing shifts every step.',
          ],
        },
        {
          kind: 'table',
          head: ['Problem', 'Fix', 'What it does'],
          rows: [
            ['Correlated samples', 'Replay buffer', 'Store past steps and pick batches from them at random'],
            ['Moving target', 'Target network', 'A frozen copy of the weights that is refreshed now and then'],
            ['Overestimated values', 'Double DQN', 'Pick the action with one network and score it with the other'],
          ],
        },
        { kind: 'heading', text: 'Learning the policy directly' },
        {
          kind: 'text',
          body: 'Value methods learn what states are worth and then pick the best action. **Policy-gradient** methods skip that middle step and adjust the policy directly in whichever direction raises the expected return. That matters when actions are continuous, since a steering angle has no `argmax` over a fixed list, and when the best policy really does involve chance.',
        },
        {
          kind: 'math',
          expr: '∇J(θ) = E[ ∇log π(a|s; θ) · A(s,a) ]',
          note: 'Make actions that did better than expected more likely, and ones that did worse less likely. A is the advantage: how much better the action was than average for that state.',
        },
        {
          kind: 'text',
          body: '**Actor-critic** methods do both. The *actor* is the policy, and the *critic* estimates the value used to work out the advantage. The critic cuts down the noise that makes plain policy gradients so unsteady.',
        },
        { kind: 'heading', text: 'Why PPO exists' },
        {
          kind: 'text',
          body: 'A policy-gradient step that is too big can move the policy somewhere much worse. Unlike supervised learning, there is no fixed dataset to recover from: the next batch is collected *by the damaged policy*, so the damage builds on itself. **PPO** prevents this by clipping each update, so the new policy cannot move far from the old one in a single step.',
        },
        {
          kind: 'note',
          tone: 'tip',
          title: 'Why PPO shows up in LLM training',
          body: 'PPO is the algorithm used in classic RLHF, for exactly the reason above. A language model being tuned against a reward model produces its own next batch of data, so an update that is too big spoils the data it learns from next. Clipping is what stops it collapsing into nonsense that just happens to score well.',
        },
        {
          kind: 'quiz',
          quiz: {
            id: 'drl-1',
            prompt: 'What is a replay buffer for?',
            options: [
              'To save memory during training',
              'To break the link between samples that come one after another',
              'To keep the best episodes so they can be copied later',
              'To keep a copy of the weights for the target network',
            ],
            answer: 1,
            explanation:
              'Steps that follow each other are closely linked, which breaks the independence that stochastic gradient descent expects. Picking at random from a buffer of past steps gives batches that are much closer to independent.',
          },
        },
      ],
      resources: [
        {
          label: 'Proximal Policy Optimization Algorithms (Schulman et al., 2017)',
          url: 'https://arxiv.org/abs/1707.06347',
          kind: 'paper',
        },
        {
          label: 'Spinning Up in Deep RL, OpenAI',
          url: 'https://spinningup.openai.com/en/latest/',
          kind: 'docs',
        },
      ],
      related: ['rl-foundations', 'rlhf-and-preference-tuning'],
    },

    {
      slug: 'rlhf-and-preference-tuning',
      title: 'RLHF, reward models and DPO',
      module: 'reinforcement-learning',
      level: 'expert',
      minutes: 12,
      summary:
        'How a model that only predicts text becomes one that answers helpfully, and what preference tuning improves that pretraining cannot.',
      why: 'A pretrained language model just continues text. It has no idea of being helpful, and asking it a question may simply give you more questions. Supervised fine-tuning teaches what an answer looks like, but \'which of these two answers is better\' is a judgement nobody can write down as one target string.',
      prerequisites: ['rl-foundations', 'supervised-fine-tuning'],
      outcomes: [
        'Describe the three stages of the classic RLHF pipeline',
        'Explain what a reward model learns from, and why it works with comparisons',
        'Compare RLHF with DPO, and say why DPO became the default',
        'Recognise reward hacking, and explain why a KL penalty is added',
      ],
      tags: ['rlhf', 'dpo', 'reward model', 'alignment'],
      blocks: [
        { kind: 'flow', id: 'rlhf-and-preference-tuning' },
        {
          kind: 'text',
          body: 'Preferences are easy to *compare* and hard to *write*. Nobody can write the one perfect reply to a question, but almost anyone can look at two replies and say which is better. RLHF is built entirely on that difference.',
        },
        {
          kind: 'visual',
          id: 'rlhf-pipeline',
          caption: 'The three stages, and the penalty that keeps the last one honest.',
        },
        {
          kind: 'steps',
          items: [
            {
              title: 'Supervised fine-tuning',
              body: 'Train on examples of the behaviour you want, so the model gives answers instead of just continuing the text. This sets the format. It does not set how good the answers are.',
            },
            {
              title: 'Train a reward model',
              body: 'Collect pairs of responses ranked by people, and train a model to score responses so the preferred one always scores higher. The reward model is a learned stand-in for human judgement.',
            },
            {
              title: 'Optimise the policy against it',
              body: 'Use PPO to adjust the language model so its responses get high scores from the reward model, with a KL penalty pulling it back towards the supervised model.',
            },
          ],
        },
        {
          kind: 'math',
          expr: 'objective = E[ r(x, y) ] − β · KL( π(y|x) ‖ π_ref(y|x) )',
          note: 'Get as much reward as possible, but stay close to the reference model. β sets how short the leash is. Without it, the model drifts into strange text that scores well but reads like nothing a person would write.',
        },
        {
          kind: 'note',
          tone: 'warn',
          title: 'Reward hacking',
          body: 'The reward model is only an estimate of what people prefer, and any estimate can be gamed. Push hard enough and the model finds places where the reward model is wrong, such as long, hedged, confident-sounding answers, because those went along with quality in the training pairs. The reward goes up while the model gets worse. That is why the KL term is not a minor detail.',
        },
        { kind: 'heading', text: 'Direct preference optimisation' },
        {
          kind: 'text',
          body: 'RLHF needs three models and an RL loop, and it breaks easily. **DPO** shows that the same goal can be reached by training directly on the preference pairs, with no separate reward model and no sampling loop. The ranking loss itself carries the signal.',
        },
        {
          kind: 'table',
          head: ['', 'RLHF (PPO)', 'DPO'],
          rows: [
            ['Models in play', 'Policy, reference, reward, value', 'Policy and reference'],
            ['Training loop', 'Generate, score, update', 'Standard supervised loop'],
            ['Stability', 'Sensitive to hyperparameters', 'Markedly more forgiving'],
            ['Still useful because', 'A separate reward model can be reused and inspected', 'Simpler to run and reproduce'],
          ],
        },
        {
          kind: 'text',
          body: 'DPO and similar methods are now the default for most teams, exactly because they turn an RL problem back into a supervised one. RLHF is still worth understanding: the reward model is something you can reuse, and every way preference tuning goes wrong is easier to see when the reward model is explicit.',
        },
        {
          kind: 'quiz',
          quiz: {
            id: 'rlhf-1',
            prompt: 'Why is a reward model trained on comparisons rather than absolute scores?',
            options: [
              'Comparisons are cheaper to collect in large numbers',
              'People rank two options consistently, but their scores out of ten wander',
              'Scores out of ten cannot be used as a training target',
              'It makes the reward model smaller',
            ],
            answer: 1,
            explanation:
              'Ask ten annotators to score a response out of ten and you get ten different scales, which also shift during a session. Ask which of two responses is better and people agree far more often, so the comparison is the signal worth training on.',
          },
        },
        {
          kind: 'quiz',
          quiz: {
            id: 'rlhf-2',
            prompt: 'After preference tuning, your model produces long, hedged answers that score well but read poorly. What is happening?',
            options: [
              'The learning rate is too high',
              'The model is gaming the reward model: reward hacking',
              'The supervised fine-tuning stage was skipped',
              'The KL penalty is too strong',
            ],
            answer: 1,
            explanation:
              'The model has found an area where the reward model scores too generously. Length and hedging went along with quality in the preference data, so chasing the stand-in score pulls away from the real goal. Raising β, or stopping earlier, keeps it closer to the reference model.',
          },
        },
      ],
      resources: [
        {
          label: 'Training language models to follow instructions with human feedback (Ouyang et al., 2022)',
          url: 'https://arxiv.org/abs/2203.02155',
          kind: 'paper',
        },
        {
          label: 'Direct Preference Optimization (Rafailov et al., 2023)',
          url: 'https://arxiv.org/abs/2305.18290',
          kind: 'paper',
        },
        {
          label: 'TRL, preference tuning in the Hugging Face stack',
          url: 'https://huggingface.co/docs/trl/index',
          kind: 'docs',
        },
      ],
      related: ['supervised-fine-tuning', 'peft-lora-and-qlora', 'genai-evaluation'],
    },
  ],
};