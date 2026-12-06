/**
 * 网站唯一数据源（中英双语）
 * ============================================================
 * 后续你只需要修改这个文件，即可替换成你的真实个人信息与成果案例。
 * 注意：对外公网展示时，请保持业务数据与项目代号脱敏。
 */

window.SITE_DATA = {
  // 基础信息（中英文共用）
  profile: {
    email: "hello@example.com",
    socials: [
      { label: "GitHub", url: "https://github.com/your-username" },
      { label: "LinkedIn", url: "https://linkedin.com/in/your-profile" },
      { label: "Resume (PDF)", url: "#contact" }
    ]
  },

  // 中文内容
  zh: {
    metaTitle: "Alex Chen · 数据科学与策略成果展示",
    brand: "Alex Chen",
    nav: {
      work: "精选成果",
      writing: "方法沉淀",
      about: "关于我",
      contact: "联系"
    },
    hero: {
      badge: "专注增长策略 · 因果推断 · 推荐与商业化效率",
      title: "用实验设计与因果建模，把复杂业务问题转化为可验证的增长成果。",
      subtitle:
        "数据科学家与分析策略负责人。长期聚焦推荐系统效率、用户长期留存保护与商业化成本优化，擅长从指标定义、因果归因到策略落地的端到端闭环。",
      tags: ["因果推断与 Uplift", "A/B 实验体系", "推荐与体验度量", "数据分析工作流"],
      ctaPrimary: "查看代表成果",
      ctaSecondary: "联系交流"
    },
    highlights: [
      { value: "-8.4%", label: "核心场景单位流量成本优化" },
      { value: "+3.2%", label: "高敏人群长期留存（LT）提升" },
      { value: "40+", label: "主导设计与复盘的线上核心实验" },
      { value: "10x", label: "归因诊断从天级压缩至小时级" }
    ],
    work: {
      eyebrow: "Selected Work",
      title: "精选项目与成果案例",
      allFilter: "全部",
      viewDetail: "查看案例详情 →",
      modalLabels: {
        context: "背景与核心痛点",
        approach: "方法论与解决方案",
        impact: "落地结果与业务价值",
        chartTitle: "策略效果示意（脱敏模拟数据）"
      }
    },
    projects: [
      {
        id: "traffic-cost",
        category: "效率优化",
        period: "2026",
        title: "多目标流量成本优化与归因框架",
        summary:
          "建立成本效率拆解公式与红线预警机制，在保障商业化转化规模的同时，精准定位高成本低效流量来源并推动策略迭代。",
        impacts: ["单位流量成本 -8.4%", "核心转化稳定", "归因效率 5x"],
        role: "方法论设计 · 归因模型 · 策略协同",
        kpis: [
          { value: "-8.4%", label: "单位流量成本变化" },
          { value: "+1.6%", label: "边际 ROI 改善" },
          { value: "< 1h", label: "异常波动定位耗时" }
        ],
        context:
          "在多业务线共用推荐流量的场景下，商业化投放与生态体验之间存在显著权衡。原有评估体系只关注单一转化指标，难以区分自然波动与策略引起的成本抬升。",
        approach: [
          "构建可加性成本变化率拆解公式，将整体波动归因至曝光结构、竞价出价与转化率三个正交维度。",
          "引入虚拟对照组与跨日期实验贡献度估计，剔除大盘季节性与长周期策略干扰。",
          "搭建自动化诊断模板，在日级监控触发异常时直接输出 Top 贡献因子与待验证假设清单。"
        ],
        results: [
          "在不牺牲核心转化目标的前提下，推动季度流量成本占比累计下降 8.4%。",
          "归因排查由人工 1–2 天缩短至 1 小时内，沉淀为团队复用分析标准。"
        ],
        chart: [
          { label: "优化前基线", value: 100, display: "100.0", baseline: true },
          { label: "出价校准阶段", value: 95.8, display: "95.8" },
          { label: "分层效率优化", value: 91.6, display: "91.6" }
        ]
      },
      {
        id: "lt-uplift",
        category: "因果推断",
        period: "2025 – 2026",
        title: "基于 Causal Forest 的长期留存保护与防空转模型",
        summary:
          "利用异质性处理效应（HTE）识别对激励与体验最敏感的用户分层，避免策略在无增量人群上“空转”，实现长期留存与成本双赢。",
        impacts: ["目标分层 LT +3.2%", "无效触达 -35%", "全量上线"],
        role: "因果建模 · 实验验证 · 策略落地",
        kpis: [
          { value: "+3.2%", label: "敏感分层长期留存" },
          { value: "-35%", label: "低增量人群预算节省" },
          { value: "9 类", label: "用户活跃×偏好分层" }
        ],
        context:
          "传统全量激励或回捞策略往往存在严重“空转”——大量本来就会留存的用户消耗了预算，而真正处于流失边缘的高价值用户未能得到足够覆盖。",
        approach: [
          "基于历史随机实验数据训练 Causal Forest Uplift 模型，估计个体层面的长期留存增量（CATE）。",
          "结合活跃度与内容偏好构建二维用户矩阵，诊断各分层 cpLT（单位留存成本）差异。",
          "通过在线分层 A/B 实验验证模型排序能力（Qini 曲线）与长期稳健性。"
        ],
        results: [
          "在同等预算约束下，高敏感人群 7 日留存相对提升 3.2%，整体成本效率显著改善。",
          "模型框架复用至多条增长与回捞策略线，成为标准准入工具。"
        ],
        chart: [
          { label: "随机全量策略", value: 52, display: "1.00x", baseline: true },
          { label: "规则分层策略", value: 71, display: "1.36x" },
          { label: "Uplift 模型策略", value: 92, display: "1.77x" }
        ]
      },
      {
        id: "experience-metric",
        category: "体验度量",
        period: "2025",
        title: "推荐内容体验代理指标与重复度诊断体系",
        summary:
          "针对调研问卷样本稀疏、反馈周期长的痛点，构建端内行为代理指标，量化内容重复度与疲劳感对长期留存的影响。",
        impacts: ["代理相关性 0.78", "实验周期缩短 60%", "负反馈 -11%"],
        role: "指标构建 · 多因子分析 · 路线图规划",
        kpis: [
          { value: "0.78", label: "与调研满意度相关性" },
          { value: "-60%", label: "体验类策略验证周期" },
          { value: "-11%", label: "高频重复负反馈率" }
        ],
        context:
          "内容同质化与重复推荐是影响用户体验的核心痛点，但依赖人工问卷（NPS）周期长、噪音大，导致推荐算法团队难以快速迭代体验优化策略。",
        approach: [
          "结合负反馈二级理由、短播跳过率与类目/创作者连续曝光特征，构造高频可观测的端内代理指标。",
          "使用面板回归与双稳健估计方法，校准短期体验提升与商业化变现之间的长期弹性。",
          "沉淀多因子诊断框架，定位不同内容生态下导致疲劳感的主因。"
        ],
        results: [
          "端内代理指标与离线问卷趋势保持高度一致，将体验策略的验证周期缩短 60%。",
          "推动个性化多样性策略落地，高频负反馈率下降 11%。"
        ],
        chart: [
          { label: "无多样性约束", value: 88, display: "基线 100%", baseline: true },
          { label: "类目打散规则", value: 82, display: "负反馈 -6%" },
          { label: "个性化疲劳建模", value: 78, display: "负反馈 -11%" }
        ]
      },
      {
        id: "analysis-workbench",
        category: "工程与工具",
        period: "2026",
        title: "知识驱动的自助式分析与假设验证工作台",
        summary:
          "围绕“假设 → 取数 → 验证 → 沉淀”闭环，搭建模块化知识库、SQL 模板库与实验复盘工作流，让团队验证速度提升一个量级。",
        impacts: ["验证周期 天→小时", "模板复用率 80%+", "零重复踩坑"],
        role: "架构设计 · 工作流搭建 · 评估闭环",
        kpis: [
          { value: "10x", label: "端到端假设验证提速" },
          { value: "80%+", label: "高频分析模板复用率" },
          { value: "100%", label: "结论附带证据状态追踪" }
        ],
        context:
          "日常分析工作中大量时间消耗在口径对齐、重复写样板 SQL 以及翻找历史实验结论上，导致核心深度思考被事务性工作挤压。",
        approach: [
          "按“假设层、事实层、方法层、执行层”设计分层知识架构，显式标注每条结论的证据状态。",
          "将高频归因、实验复盘与分人群诊断沉淀为参数化 SQL 与自动化报告流程。",
          "建立小型评测集与反馈闭环，持续迭代分析路由与口径准确性。"
        ],
        results: [
          "将常见归因与实验复盘从天级压缩至小时级，显著降低新人上手成本。",
          "所有新结论自动回写假设日志，避免团队反复验证已被证伪的方向。"
        ],
        chart: [
          { label: "传统人工分析", value: 95, display: "1.5 天", baseline: true },
          { label: "模板化脚本", value: 42, display: "4 小时" },
          { label: "知识工作台闭环", value: 18, display: "< 1 小时" }
        ]
      }
    ],
    writing: {
      eyebrow: "Thinking & Notes",
      title: "方法论与思考沉淀"
    },
    notes: [
      {
        date: "2026-10",
        readTime: "6 分钟阅读",
        title: "为什么绝大多数“归因分析”止步于现象描述？",
        desc: "拆解指标波动时，如何区分结构性变化与单点效率变化，避免把相关性误当成决策依据。",
        tag: "归因方法论"
      },
      {
        date: "2026-07",
        readTime: "8 分钟阅读",
        title: "从 ATE 到 CATE：因果森林在业务分层策略中的实践笔记",
        desc: "记录 Uplift 建模在样本偏差、噪声标签和线上灰度验证中的常见陷阱与工程取舍。",
        tag: "因果推断"
      },
      {
        date: "2026-03",
        readTime: "5 分钟阅读",
        title: "短期变现与长期体验：如何设计可落地的权衡框架",
        desc: "当体验优化带来短期指标承压时，如何用长期价值兑换率统一多团队的决策语言。",
        tag: "指标体系"
      }
    ],
    about: {
      eyebrow: "About",
      title: "关于我",
      paragraphs: [
        "我是一名专注推荐系统、增长策略与商业化效率的数据科学家。相比单纯产出一次性报告，我更看重建立可复用的度量体系、因果工具与决策机制，让团队的每一次迭代都有清晰依据。",
        "过去几年间，我深度参与了推荐效率、用户长期留存保护与内容体验度量等方向，习惯在业务直觉、统计严谨性与工程落地速度之间寻找最佳平衡点。"
      ],
      skills: [
        "Hive SQL / Spark",
        "Python / CausalML",
        "A/B Testing & HTE",
        "推荐与增长策略",
        "指标体系与归因",
        "数据产品化工作流"
      ],
      timelineTitle: "核心经历",
      timeline: [
        {
          period: "2024 – 至今",
          role: "资深数据科学家 · 增长与推荐策略",
          desc: "负责流量成本效率优化、长期留存保护模型及体验度量体系建设。"
        },
        {
          period: "2021 – 2024",
          role: "数据科学家 · 商业化与实验平台",
          desc: "主导多场景实验方法升级、因果归因分析及核心商业指标拆解。"
        },
        {
          period: "2019 – 2021",
          role: "数据分析师 · 消费者产品",
          desc: "搭建核心漏斗监控与用户分群体系，支持产品从 0 到 1 的增长迭代。"
        }
      ]
    },
    contact: {
      eyebrow: "Contact",
      title: "欢迎交流与合作",
      desc: "如果你对数据科学、实验设计、因果推断或上述案例感兴趣，欢迎随时发邮件联系。",
      copyBtn: "复制邮箱",
      copiedToast: "已复制邮箱地址："
    },
    footer: {
      copy: "© 2026 Alex Chen. 保留所有权利。",
      note: "本站点所有案例数据均已脱敏处理"
    }
  },

  // English Content
  en: {
    metaTitle: "Alex Chen · Data Science & Strategy Portfolio",
    brand: "Alex Chen",
    nav: {
      work: "Selected Work",
      writing: "Notes",
      about: "About",
      contact: "Contact"
    },
    hero: {
      badge: "Growth Strategy · Causal Inference · Recommendation Efficiency",
      title: "Turning complex product & ecosystem trade-offs into verifiable growth.",
      subtitle:
        "Data scientist focused on recommendation efficiency, long-term user retention, and traffic cost optimization. I build end-to-end loops from metric design and causal attribution to scalable strategy rollout.",
      tags: ["Causal Inference & Uplift", "Experimentation", "Experience Metrics", "Analytics Workflows"],
      ctaPrimary: "View Selected Work",
      ctaSecondary: "Get in Touch"
    },
    highlights: [
      { value: "-8.4%", label: "Unit traffic cost reduction in core feeds" },
      { value: "+3.2%", label: "Long-term retention lift in sensitive cohorts" },
      { value: "40+", label: "Core online experiments designed & reviewed" },
      { value: "10x", label: "Attribution turnaround from days to hours" }
    ],
    work: {
      eyebrow: "Selected Work",
      title: "Featured Projects & Case Studies",
      allFilter: "All",
      viewDetail: "Read case study →",
      modalLabels: {
        context: "Context & Problem",
        approach: "Methodology & Approach",
        impact: "Outcome & Business Impact",
        chartTitle: "Illustrative Impact (Anonymized Data)"
      }
    },
    projects: [
      {
        id: "traffic-cost",
        category: "Efficiency",
        period: "2026",
        title: "Multi-Objective Traffic Cost Optimization & Attribution",
        summary:
          "Designed a cost-ratio decomposition framework and guardrail mechanism to pinpoint inefficient traffic spend while preserving core conversion scale.",
        impacts: ["Traffic Cost -8.4%", "Conversion Neutral", "5x Faster RCA"],
        role: "Framework Design · Attribution · Strategy",
        kpis: [
          { value: "-8.4%", label: "Unit traffic cost change" },
          { value: "+1.6%", label: "Marginal ROI improvement" },
          { value: "< 1h", label: "Anomaly root-cause latency" }
        ],
        context:
          "In shared recommendation feeds, monetization spend and organic ecosystem health constantly compete. Single-metric tracking made it difficult to separate seasonality from strategy-driven cost inflation.",
        approach: [
          "Derived an additive cost-rate decomposition separating impression mix, bidding dynamics, and conversion efficiency.",
          "Combined cross-date experiment contribution estimation with synthetic baselines to isolate true incremental impact.",
          "Automated daily diagnostic outputs ranking top contributing factors and actionable next-step hypotheses."
        ],
        results: [
          "Delivered an 8.4% quarterly reduction in traffic cost ratio without compromising core conversion targets.",
          "Cut anomaly investigation time from 1–2 days to under an hour across the analytics team."
        ],
        chart: [
          { label: "Baseline", value: 100, display: "100.0", baseline: true },
          { label: "Bid Calibration", value: 95.8, display: "95.8" },
          { label: "Cohort Efficiency", value: 91.6, display: "91.6" }
        ]
      },
      {
        id: "lt-uplift",
        category: "Causal Inference",
        period: "2025 – 2026",
        title: "Causal Forest Uplift Modeling for Long-Term Retention",
        summary:
          "Used heterogeneous treatment effect (HTE) modeling to target retention-sensitive cohorts, cutting wasted incentive spend while lifting long-term engagement.",
        impacts: ["Target Cohort LT +3.2%", "Wasted Spend -35%", "Productionized"],
        role: "Causal Modeling · Online Eval · Rollout",
        kpis: [
          { value: "+3.2%", label: "Sensitive cohort retention" },
          { value: "-35%", label: "Low-uplift budget saved" },
          { value: "9", label: "Activity × affinity segments" }
        ],
        context:
          "Blanket retention incentives often suffer from heavy deadweight loss—rewarding users who would stay anyway while under-serving users genuinely at risk of churn.",
        approach: [
          "Trained Causal Forest models on historical randomized experiments to estimate individual-level retention uplift (CATE).",
          "Built a 2D activity-by-engagement diagnostic matrix to monitor cost per incremental retained user (cpLT).",
          "Validated ranking power via Qini curves and confirmed stability through stratified online A/B testing."
        ],
        results: [
          "Improved 7-day retention by 3.2% in high-sensitivity segments under a fixed budget constraint.",
          "Adopted as the standard targeting gate across multiple retention and reactivation initiatives."
        ],
        chart: [
          { label: "Blanket Rollout", value: 52, display: "1.00x", baseline: true },
          { label: "Rule-Based", value: 71, display: "1.36x" },
          { label: "Uplift Model", value: 92, display: "1.77x" }
        ]
      },
      {
        id: "experience-metric",
        category: "Experience",
        period: "2025",
        title: "In-App Experience Proxy & Content Repetition Diagnostics",
        summary:
          "Built behavioral proxy metrics to overcome slow survey feedback loops, quantifying how content repetition and fatigue impact long-term retention.",
        impacts: ["0.78 Survey Corr.", "60% Faster Eval", "Neg. Feedback -11%"],
        role: "Metric Design · Multi-Factor Analysis · Roadmap",
        kpis: [
          { value: "0.78", label: "Correlation with NPS survey" },
          { value: "-60%", label: "Strategy validation cycle" },
          { value: "-11%", label: "Repetition negative feedback" }
        ],
        context:
          "Content fatigue and repetitive feeds erode user trust, yet traditional survey metrics are too sparse and slow to guide weekly ranking iterations.",
        approach: [
          "Engineered high-frequency behavioral proxies combining fine-grained dislike reasons, early skips, and consecutive exposure patterns.",
          "Calibrated short-term monetization vs. long-term retention trade-offs using panel regression and doubly robust estimators.",
          "Delivered a multi-factor diagnostic suite to identify primary fatigue drivers across content verticals."
        ],
        results: [
          "Achieved 0.78 directional alignment with offline satisfaction surveys while cutting experiment cycles by 60%.",
          "Enabled personalized diversity controls that lowered repetition-related negative feedback by 11%."
        ],
        chart: [
          { label: "No Diversity Cap", value: 88, display: "Baseline", baseline: true },
          { label: "Category Scatter", value: 82, display: "-6% Dislike" },
          { label: "Personalized Fatigue", value: 78, display: "-11% Dislike" }
        ]
      },
      {
        id: "analysis-workbench",
        category: "Systems & Tools",
        period: "2026",
        title: "Knowledge-Driven Analytics & Hypothesis Workbench",
        summary:
          "Designed a modular knowledge base, parameterized SQL library, and evidence-tracking workflow to accelerate the hypothesis-to-decision loop.",
        impacts: ["Days → Hours", "80%+ Template Reuse", "Evidence Tracking"],
        role: "System Design · Workflow · Eval Loop",
        kpis: [
          { value: "10x", label: "Faster hypothesis validation" },
          { value: "80%+", label: "Core SQL template reuse" },
          { value: "100%", label: "Explicit evidence status" }
        ],
        context:
          "Analysts routinely lose hours realigning metric definitions, rewriting boilerplate SQL, and searching scattered docs for past experiment findings.",
        approach: [
          "Structured assets into four layers—hypotheses, verified facts, methodology, and executable templates—with explicit evidence states.",
          "Standardized recurring attribution and experiment deep-dives into parameterized templates and reproducible pipelines.",
          "Added an evaluation benchmark and feedback loop to continuously improve analytical accuracy."
        ],
        results: [
          "Compressed routine attribution and experiment reviews from days to under an hour.",
          "Eliminated redundant investigations by logging every validated and falsified hypothesis."
        ],
        chart: [
          { label: "Manual Ad-Hoc", value: 95, display: "1.5 days", baseline: true },
          { label: "Scripted Templates", value: 42, display: "4 hours" },
          { label: "Workbench Loop", value: 18, display: "< 1 hour" }
        ]
      }
    ],
    writing: {
      eyebrow: "Thinking & Notes",
      title: "Methodology & Reflections"
    },
    notes: [
      {
        date: "2026-10",
        readTime: "6 min read",
        title: "Why Most Metric Attribution Stops at Description",
        desc: "How to separate structural mix shifts from true rate changes before turning correlations into product decisions.",
        tag: "Attribution"
      },
      {
        date: "2026-07",
        readTime: "8 min read",
        title: "From ATE to CATE: Practical Lessons from Causal Forests",
        desc: "Field notes on handling sample bias, noisy long-term labels, and online validation for uplift models.",
        tag: "Causal Inference"
      },
      {
        date: "2026-03",
        readTime: "5 min read",
        title: "Balancing Short-Term Revenue and Long-Term User Experience",
        desc: "Building a shared exchange-rate framework so product, ranking, and monetization teams speak the same language.",
        tag: "Metrics"
      }
    ],
    about: {
      eyebrow: "About",
      title: "About Me",
      paragraphs: [
        "I am a data scientist specializing in recommendation systems, growth strategy, and monetization efficiency. Rather than delivering one-off analyses, I focus on building reusable metric frameworks, causal tooling, and decision systems.",
        "Over the past few years, I have worked closely with product and engineering teams on traffic efficiency, long-term retention protection, and user experience measurement—balancing statistical rigor with execution speed."
      ],
      skills: [
        "Hive SQL / Spark",
        "Python / CausalML",
        "A/B Testing & HTE",
        "Recommendation & Growth",
        "Metric & Attribution Design",
        "Analytics Workflows"
      ],
      timelineTitle: "Experience",
      timeline: [
        {
          period: "2024 – Present",
          role: "Senior Data Scientist · Growth & Recommendations",
          desc: "Leading traffic cost optimization, long-term retention uplift modeling, and experience metrics."
        },
        {
          period: "2021 – 2024",
          role: "Data Scientist · Monetization & Experimentation",
          desc: "Drove experimentation methodology upgrades, causal attribution, and core revenue diagnostics."
        },
        {
          period: "2019 – 2021",
          role: "Data Analyst · Consumer Products",
          desc: "Built funnel telemetry and user segmentation to support early-stage product growth."
        }
      ]
    },
    contact: {
      eyebrow: "Contact",
      title: "Let's Connect",
      desc: "Interested in data science, experimentation, causal inference, or any of the case studies above? Feel free to reach out.",
      copyBtn: "Copy Email",
      copiedToast: "Copied email address: "
    },
    footer: {
      copy: "© 2026 Alex Chen. All rights reserved.",
      note: "All metrics shown are anonymized for demonstration."
    }
  }
};
