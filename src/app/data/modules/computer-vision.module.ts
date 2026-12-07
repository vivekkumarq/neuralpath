import { Module } from '../../core/models/content.models';

export const computerVisionModule: Module = {
  slug: 'computer-vision',
  title: 'Computer Vision',
  short: 'Vision',
  stage: 7,
  level: 'intermediate',
  tagline: 'Images as tensors, convolution, CNNs, object detection and vision transformers.',
  description:
    'Vision is where deep learning first broke through, and convolution is still the clearest ' +
    'illustration of why architecture matters. This stage also introduces transfer learning. The ' +
    'idea that pretrained representations are reusable, which is the foundation of everything in ' +
    'the LLM stages.',
  topics: [
    {
      slug: 'images-and-convolution',
      title: 'Images as tensors, and what convolution does',
      module: 'computer-vision',
      level: 'intermediate',
      minutes: 9,
      summary: 'Pixel grids, colour channels, kernels, stride and padding, and how the operation itself works.',
      why: 'A fully connected layer on a 224x224 image needs 150,528 weights for every unit, and it learns nothing about which pixels are near each other. Convolution builds in the idea that nearby pixels are related, and that is why it works.',
      prerequisites: ['neural-network-basics'],
      outcomes: [
        'Read an image tensor\'s shape and its channel order',
        'Compute a convolution output size',
        'Explain weight sharing, and why a pattern is found wherever it appears in the image',
      ],
      tags: ['cnn', 'convolution', 'images'],
      blocks: [
        { kind: 'flow', id: 'images-and-convolution' },
        {
          kind: 'text',
          body: 'A colour image is a tensor of shape `(3, H, W)`: three channels (red, green, blue) of brightness values, usually scaled to between 0 and 1 or standardised per channel. A batch adds a dimension at the front: `(N, 3, H, W)` in PyTorch, `(N, H, W, 3)` in TensorFlow.',
        },
        { kind: 'visual', id: 'convolution', caption: 'Slide the kernel over the input and watch each output value being worked out.' },
        {
          kind: 'text',
          body: 'A convolution slides a small grid of weights (the kernel) across the image, taking a dot product at each position. The same kernel is used everywhere. This is called **weight sharing**: an edge detector learned in one corner works in every corner, and the number of parameters depends on the kernel\'s size, not the image\'s.',
        },
        {
          kind: 'math',
          expr: 'out = floor((in + 2·padding − kernel) / stride) + 1',
          note: 'A 3x3 kernel with padding 1 and stride 1 keeps the image the same size, which is why you see that combination everywhere.',
        },
        {
          kind: 'code',
          lang: 'python',
          caption: 'How the shapes change through a small stack of convolutions',
          code: `import torch
from torch import nn

x = torch.randn(8, 3, 32, 32)                      # batch of 8 CIFAR-sized images

conv1 = nn.Conv2d(3, 16, kernel_size=3, padding=1) # -> (8, 16, 32, 32)
pool = nn.MaxPool2d(2)                             # -> (8, 16, 16, 16)
conv2 = nn.Conv2d(16, 32, kernel_size=3, padding=1)

h = pool(torch.relu(conv1(x)))
h = pool(torch.relu(conv2(h)))                     # -> (8, 32, 8, 8)

print(h.shape, sum(p.numel() for p in conv1.parameters()), "params in conv1")
# torch.Size([8, 32, 8, 8]) 448 params in conv1`,
        },
        {
          kind: 'note',
          tone: 'info',
          title: 'Pooling throws away position deliberately',
          body: 'Max pooling keeps only the strongest response in each small window and forgets exactly where it was. That makes the model a little less sensitive to small shifts and shrinks the tensor. Modern designs often use convolutions with a stride instead, which learn how to shrink.',
        },
        {
          kind: 'quiz',
          quiz: {
            id: 'cv-1',
            prompt: 'Input 64x64, kernel 5x5, stride 2, padding 0. Output spatial size?',
            options: ['32x32', '30x30', '60x60', '31x31'],
            answer: 1,
            explanation: 'floor((64 + 0 − 5) / 2) + 1 = floor(29.5) + 1 = 30. Without padding, each convolution makes the map smaller.',
          },
        },
      ],
      resources: [
        { label: 'CS231n convolutional networks notes', url: 'https://cs231n.github.io/convolutional-networks/', kind: 'course' },
        { label: 'PyTorch Conv2d reference', url: 'https://docs.pytorch.org/docs/stable/generated/torch.nn.Conv2d.html', kind: 'docs' },
      ],
      related: ['cnn-architectures', 'neural-network-basics'],
    },
    {
      slug: 'cnn-architectures',
      title: 'CNN architectures and feature hierarchies',
      module: 'computer-vision',
      level: 'intermediate',
      minutes: 11,
      summary: 'How stacking layers builds edges into textures and then into objects, and what each famous design added.',
      why: 'This layered build-up of features is why pretrained vision models transfer so well: the early layers learn things every image task needs.',
      prerequisites: ['images-and-convolution'],
      outcomes: [
        'Describe what the early, middle and late layers pick up',
        'Name what ResNet, Inception and EfficientNet each fixed',
        'Choose a backbone that fits a given limit on speed or size',
      ],
      tags: ['cnn', 'resnet', 'architecture'],
      blocks: [

        {
          kind: 'text',
          body: 'A convolution layer finds small local patterns. Stack enough of them and the patterns build on each other: the first layer reacts to edges, the next to corners and textures made from those edges, the next to parts of objects, and the last to whole objects. Nobody designs that ladder. It comes out of training by itself, and it is why convolutional networks replaced hand-made vision features almost overnight.',
        },
        {
          kind: 'visual',
          id: 'residual',
          caption: 'The shortcut gives the gradient a path with no weights on it.',
        },
        {
          kind: 'text',
          body: 'The designs below are the milestones in that story. Each one exists because the one before it hit a particular wall, so read them as a chain of reasoning, not a list of names.',
        },
        {
          kind: 'heading',
          text: 'What each one solved',
        },
        {
          kind: 'text',
          body: '**AlexNet** proved the idea at scale in 2012. The idea was not new, but GPUs and the ImageNet dataset made it possible to train, and it won by so much that the argument was over. **VGG** showed that depth itself was what mattered, and that a stack of small 3x3 filters beats a few big ones. Two 3x3 layers see the same area as one 5x5 layer, while using fewer parameters and adding an extra non-linear step in between.',
        },
        {
          kind: 'text',
          body: '**ResNet** fixed the problem that stopped VGG going deeper. Past about twenty layers, accuracy got *worse*, and not because of overfitting, since the training error went up too. The gradient simply had too far to travel. A residual block adds a shortcut that carries the input straight past the layers, so the block only has to learn the *difference* it adds. If it has nothing useful to add, it can learn zero and let the signal pass through unchanged. That is what made a 150-layer network trainable.',
        },
        {
          kind: 'math',
          expr: 'y = F(x) + x',
          note: 'That is the whole residual idea. The shortcut gives the gradient a path with no weights on it, so it reaches the early layers at full strength.',
        },
        {
          kind: 'text',
          body: '**Inception** went after cost rather than depth: run several filter sizes side by side and let the network pick, with 1x1 convolutions first to cut down the number of channels. **EfficientNet** later showed that depth, width and image resolution should be grown together in a fixed ratio, not one at a time.',
        },
        {
          kind: 'note',
          tone: 'tip',
          title: 'What this means in practice',
          body: 'You will almost never design one of these yourself. You will pick a pretrained backbone and fine-tune it. ResNet-50 is still a sensible default for a first try: well understood, easy to find pretrained, and fast enough to experiment with. Only reach for something bigger once you have evidence the backbone is what is holding you back.',
        },
        {
          kind: 'list',
          items: [
            '**Early layers**: edges, colour changes and simple gradients. These are almost the same for every task.',
            '**Middle layers**: textures, corners and repeating patterns.',
            '**Late layers**: parts of objects and whole objects. This is where the features become specific to the task.',
          ],
        },
        {
          kind: 'table',
          head: ['Architecture', 'Contribution'],
          rows: [
            ['LeNet-5 (1998)', 'The basic pattern of convolution, then pooling, then dense layers'],
            ['AlexNet (2012)', 'Went deep on GPUs using ReLU and dropout, and started the deep learning era'],
            ['VGG (2014)', 'Showed that just stacking 3x3 convolutions is enough'],
            ['Inception (2014)', 'Several kernel sizes side by side, with 1x1 convolutions to keep the cost down'],
            ['ResNet (2015)', 'Residual connections, which made networks of 50+ layers trainable'],
            ['MobileNet (2017)', 'Depthwise separable convolutions for phones'],
            ['EfficientNet (2019)', 'A careful way to grow depth, width and resolution together'],
            ['ConvNeXt (2022)', 'Modernised CNN matching transformer accuracy'],
          ],
        },
        {
          kind: 'note',
          tone: 'tip',
          title: 'You will rarely design one',
          body: 'In practice you pick a pretrained backbone that fits your speed and memory budget, and fine-tune it. Knowing the designs helps you read papers, debug and choose sensibly. It is not for inventing a new network on a deadline.',
        },
        {
          kind: 'quiz',
          quiz: {
            id: 'cv-2',
            prompt: 'What problem did residual connections solve?',
            options: [
              'Slow inference',
              'Gradients fading away in very deep stacks, which limited how deep a network could usefully go',
              'Overfitting on small datasets',
              'GPU memory limits',
            ],
            answer: 1,
            explanation:
              'Before ResNet, adding layers beyond about 20 made the training error worse. A skip connection gives gradients a clear path backwards, so extra depth became useful again.',
          },
        },
      ],
      resources: [
        { label: 'Deep Residual Learning (ResNet) paper', url: 'https://arxiv.org/abs/1512.03385', kind: 'paper' },
        { label: 'torchvision models', url: 'https://docs.pytorch.org/vision/stable/models.html', kind: 'docs' },
      ],
      related: ['transfer-learning-and-vits', 'detection-and-segmentation'],
    },
    {
      slug: 'detection-and-segmentation',
      title: 'Detection and segmentation',
      module: 'computer-vision',
      level: 'advanced',
      minutes: 8,
      summary: 'Going beyond \'what is in this image\' to where it is, and which pixels belong to it.',
      why: 'Most paid vision work is detection or segmentation, not simple classification. The ways of measuring results are different too, and IoU-based measures come up often in interviews.',
      prerequisites: ['cnn-architectures'],
      outcomes: [
        'Tell apart classification, detection and the kinds of segmentation',
        'Explain IoU, mAP and non-maximum suppression',
        'Pick an approach for a given accuracy and speed budget',
      ],
      tags: ['detection', 'segmentation', 'yolo', 'iou'],
      blocks: [
        {
          kind: 'text',
          body: 'Classification answers "what is in this picture?" Real applications usually need more: where each object is, how many there are, or exactly which pixels belong to each one. A shelf-checking camera needs to count products. A self-driving car needs to know where the road ends. Each step up in detail gives you a richer answer, and makes labelling the training data more expensive.',
        },
        {
          kind: 'table',
          head: ['Task', 'Output', 'Typical models'],
          rows: [
            ['Classification', 'One label per image', 'ResNet, ConvNeXt, ViT'],
            ['Object detection', 'Boxes + labels + scores', 'YOLO family, Faster R-CNN, DETR'],
            ['Semantic segmentation', 'A class per pixel', 'U-Net, DeepLab, SegFormer'],
            ['Instance segmentation', 'A mask per object instance', 'Mask R-CNN, SAM-style models'],
            ['Keypoint / pose', 'Landmark coordinates', 'HRNet, pose estimators'],
          ],
        },
        {
          kind: 'text',
          body: 'Detection and segmentation also need their own way of scoring. A predicted box is rarely exactly on top of the real one, so "right or wrong" is not enough. You need a way to say "close enough".',
        },
        {
          kind: 'text',
          body: '**IoU** (intersection over union) measures how much two boxes or masks overlap. A prediction usually counts as correct above 0.5. **mAP** averages precision across recall levels and classes. **Non-maximum suppression** removes duplicate boxes for the same object by keeping the highest-scoring box and dropping the ones that overlap it.',
        },
        {
          kind: 'math',
          expr: 'IoU = area(overlap) / area(union)',
        },
        {
          kind: 'code',
          lang: 'python',
          caption: 'IoU for two boxes given as (x1, y1, x2, y2)',
          code: `def iou(a: tuple[float, ...], b: tuple[float, ...]) -> float:
    x1, y1 = max(a[0], b[0]), max(a[1], b[1])
    x2, y2 = min(a[2], b[2]), min(a[3], b[3])

    overlap = max(0.0, x2 - x1) * max(0.0, y2 - y1)
    if overlap == 0.0:
        return 0.0

    area_a = (a[2] - a[0]) * (a[3] - a[1])
    area_b = (b[2] - b[0]) * (b[3] - b[1])
    return overlap / (area_a + area_b - overlap)


assert iou((0, 0, 10, 10), (0, 0, 10, 10)) == 1.0
assert iou((0, 0, 10, 10), (20, 20, 30, 30)) == 0.0
print(round(iou((0, 0, 10, 10), (5, 5, 15, 15)), 3))   # 0.143`,
        },
        {
          kind: 'note',
          tone: 'info',
          title: 'Annotation is the real cost',
          body: 'Drawing boxes is roughly ten times cheaper than labelling every pixel. Before choosing instance segmentation, check whether boxes are enough to answer the business question. The difference in labelling budget is usually bigger than the difference in accuracy.',
        },
        {
          kind: 'quiz',
          quiz: {
            id: 'cv-3',
            prompt: 'Your detector returns five overlapping boxes for one car. What is missing?',
            options: [
              'More training data',
              'Non-maximum suppression at inference',
              'A larger backbone',
              'Higher input resolution',
            ],
            answer: 1,
            explanation:
              'Detectors are designed to suggest many possible boxes. NMS keeps the best-scoring box for each object and removes others that overlap it by more than an IoU threshold.',
          },
        },
      ],
      resources: [
        { label: 'torchvision detection reference', url: 'https://docs.pytorch.org/vision/stable/models.html#object-detection', kind: 'docs' },
        { label: 'U-Net paper', url: 'https://arxiv.org/abs/1505.04597', kind: 'paper' },
      ],
      related: ['transfer-learning-and-vits', 'classification-metrics'],
    },
    {
      slug: 'transfer-learning-and-vits',
      title: 'Transfer learning and vision transformers',
      module: 'computer-vision',
      level: 'intermediate',
      minutes: 8,
      summary: 'Reusing what pretrained models already know, and how the transformer arrived in vision.',
      why: 'Transfer learning is the single most useful technique in applied deep learning. It turns \'I need a million labelled images\' into \'I need a few thousand\'. It is also exactly how to think about fine-tuning a language model.',
      prerequisites: ['cnn-architectures'],
      outcomes: [
        'Choose between feature extraction and full fine-tuning',
        'Fine-tune a pretrained backbone correctly',
        'Explain how a ViT turns an image into tokens',
      ],
      tags: ['transfer learning', 'vit', 'fine-tuning', 'clip'],
      blocks: [
        {
          kind: 'text',
          body: 'Training an image model from scratch needs millions of labelled pictures and a lot of GPU time. You almost never have either. Transfer learning skips most of that work: take a model that has already learned to see edges, textures and shapes on a huge general dataset, and teach it only the last part of your specific task. A few hundred of your own images is often enough.',
        },
        {
          kind: 'table',
          head: ['Strategy', 'What trains', 'Use when'],
          rows: [
            ['Feature extraction', 'Train only a new head, and keep the backbone frozen', 'Few hundred images; similar domain'],
            ['Partial fine-tuning', 'Head + last block(s)', 'A few thousand images'],
            ['Full fine-tuning', 'Everything, low learning rate', 'Tens of thousands of images, or very different images from normal photos (x-rays, satellite)'],
          ],
        },
        {
          kind: 'text',
          body: 'The rule behind the table: the less data you have, the more of the pretrained model you should freeze. With only a few hundred images, retraining the whole network would let it overwrite good general knowledge with patterns from your small sample. With tens of thousands, you can afford to adjust everything gently.',
        },
        {
          kind: 'code',
          lang: 'python',
          caption: 'Feature extraction using a pretrained ResNet',
          code: `import torch
from torch import nn
from torchvision import models

backbone = models.resnet50(weights=models.ResNet50_Weights.DEFAULT)

for param in backbone.parameters():
    param.requires_grad = False                     # freeze the representation

backbone.fc = nn.Linear(backbone.fc.in_features, num_classes)   # new head, trainable

optimiser = torch.optim.AdamW(backbone.fc.parameters(), lr=1e-3)`,
        },
        { kind: 'heading', text: 'Vision transformers' },
        {
          kind: 'text',
          body: 'A ViT cuts the image into fixed squares (16x16 is common), flattens each one into a vector, adds a position embedding, and feeds the sequence into a standard transformer encoder. There is no convolution and no built-in sense of which pixels are near each other, so ViTs need more data than CNNs. Given that data, they keep improving for longer.',
        },
        {
          kind: 'note',
          tone: 'tip',
          title: 'CLIP and joint embedding spaces',
          body: 'Image and text models trained together place pictures and captions in one shared space. That makes it possible to classify images and search images by text without any task-specific training. It is also how multimodal language models take in images.',
        },
        {
          kind: 'quiz',
          quiz: {
            id: 'cv-4',
            prompt: 'You have 800 labelled product photos. Best approach?',
            options: [
              'Train a CNN from scratch',
              'Freeze a pretrained backbone and train a new classification head on top',
              'Train a ViT from scratch',
              'Use k-means on raw pixels',
            ],
            answer: 1,
            explanation:
              '800 images is far too few to learn visual features from scratch. A pretrained backbone already has them, so you only need to learn how those features map to your classes.',
          },
        },
      ],
      resources: [
        { label: 'An Image is Worth 16x16 Words (ViT)', url: 'https://arxiv.org/abs/2010.11929', kind: 'paper' },
        { label: 'PyTorch transfer learning tutorial', url: 'https://docs.pytorch.org/tutorials/beginner/transfer_learning_tutorial.html', kind: 'docs' },
        { label: 'CLIP paper', url: 'https://arxiv.org/abs/2103.00020', kind: 'paper' },
      ],
      related: ['embeddings-explained', 'when-to-fine-tune'],
    },
  ],
};
