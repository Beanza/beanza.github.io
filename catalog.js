const researchProjects = [
  {
    title: "DressAgent 单层短袖修版实验",
    category: "研究",
    year: 2026,
    status: "局部复现",
    summary: "基于 GarmentCode 搭建编辑、仿真、轮廓测量和回滚流程。以固定人台上的三组合成目标测试单层短袖修版，验证范围限于这一设定。",
    links: [{ label: "参考论文", url: "https://arxiv.org/abs/2610.15582" }]
  },
  {
    title: "可编辑纸样检索与重排",
    category: "研究",
    year: 2026,
    status: "受控预实验",
    summary: "在有限的上装候选库中比较视觉相似度检索与结合几何可编辑性的重排，并独立检查生成纸样的轮廓和缝边。另设服装家族留出条件，考察候选范围对结果的影响。"
  },
  {
    title: "服装接触压力与局部放量",
    category: "研究",
    year: 2026,
    status: "仿真实验",
    summary: "以运动短裤为例，在固定人台和材料下比较裆区局部放量前后的接触压力与间隙。压力来自静态仿真，实物压力仍需样衣与传感器验证。"
  },
  {
    title: "步态下的服装动态仿真",
    category: "研究",
    year: 2026,
    status: "双视角演示",
    summary: "制作上衣与长裤的步行仿真演示，在两个视角下检查同一组仿真状态，配合逐帧几何与接触记录做可视审查。"
  },
  {
    title: "连衣裙及运动上衣碰撞审查",
    category: "研究",
    year: 2026,
    status: "数值验证",
    summary: "对比不同有符号距离方法在连衣裙上的碰撞判断，并检查运动上衣动态仿真中的穿透与自交。运动上衣仍有未通过的几何检查。"
  },
  {
    title: "GarmentCode 与工业生产纸样对照",
    category: "研究",
    year: 2026,
    status: "案例分析",
    summary: "以袖片为例，对照数字纸样的裁片轮廓与缝合拓扑，以及生产交接所需的裁剪线、缝份、刀口、布纹和袖山吃势。",
    links: [{ label: "GarmentCode 原论文", url: "https://arxiv.org/abs/2306.03642" }]
  },
  {
    title: "GarmentCode 与 Garmage 纸样表示对照",
    category: "研究",
    year: 2026,
    status: "源码与样例核查",
    summary: "跟踪两个项目的写盘逻辑，将二维边界、曲线、单位和缝合索引逐项对照，并用同一袖边分析完整边引用与局部缝合区间的表达。",
    links: [
      { label: "GarmentCode 原论文", url: "https://arxiv.org/abs/2306.03642" },
      { label: "GarmageNet 原论文", url: "https://arxiv.org/abs/2504.01483" }
    ]
  },
  {
    title: "GarmageSet 裁片可视化工具",
    category: "研究",
    year: 2026,
    status: "工具原型",
    summary: "从现有 OBJ 文件读取二维纸样坐标并显示分片，把三维坐标映射为颜色以检查几何对应。适用于已含二维坐标的样本。",
    links: [{ label: "GarmageNet 原论文", url: "https://arxiv.org/abs/2504.01483" }]
  },
  {
    title: "ChatGarment 单张服装图像推理",
    category: "研究",
    year: 2026,
    status: "单样本推理",
    summary: "在独立输入目录中运行已有模型，检查单张服装图像对应的 SVG 纸样预览、结构化规格和参数文件。",
    links: [{ label: "原项目", url: "https://github.com/chatgarment/chatgarment.github.io" }]
  },
  {
    title: "Design2GarmentCode 方法研读",
    category: "研究",
    year: 2026,
    status: "复现调研",
    summary: "梳理从设计图、文字等输入到参数化纸样程序的流程，重点关注生成代码的可执行性以及仿真验证环节。",
    links: [{ label: "原论文", url: "https://arxiv.org/abs/2412.08603" }]
  },
  {
    title: "GarmentCode 网页配置器运行验证",
    category: "研究",
    year: 2026,
    status: "系统实践",
    summary: "运行官方配置器，检查参数调整、纸样预览和三维结果生成。部分款式的三维网格仍需排查。",
    links: [{ label: "官方源码", url: "https://github.com/maria-korosteleva/GarmentCode" }]
  },
  {
    title: "服装纸样生成文献与任务梳理",
    category: "研究",
    year: 2026,
    status: "文献调研",
    summary: "按输入、纸样表示、缝合输出和验证方式整理代表性工作，追踪从单图重建、参数化生成到仿真驱动修版的研究路线。"
  }
];

window.PROJECTS = [
  {
    title: "《衣庄：西草市》",
    category: "设计与开发",
    year: 2026,
    status: "已公开",
    summary: "以 1917 年北京前门西草市为背景的服装主题网页叙事游戏，包含裁衣、试身和舞台演出。",
    links: [
      { label: "在线试玩", url: "https://beanza.github.io/yizhuang-game/" },
      { label: "源码", url: "https://github.com/Beanza/yizhuang-game" }
    ]
  },
  ...researchProjects,
  {
    title: "服装纸样异常定位与局部修复",
    category: "课程作业",
    year: 2026,
    status: "实验原型",
    summary: "把纸样轮廓和缝合边组织成图，设计局部异常的定位与保形修复任务。完成图网络环境与合成图样例验证，真实服装数据的结果仍待验证。"
  },
  ...(window.COURSEWORK || [])
];
