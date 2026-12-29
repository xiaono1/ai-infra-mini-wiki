export interface ReadingPathStep {
  slug: string;
  note: string;
}

export interface ReadingPath {
  id: string;
  number: string;
  title: string;
  enTitle: string;
  audience: string;
  description: string;
  accentColor: string;
  steps: ReadingPathStep[];
}

export const READING_PATHS: ReadingPath[] = [
  {
    id: 'inference-lifecycle',
    number: '01',
    title: '一条请求如何在推理引擎里跑完',
    enTitle: 'Anatomy of an Inference Request',
    audience: '推理引擎 · 线上服务',
    description:
      '沿着一条用户请求的完整生命周期，从自回归状态缓存到显存分页、连续批处理与实例解耦，拆解现代大模型推理引擎如何在高并发下同时守住吞吐与延迟。',
    accentColor: '#8B6B4A',
    steps: [
      {
        slug: 'kv-cache',
        note: '一切推理系统演进的起点：看清自回归解码为何用显存换算力，以及线性增长的上下文状态如何迅速吃满显存容量与带宽。',
      },
      {
        slug: 'paged-attention',
        note: '承接 KV Cache 的显存碎片困局，理解推理引擎如何借用虚拟内存分页把非连续物理块拼装成高并发显存池。',
      },
      {
        slug: 'continuous-batching',
        note: '显存可以按块动态回收后，调度层才能打破静态批处理的木桶效应，在每一次解码迭代中即时插队与释放请求。',
      },
      {
        slug: 'chunked-prefill',
        note: '在连续批处理下长 Prompt 预填充会瞬间拖慢同批次生成步，通过分块切分将计算密集与访存密集任务平滑混排。',
      },
      {
        slug: 'prefix-caching',
        note: '进一步消灭跨请求的重复计算：当系统提示词或多轮对话共享前缀时，直接复用已驻留显存的 KV 物理块。',
      },
      {
        slug: 'prefill-decode-disaggregation',
        note: '当单机混部触及算力与带宽互相干扰的上限，将 Prefill 与 Decode 拆入独立实例池以各自匹配最优硬件与并行策略。',
      },
      {
        slug: 'ttft-tpot-itl',
        note: '最后回到线上 SLA 与用户体感，用 TTFT、TPOT 与 ITL 这组核心延迟指标定量验收前述每一层调度优化的真实收益。',
      },
    ],
  },
  {
    id: 'architecture-hardware',
    number: '02',
    title: '大模型架构如何向硬件妥协',
    enTitle: 'Architecture Co-Designed for Hardware',
    audience: '模型架构 · 硬件协同',
    description:
      '前沿大模型架构的每次跃迁都不是纯粹的数学竞赛，而是直面 HBM 带宽墙与长上下文二次复杂度后，算法与硬件深度协同演进的结果。',
    accentColor: '#C96442',
    steps: [
      {
        slug: 'arithmetic-intensity',
        note: '先建立底层硬件标尺：用每字节访存对应的浮点计算量，看清为何标准注意力在解码阶段天然卡死在显存带宽墙。',
      },
      {
        slug: 'gqa-and-mla',
        note: '沿着解码受限于 KV 搬运的痛点，对比分组共享与低秩潜在投影如何把 KV Cache 体积压缩数倍乃至数十倍。',
      },
      {
        slug: 'linear-attention-and-ssm',
        note: '若彻底跳出 Softmax 注意力的缓存增长范式，线性注意力与状态空间模型如何用固定大小隐状态换取线性序列复杂度。',
      },
      {
        slug: 'sliding-window-and-sparse-attention',
        note: '在保留标准注意力表达力的前提下，借由局部滑动窗口与动态稀疏模式裁掉冗余的远距离 Token 交互开销。',
      },
      {
        slug: 'rope-and-context-extension',
        note: '算力与显存铺平道路之后，还需要旋转位置编码及外推机制来确保模型在超长上下文窗口内维持稳定的位置泛化能力。',
      },
      {
        slug: 'moe-architecture',
        note: '视角从序列维度切向参数维度：通过稀疏专家路由解耦总参数规模与单 Token 计算量，并直面随之而来的负载均衡与通信难题。',
      },
      {
        slug: 'multi-token-prediction',
        note: '收束到训练与推理的联合设计：训练期多步预测不仅强化表征密度，也为推理阶段原生草稿投机解码埋下伏笔。',
      },
    ],
  },
  {
    id: 'scaling-to-10k-gpus',
    number: '03',
    title: '从单卡到万卡训练的五道墙',
    enTitle: 'Scaling Training from 1 to 10,000 GPUs',
    audience: '分布式训练 · 大规模集群',
    description:
      '依次穿透单卡访存墙、显存容量墙、多维切分墙、通信同步墙与集群可靠性墙，建立从单张 GPU 扩展至万卡集群的系统工程全景。',
    accentColor: '#5B7065',
    steps: [
      {
        slug: 'roofline-model',
        note: '先立起全局性能坐标系，用算力天花板与带宽斜坡诊断训练中每个算子究竟受限于 Tensor Core 还是 HBM 带宽。',
      },
      {
        slug: 'flash-attention',
        note: '翻越第一道单卡访存墙：通过分块平铺与片上 SRAM 在线重计算，消除超大注意力中间矩阵对 HBM 的反复读写。',
      },
      {
        slug: 'activation-checkpointing',
        note: '直面第二道显存容量墙：前向丢弃部分中间激活、反向按需重算，用可控的计算开销换取更大的批大小与序列长度。',
      },
      {
        slug: 'zero-and-fsdp',
        note: '单卡再也装不下完整参数与优化器状态时，将模型状态跨卡分片并在前反向即时聚合，突破纯数据并行的显存上限。',
      },
      {
        slug: '3d-parallelism',
        note: '迈向千卡与万卡规模后，组合数据、张量与流水线三维并行，在显存约束、通信域带宽与流水线气泡之间取得平衡。',
      },
      {
        slug: 'nvlink-and-nvswitch',
        note: '并行切分能否线性加速取决于底层物理互联，理解机内高带宽全互联拓扑为何决定张量并行的自然边界。',
      },
      {
        slug: 'comm-comp-overlap',
        note: '即便具备高速网络，仍需在执行流上把集合通信与矩阵计算并行掩盖，避免昂贵的算力在等待同步中空转。',
      },
      {
        slug: 'goodput',
        note: '最后跨过万卡集群可靠性墙：将节点故障、检查点回滚与慢节点拖尾全部纳入有效产出度量，看清集群真正交付的训练效率。',
      },
    ],
  },
  {
    id: 'decoding-acceleration',
    number: '04',
    title: '压榨推理延迟与成本的组合拳',
    enTitle: 'Optimizing Decoding Latency & Cost',
    audience: '推理加速 · 底层优化',
    description:
      '针对自回归解码阶段极低的算术强度与逐 Token 启动延迟，从低比特量化、算子融合、静态图重放到投机采样，打出一套端到端降本增效的组合拳。',
    accentColor: '#4E677A',
    steps: [
      {
        slug: 'roofline-model',
        note: '先用 Roofline 模型定性解码困局：小批量逐词生成极度受限于每步读取整份模型权重的 HBM 带宽，而非峰值算力。',
      },
      {
        slug: 'post-training-quantization',
        note: '直接削减每次解码搬运的权重字节数：通过 W4A16 等训练后量化压缩显存占用与访存带宽需求，立竿见影压低单 Token 延迟。',
      },
      {
        slug: 'mixed-precision-fp8',
        note: '当高并发批处理或预填充重新进入算力受限区，借助原生 FP8 Tensor Core 在几乎无损精度下同步放大算力与带宽收益。',
      },
      {
        slug: 'kernel-fusion',
        note: '清除算子之间无意义的 HBM 往返读写：将归一化、激活与投影融合成单个核函数，让中间数据停留在寄存器与片上缓存。',
      },
      {
        slug: 'cuda-graph',
        note: '单步核函数缩至微秒级后，CPU 侧发射内核的开销反而成为瓶颈，利用静态计算图一次捕获、整图重放抹平主机调度延迟。',
      },
      {
        slug: 'speculative-decoding',
        note: '最后从算法侧打破串行生成魔咒：由草稿模型先猜多步、主模型单次前向并行校验，在严格无损输出分布下把解码变成高强度批计算。',
      },
    ],
  },
];

export const READING_PATH_MAP: Record<string, ReadingPath> = Object.fromEntries(
  READING_PATHS.map((path) => [path.id, path])
);
