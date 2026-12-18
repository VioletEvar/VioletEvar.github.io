/**
 * Personal Academic Homepage Data (Bilingual: EN / ZH)
 * ----------------------------------------------------
 * All content is centralized here for easy maintenance.
 */

window.SITE_DATA = {
  profile: {
    name: {
      en: "Yitian Liu",
      // 如需在中文界面显示中文姓名，可修改下一行
      zh: "Yitian Liu",
    },
    monogram: "YL",
    avatar: "./avatar.jpg",
    role: {
      en: "Ph.D. Student in Computer Science",
      zh: "计算机科学与技术系 博士研究生",
    },
    eyebrow: {
      en: "Ph.D. Student · SJTU ScaleLab",
      zh: "博士研究生 · 上海交通大学 ScaleLab",
    },
    affiliation: {
      en: "Shanghai Jiao Tong University",
      zh: "上海交通大学",
    },
    lab: {
      name: {
        en: "ScaleLab@SJTU",
        zh: "ScaleLab@SJTU（空间认知与自动化学习实验室）",
      },
      short: "ScaleLab@SJTU",
      url: "https://scalelab-sjtu.github.io/",
    },
    advisor: {
      name: {
        en: "Prof. Yao Mu",
        zh: "穆尧老师",
      },
      url: "https://yaomarkmu.github.io/",
    },
    location: {
      en: "Shanghai, China",
      zh: "中国 · 上海",
    },
    email: "violetevar@sjtu.edu.cn",
    github: "https://github.com/VioletEvar",
    links: [
      {
        id: "scholar",
        label: { en: "Google Scholar", zh: "Google Scholar" },
        url: {
          en: "https://scholar.google.com/citations?user=8XyVikEAAAAJ&hl=en",
          zh: "https://scholar.google.com/citations?user=8XyVikEAAAAJ&hl=zh-CN",
        },
        icon: "scholar",
      },
      {
        id: "github",
        label: { en: "GitHub", zh: "GitHub" },
        url: "https://github.com/VioletEvar",
        icon: "github",
      },
      {
        id: "email",
        label: { en: "Email", zh: "邮箱" },
        url: "mailto:violetevar@sjtu.edu.cn",
        icon: "mail",
      },
      {
        id: "openreview",
        label: { en: "OpenReview", zh: "OpenReview" },
        url: "https://openreview.net/profile?id=~Yitian_Liu5",
        icon: "openreview",
      },
      {
        id: "lab",
        label: { en: "ScaleLab", zh: "ScaleLab" },
        url: "https://scalelab-sjtu.github.io/",
        icon: "lab",
      },
    ],
    bio: {
      en: [
        'I am a Ph.D. student in the School of Computer Science at <strong>Shanghai Jiao Tong University (SJTU)</strong>, working in <a href="https://scalelab-sjtu.github.io/" target="_blank" rel="noopener">ScaleLab</a> under the supervision of <a href="https://yaomarkmu.github.io/" target="_blank" rel="noopener">Prof. Yao Mu</a>. Previously, I completed my undergraduate studies at SJTU.',
        "My research focuses on <strong>Embodied AI</strong> and generalist robotic manipulation — spanning <strong>Vision-Language-Action (VLA) models</strong>, <strong>World–Action Models</strong>, and <strong>Reinforcement Learning post-training</strong> for generative robotic policies.",
      ],
      zh: [
        '我是<strong>上海交通大学（SJTU）</strong>计算机科学与技术系博士研究生，隶属 <a href="https://scalelab-sjtu.github.io/" target="_blank" rel="noopener">ScaleLab</a> 实验室，师从 <a href="https://yaomarkmu.github.io/" target="_blank" rel="noopener">穆尧（Yao Mu）</a>老师；本科毕业于上海交通大学。',
        "我的研究聚焦于<strong>具身智能（Embodied AI）</strong>与通用机器人操作，重点探索<strong>视觉-语言-动作模型（VLA）</strong>、<strong>世界-动作模型（World–Action Models）</strong>以及生成式机器人策略的<strong>强化学习后训练（RL Post-Training）</strong>。",
      ],
    },
    interests: {
      en: [
        "Embodied AI",
        "Vision-Language-Action Models",
        "World–Action Models",
        "RL Post-Training",
        "Discrete Flow & Diffusion",
        "Humanoid Loco-Manipulation",
      ],
      zh: [
        "具身智能",
        "视觉-语言-动作模型（VLA）",
        "世界-动作模型（WAM）",
        "策略强化学习后训练",
        "离散流匹配与扩散模型",
        "人形机器人全身灵巧操作",
      ],
    },
  },

  ui: {
    nav: {
      about: { en: "About", zh: "简介" },
      research: { en: "Research", zh: "研究方向" },
      publications: { en: "Publications", zh: "论文发表" },
      education: { en: "Education", zh: "教育背景" },
    },
    sections: {
      news: { en: "Selected Updates", zh: "近期动态" },
      research: { en: "Research Focus", zh: "研究方向" },
      researchSubtitle: {
        en: "Building scalable generative world-action models and sample-efficient RL post-training for generalist robots.",
        zh: "面向通用机器人操作，探索可扩展的世界-动作模型与高样本效率的强化学习后训练范式。",
      },
      publications: { en: "Publications", zh: "代表论文" },
      publicationsSubtitle: {
        en: "Ordered chronologically (newest first). * denotes equal contribution (co-first authors); my name is highlighted in bold.",
        zh: "按发表时间倒序排列；* 表示共同第一作者，本人姓名以加粗标出。",
      },
      education: { en: "Education & Affiliation", zh: "教育背景" },
    },
    meta: {
      affiliation: { en: "Affiliation", zh: "所属单位" },
      lab: { en: "Research Group", zh: "实验室" },
      advisor: { en: "Advisor", zh: "导师" },
      email: { en: "Email", zh: "邮箱" },
      location: { en: "Location", zh: "所在地" },
    },
    filters: {
      all: { en: "All", zh: "全部" },
      cofirst: { en: "First / Co-first", zh: "一作 / 共同一作" },
      rl: { en: "RL Post-Training", zh: "强化学习后训练" },
      generative: { en: "World & Generative", zh: "世界模型与生成控制" },
      architecture: { en: "VLA & Policy Design", zh: "VLA 与策略架构" },
    },
    buttons: {
      paper: { en: "Paper", zh: "论文" },
      pdf: { en: "PDF", zh: "PDF" },
      arxiv: { en: "arXiv", zh: "arXiv" },
      project: { en: "Project", zh: "项目主页" },
      code: { en: "Code", zh: "代码" },
      summary: { en: "Overview", zh: "核心要点" },
      hideSummary: { en: "Hide Overview", zh: "收起要点" },
      bibtex: { en: "BibTeX", zh: "引用" },
      copy: { en: "Copy BibTeX", zh: "复制 BibTeX" },
      copied: { en: "Copied", zh: "已复制" },
      close: { en: "Close", zh: "关闭" },
      themeLight: { en: "Switch to light mode", zh: "切换浅色模式" },
      themeDark: { en: "Switch to dark mode", zh: "切换深色模式" },
    },
    footer: {
      note: {
        en: "Crafted for clarity & readability · Updated Dec 2026",
        zh: "简洁学术主页 · 更新于 2026 年 12 月",
      },
      backToTop: { en: "Back to top", zh: "返回顶部" },
    },
  },

  news: [
    {
      date: "2026.12",
      tag: { en: "ICLR 2027", zh: "ICLR 2027" },
      accent: true,
      text: {
        en: '<a href="#pub-dvla-rl"><strong>dVLA-RL</strong></a> (co-first author) was accepted to <strong>ICLR 2027</strong>! Trajectory-level RL for discrete diffusion VLA models.',
        zh: '共同一作论文 <a href="#pub-dvla-rl"><strong>dVLA-RL</strong></a> 被深度学习顶级会议 <strong>ICLR 2027</strong> 接收！',
      },
    },
    {
      date: "2026.12",
      tag: { en: "Preprints", zh: "新论文" },
      accent: false,
      text: {
        en: 'Released <a href="#pub-hmh"><strong>Human, Meta-Human, Humanoid (HMH)</strong></a> (co-first author) on scaling whole-body humanoid data from third-person videos, and <a href="#pub-dsal"><strong>DSAL</strong></a> on dynamics-supervised continuous action learning.',
        zh: '发布共同一作论文 <a href="#pub-hmh"><strong>HMH</strong></a>（面向第三人称视频的人形机器人全身灵巧操作数据扩展）与 <a href="#pub-dsal"><strong>DSAL</strong></a>（动力学监督连续动作学习）。',
      },
    },
    {
      date: "2026.11",
      tag: { en: "Preprint", zh: "新论文" },
      accent: true,
      text: {
        en: 'Released <a href="#pub-dfm-wam"><strong>DFM-WAM</strong></a> (first author): a compact 2.3B Discrete Flow Matching World–Action Model bridging pretraining to online PPO post-training.',
        zh: '发布第一作者论文 <a href="#pub-dfm-wam"><strong>DFM-WAM</strong></a>：轻量级 2.3B 离散流匹配世界-动作模型，贯通预训练与在线 PPO 强化学习后训练。',
      },
    },
    {
      date: "2026.09",
      tag: { en: "Milestone", zh: "入学" },
      accent: false,
      text: {
        en: "Started my Ph.D. journey in Computer Science at Shanghai Jiao Tong University (ScaleLab, advised by Prof. Yao Mu).",
        zh: "正式在上海交通大学计算机科学与技术系 ScaleLab 实验室攻读博士学位（导师：穆尧老师）。",
      },
    },
    {
      date: "2026.06",
      tag: { en: "Preprints", zh: "新论文" },
      accent: false,
      text: {
        en: 'Released <a href="#pub-dvla-rl"><strong>dVLA-RL</strong></a> (co-first author) and <a href="#pub-qvgm"><strong>Q-VGM</strong></a>, advancing RL post-training for discrete diffusion and flow-matching VLA policies.',
        zh: '发布 <a href="#pub-dvla-rl"><strong>dVLA-RL</strong></a>（共同一作）与 <a href="#pub-qvgm"><strong>Q-VGM</strong></a>，分别面向离散扩散与流匹配 VLA 策略提出高效强化学习后训练框架。',
      },
    },
    {
      date: "2026.02",
      tag: { en: "CVPR 2026", zh: "CVPR 2026" },
      accent: true,
      text: {
        en: '<a href="#pub-mm-act"><strong>MM-ACT</strong></a> was accepted to <strong>CVPR 2026</strong>! Unified multimodal parallel generation for generalist robot policies.',
        zh: '论文 <a href="#pub-mm-act"><strong>MM-ACT</strong></a> 被计算机视觉顶级会议 <strong>CVPR 2026</strong> 录用！',
      },
    },
    {
      date: "2025.10",
      tag: { en: "Preprint", zh: "开源" },
      accent: false,
      text: {
        en: 'Released <a href="#pub-adamoe"><strong>AdaMoE-VLA</strong></a> (co-first author) with open-source code: Action-Specialized Mixture of Experts for scaling VLA models.',
        zh: '发布并开源共同一作论文 <a href="#pub-adamoe"><strong>AdaMoE-VLA</strong></a>，提出面向 VLA 的动作专用混合专家（MoE）扩展架构。',
      },
    },
  ],

  researchPillars: [
    {
      index: "01",
      title: {
        en: "World–Action & Generative Models",
        zh: "世界-动作与统一生成控制",
      },
      description: {
        en: "Unifying visual dynamics prediction, differentiable world-model control, and action generation via discrete flow matching and shared multimodal token spaces.",
        zh: "基于离散流匹配、可微世界模型控制与共享多模态词元空间，统一物理动力学预测、全身人形操作与实时动作生成。",
      },
      related: ["HMH", "DFM-WAM", "MM-ACT"],
    },
    {
      index: "02",
      title: {
        en: "RL Post-Training for Generative Policies",
        zh: "生成式策略的强化学习后训练",
      },
      description: {
        en: "Overcoming intractable likelihoods and unstable denoising backpropagation through trajectory-level MDPs, transition-kernel cancellation, and value-gradient matching.",
        zh: "围绕去噪轨迹 MDP、转移核消去路径重要性采样与价值梯度速度场匹配，突破离散扩散与流匹配策略强化学习优化瓶颈。",
      },
      related: ["dVLA-RL", "DFM-WAM", "Q-VGM"],
    },
    {
      index: "03",
      title: {
        en: "Scalable VLA & Continuous Dynamics",
        zh: "可扩展 VLA 与连续动作动力学",
      },
      description: {
        en: "Advancing policy architectures and supervision via decoupled action-specialized MoE, ODE dynamics supervision, and visual-grounded hierarchical control.",
        zh: "结合选择-加权解耦的动作专用 MoE、常微分方程连续动力学监督与视觉定位分层控制，兼顾推理能力、效率与操作精度。",
      },
      related: ["DSAL", "HiVLA", "AdaMoE-VLA"],
    },
  ],

  // Strictly ordered chronologically by official venue/release date (newest first; also sorted by `sortDate` in app.js)
  publications: [
    {
      id: "pub-dvla-rl",
      shortName: "dVLA-RL",
      sortDate: "2027-04-24",
      diagram: "dvla-rl",
      title:
        "dVLA-RL: Reinforcement Learning over Denoising Trajectories for Discrete Diffusion Vision-Language-Action Models",
      authors: [
        "Yuhao Wu",
        "Yitian Liu",
        "Weijie Shen",
        "Mishuo Han",
        "Wenjie Xu",
        "Haotian Liang",
        "Zhongshan Liu",
        "Yinan Mao",
        "Lei Xu",
        "Xinping Guan",
        "Ru Ying",
        "Ran Zheng",
        "Wei Sui",
        "Xiaokang Yang",
        "Wenbo Ding",
        "Yao Mu",
      ],
      coFirst: [
        "Yuhao Wu",
        "Yitian Liu",
        "Weijie Shen",
        "Mishuo Han",
        "Wenjie Xu",
        "Haotian Liang",
      ],
      venue: {
        short: "ICLR 2027",
        full: "International Conference on Learning Representations (ICLR 2027)",
        date: "2027",
        isConference: true,
      },
      categories: ["rl", "generative"],
      badges: {
        en: ["Co-first Author", "99.7% LIBERO", "+30.6% RoboTwin 2.0"],
        zh: ["共同一作", "LIBERO 99.7%", "RoboTwin 2.0 +30.6%"],
      },
      tldr: {
        en: "Formulates iterative discrete diffusion denoising as an MDP and optimizes joint trajectory likelihoods with adaptive step scheduling to unlock RL for discrete diffusion VLAs.",
        zh: "将离散扩散迭代去噪建模为马尔可夫决策过程（MDP），把强化学习目标转向采样去噪路径的联合概率并引入自适应步数调度，实现离散扩散 VLA 的高效 RL 后训练。",
      },
      highlights: {
        en: [
          "Bypasses intractable marginal action likelihoods in masked generative VLAs by shifting RL optimization to the exact joint probability of sampled denoising paths.",
          "Introduces unified step scheduling across multi-task manipulation to adapt denoising depth to task difficulty.",
          "Reaches 99.7% success rate on LIBERO and delivers a +30.6% improvement over the SFT baseline on RoboTwin 2.0.",
        ],
        zh: [
          "针对掩码离散扩散模型终态边缘概率难以解析的问题，将优化目标重构为逐步转移乘积形式的完整去噪轨迹联合概率。",
          "提出多任务统一去噪步数调度策略，依据任务复杂度动态权衡执行成功率与推理开销。",
          "在 LIBERO 上达到 99.7% 成功率，并在 RoboTwin 2.0 上较监督微调（SFT）基线提升 30.6%。",
        ],
      },
      links: [
        { type: "arxiv", url: "https://arxiv.org/abs/2606.23623" },
        { type: "pdf", url: "https://arxiv.org/pdf/2606.23623" },
      ],
      bibtex: `@inproceedings{wu2027dvlarl,
  title     = {dVLA-RL: Reinforcement Learning over Denoising Trajectories for Discrete Diffusion Vision-Language-Action Models},
  author    = {Wu, Yuhao and Liu, Yitian and Shen, Weijie and Han, Mishuo and Xu, Wenjie and Liang, Haotian and Liu, Zhongshan and Mao, Yinan and Xu, Lei and Guan, Xinping and Ying, Ru and Zheng, Ran and Sui, Wei and Yang, Xiaokang and Ding, Wenbo and Mu, Yao},
  booktitle = {International Conference on Learning Representations (ICLR)},
  year      = {2027}
}`,
    },
    {
      id: "pub-hmh",
      shortName: "HMH",
      sortDate: "2026-12-14",
      diagram: "hmh",
      title:
        "Human, Meta-Human, Humanoid: One Small Step Toward Scaling Whole-Body Dexterous Humanoid Data from Third-Person Videos",
      authors: [
        "Weijie Shen",
        "Yitian Liu",
        "Zhixuan Liang",
        "Yiming Meng",
        "Yusen Qin",
        "Yichao Yan",
        "XiaoKang Yang",
        "Feng Yang",
        "Lei Xu",
        "Xinping Guan",
        "Yao Mu",
      ],
      coFirst: ["Weijie Shen", "Yitian Liu"],
      venue: {
        short: "arXiv 2026",
        full: "arXiv preprint arXiv:2612.23185",
        date: "Dec 2026",
        isConference: false,
      },
      categories: ["generative"],
      badges: {
        en: ["Co-first Author", "0.941 Contact F1", "76.7% Tracking (10.8k Trials)"],
        zh: ["共同一作", "接触 F1 0.941", "MuJoCo 追踪 76.7%"],
      },
      tldr: {
        en: "A three-stage pipeline (A4R, CWBR, DWMC) that converts everyday monocular third-person human videos into physically executable whole-body dexterous humanoid demonstrations via differentiable world-model control.",
        zh: "提出三阶段单目视频转换框架（A4R 智能体引导 4D 重建、CWBR 接触引导全身重定向、DWMC 可微世界模型残差控制），将日常第三人称人类视频转化为可物理执行的人形机器人全身灵巧操作示教数据。",
      },
      highlights: {
        en: [
          "Agent-Guided 4D Reconstruction (A4R) leverages multimodal agents to identify stable contact intervals and propagate shared object-relative wrist poses across occluded frames, achieving 0.941 macro contact F1 on InterCap (vs. 0.690 CARI4D-Wild).",
          "Contact-Guided Whole-Body Retargeting (CWBR) maps 12 palm/finger contact regions to robot wrist targets while optimizing whole-body posture and foot placement for balance and clearance.",
          "Differentiable World-Model Control (DWMC) trains residual tracking policies under load by differentiating through predicted object motion and contact, achieving 76.7% success across 10,880 randomized MuJoCo trials.",
        ],
        zh: [
          "智能体引导 4D 重建（A4R）结合多模态智能体定位稳定持握区间并利用共享物体相对腕部位姿约束遮挡帧，在 InterCap 上取得 0.941 宏观接触 F1（对比基线 0.690）。",
          "接触引导全身重定向（CWBR）将手掌与手指接触区域映射至机器人手腕目标，并协同优化全身姿态与落脚点以兼顾平衡与避障。",
          "可微世界模型控制（DWMC）通过对预测物体运动与接触求导训练带负载残差追踪策略，在 10,880 次随机化 MuJoCo 仿真测试中无需中途重置物体即达 76.7% 成功率。",
        ],
      },
      links: [
        { type: "arxiv", url: "https://arxiv.org/abs/2612.23185" },
        { type: "pdf", url: "https://arxiv.org/pdf/2612.23185" },
        { type: "project", url: "https://swjthedad.github.io/hmh/" },
      ],
      bibtex: `@article{shen2026hmh,
  title   = {Human, Meta-Human, Humanoid: One Small Step Toward Scaling Whole-Body Dexterous Humanoid Data from Third-Person Videos},
  author  = {Shen, Weijie and Liu, Yitian and Liang, Zhixuan and Meng, Yiming and Qin, Yusen and Yan, Yichao and Yang, XiaoKang and Yang, Feng and Xu, Lei and Guan, Xinping and Mu, Yao},
  journal = {arXiv preprint arXiv:2612.23185},
  year    = {2026}
}`,
    },
    {
      id: "pub-dsal",
      shortName: "DSAL",
      sortDate: "2026-12-09",
      diagram: "dsal",
      title: "Dynamics-Supervised Continuous Action Learning",
      authors: [
        "Qishen Wang",
        "Jisong Cai",
        "Yitian Liu",
        "Zanxin Chen",
        "Hengtao Li",
        "Pengxiang Ding",
        "Dahua Lin",
        "Weinan Zhang",
        "Feng Zhao",
        "Yao Mu",
      ],
      coFirst: [],
      venue: {
        short: "arXiv 2026",
        full: "arXiv preprint arXiv:2612.14443",
        date: "Dec 2026",
        isConference: false,
      },
      categories: ["architecture"],
      badges: {
        en: ["+19.0% OOD Shift", "−48.6% Train Cost", "8.9–12.6× Faster"],
        zh: ["分布偏移 +19.0%", "训练成本 −48.6%", "推理加速 8.9–12.6×"],
      },
      tldr: {
        en: "Places continuity at the supervision level for the first time by using closed-form analytic ODE solutions as integration-error-free supervision, generating action chunks in parallel via a single batched forward pass.",
        zh: "首次将动作连续性引入监督层级，基于常微分方程（ODE）闭式解析解在任意查询时刻提供无积分误差监督，摆脱预设基函数约束与串行数值积分，支持单次批量前向并行生成动作块。",
      },
      highlights: {
        en: [
          "Models continuous action evolution via an ODE and supervises policies directly with its closed-form analytic solution at arbitrary query times without sequential numerical integration.",
          "Across visuomotor, VLA, and world–action models, boosts mean success under distribution shift by up to +19.00 percentage points while cutting training cost by 48.6%.",
          "Accelerates action-head inference by 8.93×–12.56× and validates joint gains in success rate, execution speed, and trajectory smoothness on real robots.",
        ],
        zh: [
          "以常微分方程刻画物理动作连续演化，直接用闭式解析解在任意查询时刻构造无积分误差的监督信号，消除串行数值积分带来的延迟与误差累积。",
          "在视觉运动策略、VLA 与世界-动作模型上均取得领先表现，分布偏移下的平均成功率最高提升 19.00 个百分点，同时降低 48.6% 训练开销。",
          "动作头推理速度提升 8.93×–12.56×，并在真实机器人实验中全面验证了成功率、速度与轨迹平滑度的协同收益。",
        ],
      },
      links: [
        { type: "arxiv", url: "https://arxiv.org/abs/2612.14443" },
        { type: "pdf", url: "https://arxiv.org/pdf/2612.14443" },
        { type: "code", url: "https://github.com/Wang-qishen/DSAL" },
      ],
      bibtex: `@article{wang2026dsal,
  title   = {Dynamics-Supervised Continuous Action Learning},
  author  = {Wang, Qishen and Cai, Jisong and Liu, Yitian and Chen, Zanxin and Li, Hengtao and Ding, Pengxiang and Lin, Dahua and Zhang, Weinan and Zhao, Feng and Mu, Yao},
  journal = {arXiv preprint arXiv:2612.14443},
  year    = {2026}
}`,
    },
    {
      id: "pub-dfm-wam",
      shortName: "DFM-WAM",
      sortDate: "2026-11-29",
      diagram: "dfm-wam",
      title:
        "DFM-WAM: Discrete Flow Matching World–Action Models from Pretraining to Post-Training",
      authors: [
        "Yitian Liu",
        "Yuhao Wu",
        "Weijie Shen",
        "Zhixuan Liang",
        "Congsheng Xu",
        "Haotian Liang",
        "Wenjie Xu",
        "Sheng Zhang",
        "Zhongshan Liu",
        "Yinan Mao",
        "Lei Xu",
        "Xinping Guan",
        "Ru Ying",
        "Ran Zheng",
        "Xiaokang Yang",
        "Wenbo Ding",
        "Yao Mu",
      ],
      coFirst: ["Yitian Liu", "Yuhao Wu", "Weijie Shen"],
      venue: {
        short: "arXiv 2026",
        full: "arXiv preprint arXiv:2611.39651",
        date: "Nov 2026",
        isConference: false,
      },
      categories: ["generative", "rl"],
      badges: {
        en: ["First Author", "99.7% LIBERO", "93.75% RoboTwin"],
        zh: ["第一作者", "LIBERO 99.7%", "RoboTwin 93.75%"],
      },
      tldr: {
        en: "Pairs a 1.7B Discrete Flow Matching video expert with a 0.6B action expert under joint cross-entropy pretraining, and unlocks exact path-level PPO post-training via transition-kernel cancellation.",
        zh: "将 1.7B 离散流匹配视频专家与 0.6B 动作专家通过交叉熵联合预训练，并利用转移核消去实现精确路径级重要性采样，贯通世界-动作模型的在线 PPO 强化学习后训练。",
      },
      highlights: {
        en: [
          "Compact 2.3B discrete world–action architecture demonstrating strong transfer from generic discrete video priors (95.35% LIBERO without embodied pretraining; 91.47% across 50-task RoboTwin 2.0).",
          "Derives exact path-level importance sampling ratios across multi-step DFM denoising trajectories via transition-kernel cancellation, elevating LIBERO to 99.7%.",
          "Jointly optimizes both video and action experts under a single PPO objective combining dense visual-change consistency rewards and sparse task rewards, pushing RoboTwin 8-task success to 93.75%.",
        ],
        zh: [
          "2.3B 紧凑型离散世界-动作模型架构，无需具身预训练即可在 LIBERO 达 95.35%，扩展预训练后在 50 任务 RoboTwin 2.0 达 91.47%。",
          "通过转移核消去推导多步离散流匹配去噪轨迹的精确路径级重要性采样比，在线 RL 将 LIBERO 成功率推升至 99.7%。",
          "在统一 PPO 目标下融合稠密视觉变化一致性奖励与稀疏任务奖励，协同优化视频专家与动作专家，将 RoboTwin 8 任务成功率提升至 93.75%。",
        ],
      },
      links: [
        { type: "arxiv", url: "https://arxiv.org/abs/2611.39651" },
        { type: "pdf", url: "https://arxiv.org/pdf/2611.39651" },
      ],
      bibtex: `@article{liu2026dfmwam,
  title   = {DFM-WAM: Discrete Flow Matching World--Action Models from Pretraining to Post-Training},
  author  = {Liu, Yitian and Wu, Yuhao and Shen, Weijie and Liang, Zhixuan and Xu, Congsheng and Liang, Haotian and Xu, Wenjie and Zhang, Sheng and Liu, Zhongshan and Mao, Yinan and Xu, Lei and Guan, Xinping and Ying, Ru and Zheng, Ran and Yang, Xiaokang and Ding, Wenbo and Mu, Yao},
  journal = {arXiv preprint arXiv:2611.39651},
  year    = {2026}
}`,
    },
    {
      id: "pub-qvgm",
      shortName: "Q-VGM",
      sortDate: "2026-06-06",
      diagram: "qvgm",
      title:
        "Q-VGM: Q-Guided Value-Gradient Matching for Offline-to-Online RL of Flow-Matching VLA Policies",
      authors: [
        "Ziqian Wang",
        "Rui Zhang",
        "Jiayu Sun",
        "Yitian Liu",
        "Xingjian Mao",
        "Minqian Wang",
        "Yao Mu",
      ],
      coFirst: ["Ziqian Wang", "Rui Zhang"],
      venue: {
        short: "arXiv 2026",
        full: "arXiv preprint arXiv:2606.08015",
        date: "Jun 2026",
        isConference: false,
      },
      categories: ["rl"],
      badges: {
        en: ["98.4% LIBERO", "98.3% Real Bimanual", "5.3× Sample Eff."],
        zh: ["LIBERO 98.4%", "真机双臂 98.3%", "样本效率 5.3×"],
      },
      tldr: {
        en: "Converts first-order critic value gradients into denoising-time residual velocity targets for flow-matching VLA policies, enabling stable offline-to-online RL without full-chain BPTT.",
        zh: "将一阶 Critic 价值梯度直接转化为流匹配去噪过程的残差速度场匹配目标，无需贯穿多步去噪链的反向传播即可稳定实现离线到在线策略微调。",
      },
      highlights: {
        en: [
          "Casts policy improvement for flow-matching action experts as optimal control over denoising dynamics without requiring tractable action log-likelihoods or multi-step BPTT.",
          "Uses first-order value gradients from an action-sensitive chunk critic (trained with IQL offline and TD online) to construct local residual velocity targets.",
          "Reaches 98.4% on LIBERO with 5.3× higher sample efficiency than on-policy RL, and lifts real-world bimanual manipulation from 66.7% to 98.3% offline.",
        ],
        zh: [
          "将流匹配动作专家的策略改进转化为去噪动力学上的最优控制问题，规避难以计算的动作似然与不稳定的多步去噪链梯度反传。",
          "通过离线 IQL 与在线 TD 训练动作敏感 Chunk Critic，利用一阶价值梯度构造局部残差速度场监督信号。",
          "在 LIBERO 上达 98.4% 且样本效率较在线策略 RL 提升 5.3×，真机双臂操作离线微调成功率由 66.7% 跃升至 98.3%。",
        ],
      },
      links: [
        { type: "arxiv", url: "https://arxiv.org/abs/2606.08015" },
        { type: "pdf", url: "https://arxiv.org/pdf/2606.08015" },
        { type: "project", url: "https://wzzzzq.github.io/qvgm-site/" },
      ],
      bibtex: `@article{wang2026qvgm,
  title   = {Q-VGM: Q-Guided Value-Gradient Matching for Offline-to-Online RL of Flow-Matching VLA Policies},
  author  = {Wang, Ziqian and Zhang, Rui and Sun, Jiayu and Liu, Yitian and Mao, Xingjian and Wang, Minqian and Mu, Yao},
  journal = {arXiv preprint arXiv:2606.08015},
  year    = {2026}
}`,
    },
    {
      id: "pub-mm-act",
      shortName: "MM-ACT",
      sortDate: "2026-06-03",
      diagram: "mm-act",
      title: "MM-ACT: Learn from Multimodal Parallel Generation to Act",
      authors: [
        "Haotian Liang",
        "Xinyi Chen",
        "Bin Wang",
        "Mingkang Chen",
        "Yitian Liu",
        "Yuhao Zhang",
        "Zanxin Chen",
        "Tianshuo Yang",
        "Yilun Chen",
        "Jiangmiao Pang",
        "Dong Liu",
        "Xiaokang Yang",
        "Yao Mu",
        "Wenqi Shao",
        "Ping Luo",
      ],
      coFirst: ["Haotian Liang", "Xinyi Chen"],
      venue: {
        short: "CVPR 2026",
        full: "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)",
        date: "Jun 2026",
        isConference: true,
      },
      categories: ["generative", "architecture"],
      badges: {
        en: ["96.3% LIBERO", "72.0% Real Franka", "Unified Token Space"],
        zh: ["LIBERO 96.3%", "真机 Franka 72.0%", "统一离散词元"],
      },
      tldr: {
        en: "Unifies text planning, future image prediction, and robotic action generation in a single shared discrete token space with parallel decoding for efficient generalist manipulation.",
        zh: "在统一共享离散词元空间中协同建模子任务文本规划、未来视觉帧预测与机器人动作生成，结合重掩码与单步并行解码实现高效通用操作。",
      },
      highlights: {
        en: [
          "Shared discrete token representation seamlessly handles interleaved multimodal inputs across sub-task planning, visual forecasting, and motor control.",
          "Combines re-mask parallel decoding for text/image generation with one-step parallel decoding for real-time action execution.",
          "Context-shared multimodal supervision boosts action execution, achieving 96.3% on LIBERO, 72.0% on real Franka tasks, and strong OOD generalization on RoboTwin 2.0.",
        ],
        zh: [
          "统一离散词元表征将子任务规划、未来图像预测与动作控制无缝纳入同一上下文共享训练范式。",
          "对文本和图像采用重掩码并行解码，对动作采用单步并行解码，大幅提升实时控制推理效率。",
          "在 LIBERO 取得 96.3% 总成功率、真机 Franka 达 72.0%，并在 RoboTwin 2.0 双臂操作中展现优异域外鲁棒性。",
        ],
      },
      links: [
        {
          type: "paper",
          url: "https://openaccess.thecvf.com/content/CVPR2026/html/Liang_MM-ACT_Learn_from_Multimodal_Parallel_Generation_to_Act_CVPR_2026_paper.html",
        },
        { type: "arxiv", url: "https://arxiv.org/abs/2512.00975" },
        { type: "code", url: "https://github.com/HHYHRHY/MM-ACT" },
      ],
      bibtex: `@inproceedings{liang2026mmact,
  title     = {MM-ACT: Learn from Multimodal Parallel Generation to Act},
  author    = {Liang, Haotian and Chen, Xinyi and Wang, Bin and Chen, Mingkang and Liu, Yitian and Zhang, Yuhao and Chen, Zanxin and Yang, Tianshuo and Chen, Yilun and Pang, Jiangmiao and Liu, Dong and Yang, Xiaokang and Mu, Yao and Shao, Wenqi and Luo, Ping},
  booktitle = {Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)},
  month     = {June},
  year      = {2026}
}`,
    },
    {
      id: "pub-hivla",
      shortName: "HiVLA",
      sortDate: "2026-04-15",
      diagram: "hivla",
      title:
        "HiVLA: A Visual-Grounded-Centric Hierarchical Embodied Manipulation System",
      authors: [
        "Tianshuo Yang",
        "Guanyu Chen",
        "Yutian Chen",
        "Zhixuan Liang",
        "Yitian Liu",
        "Zanxin Chen",
        "Chunpu Xu",
        "Haotian Liang",
        "Jiangmiao Pang",
        "Yao Mu",
        "Ping Luo",
      ],
      coFirst: ["Tianshuo Yang", "Guanyu Chen"],
      venue: {
        short: "arXiv 2026",
        full: "arXiv preprint arXiv:2604.14125",
        date: "Apr 2026",
        isConference: false,
      },
      categories: ["architecture"],
      badges: {
        en: ["Hierarchical VLA", "Visual Grounding"],
        zh: ["分层 VLA", "视觉定位规划"],
      },
      tldr: {
        en: "Decouples frozen VLM visual-grounded semantic planning from a cascaded cross-attention flow-matching DiT motor expert for long-horizon, fine-grained manipulation.",
        zh: "解耦冻结 VLM 的高层视觉定位规划与配备级联交叉注意力的流匹配 DiT 底层动作专家，兼顾零样本语义推理与复杂杂乱场景中的精细操作。",
      },
      highlights: {
        en: [
          "Preserves broad zero-shot reasoning of base VLMs by keeping the high-level planner frozen and outputting structured subtask instructions with target bounding boxes.",
          "Low-level flow-matching DiT employs cascaded cross-attention to sequentially fuse global scene context, high-resolution object-centric crops, and skill semantics.",
          "Excels at long-horizon skill composition and fine-grained small-object manipulation across simulation and real-world robots.",
        ],
        zh: [
          "冻结高层 VLM 规划器以完整保留基础模型的零样本推理能力，输出包含子任务指令与精确目标定位框的结构化规划。",
          "底层流匹配 DiT 动作专家借助级联交叉注意力依次融合全局场景上下文、高分辨率物体局部裁剪与技能语义。",
          "在仿真与真机环境中显著提升了长程技能组合与杂乱场景下小物体精细操作表现。",
        ],
      },
      links: [
        { type: "arxiv", url: "https://arxiv.org/abs/2604.14125" },
        { type: "pdf", url: "https://arxiv.org/pdf/2604.14125" },
        { type: "project", url: "https://tianshuoy.github.io/HiVLA-page/" },
      ],
      bibtex: `@article{yang2026hivla,
  title   = {HiVLA: A Visual-Grounded-Centric Hierarchical Embodied Manipulation System},
  author  = {Yang, Tianshuo and Chen, Guanyu and Chen, Yutian and Liang, Zhixuan and Liu, Yitian and Chen, Zanxin and Xu, Chunpu and Liang, Haotian and Pang, Jiangmiao and Mu, Yao and Luo, Ping},
  journal = {arXiv preprint arXiv:2604.14125},
  year    = {2026}
}`,
    },
    {
      id: "pub-adamoe",
      shortName: "AdaMoE-VLA",
      sortDate: "2025-10-16",
      diagram: "adamoe",
      title:
        "Expertise Need Not Monopolize: Action-Specialized Mixture of Experts for Vision-Language-Action Learning",
      authors: [
        "Weijie Shen",
        "Yitian Liu",
        "Yuhao Wu",
        "Zhixuan Liang",
        "Sijia Gu",
        "Dehui Wang",
        "Tian Nian",
        "Lei Xu",
        "Yusen Qin",
        "Jiangmiao Pang",
        "Xinping Guan",
        "Xiaokang Yang",
        "Yao Mu",
      ],
      coFirst: ["Weijie Shen", "Yitian Liu", "Yuhao Wu", "Zhixuan Liang"],
      venue: {
        short: "arXiv 2025",
        full: "arXiv preprint arXiv:2510.14300",
        date: "Oct 2025",
        isConference: false,
      },
      categories: ["architecture"],
      badges: {
        en: ["Co-first Author", "+21.5% Real-World", "+9.3% RoboTwin"],
        zh: ["共同一作", "真机 +21.5%", "RoboTwin +9.3%"],
      },
      tldr: {
        en: "Scales pretrained dense VLA action experts with sparsely activated MoE layers while decoupling expert selection from weighting via an independent scale adapter.",
        zh: "继承稠密预训练 VLA 权重并将动作专家扩展为稀疏激活 MoE，通过独立尺度适配器解耦专家选择与专家加权，打破传统路由的“赢家通吃”局限。",
      },
      highlights: {
        en: [
          "Inherits weights from dense pretrained VLA models and upgrades feedforward layers in the action expert into sparsely activated Mixture-of-Experts layers.",
          "Decouples expert selection (router) from expert weighting (independent scale adapter) so multiple action experts collaborate rather than monopolize.",
          "Achieves +1.8% on LIBERO, +9.3% on RoboTwin, and +21.5% improvement in real-world robotic manipulation benchmarks.",
        ],
        zh: [
          "充分利用稠密预训练 VLA 权重，将动作专家中的前馈层升级为稀疏激活的混合专家层，平衡模型容量与实时控制效率。",
          "引入独立尺度适配器将专家选择与贡献加权解耦，缓解负载均衡损失与任务优化之间的冲突，促进多专家协同。",
          "在 LIBERO（+1.8%）、RoboTwin（+9.3%）以及真机操作任务（+21.5%）上带来显著性能增益。",
        ],
      },
      links: [
        { type: "arxiv", url: "https://arxiv.org/abs/2510.14300" },
        { type: "pdf", url: "https://arxiv.org/pdf/2510.14300" },
        { type: "project", url: "https://charleshen1412.github.io/AdaMoE-VLA/" },
        { type: "code", url: "https://github.com/ScaleLab-SJTU/AdaMoE-VLA" },
      ],
      bibtex: `@article{shen2025adamoe,
  title   = {Expertise Need Not Monopolize: Action-Specialized Mixture of Experts for Vision-Language-Action Learning},
  author  = {Shen, Weijie and Liu, Yitian and Wu, Yuhao and Liang, Zhixuan and Gu, Sijia and Wang, Dehui and Nian, Tian and Xu, Lei and Qin, Yusen and Pang, Jiangmiao and Guan, Xinping and Yang, Xiaokang and Mu, Yao},
  journal = {arXiv preprint arXiv:2510.14300},
  year    = {2025}
}`,
    },
  ],

  education: [
    {
      period: { en: "2026 – Present", zh: "2026 – 至今" },
      degree: {
        en: "Ph.D. Student in Computer Science",
        zh: "计算机科学与技术 · 博士研究生",
      },
      institution: {
        en: "Shanghai Jiao Tong University (SJTU)",
        zh: "上海交通大学",
      },
      detail: {
        en: 'School of Computer Science · <a href="https://scalelab-sjtu.github.io/" target="_blank" rel="noopener">ScaleLab</a> · Advised by <a href="https://yaomarkmu.github.io/" target="_blank" rel="noopener">Prof. Yao Mu</a>',
        zh: '计算机科学与技术系 · <a href="https://scalelab-sjtu.github.io/" target="_blank" rel="noopener">ScaleLab 实验室</a> · 导师：<a href="https://yaomarkmu.github.io/" target="_blank" rel="noopener">穆尧老师</a>',
      },
    },
    {
      period: { en: "2022 – 2026", zh: "2022 – 2026" },
      degree: {
        en: "Undergraduate Study",
        zh: "本科阶段",
      },
      institution: {
        en: "Shanghai Jiao Tong University (SJTU)",
        zh: "上海交通大学",
      },
      detail: {
        en: "Research focus on Hand-Object Interaction Reconstruction and Embodied AI.",
        zh: "本科期间开展手-物交互重建与具身智能方向研究。",
      },
    },
  ],
};
