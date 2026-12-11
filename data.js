// 首页由真实资料（real）和虚构交互样例（demo）两套数据组成。
window.ACADEMIC_DATA = {
  real: {
    // 个人资料：姓名、机构、简介、研究兴趣与公开链接。
    "profile": {
      "name": "JanKioDou",
      "chineseName": "窦建秋",
      "affiliation": "北京服装学院",
      "affiliationUrl": "https://www.bift.edu.cn/xxgk/xyjj/",
      "interests": [
        "服装版型生成",
        "计算机视觉",
        "服装仿真"
      ],
      "role": "机械工程硕士在读",
      "avatar": "https://avatars.githubusercontent.com/u/53388018?v=4&s=440",
      "bio": [
        "我的研究兴趣是服装版型生成与计算机视觉。我关注如何从服装图像和设计图中推断二维裁片与缝合关系，以及怎样利用三维服装仿真检验生成的纸样。",
        "近期实践包括纸样表示分析、生成方法复现和局部修版。"
      ],
      "links": [
        {
          "label": "GitHub",
          "url": "https://github.com/Beanza"
        }
      ]
    },
    // 动态：建议使用 YYYY-MM 日期，链接可省略。
    "news": [
      {
        "date": "2026-12",
        "content": "《衣庄：西草市》开放网页版试玩。",
        "url": "https://beanza.github.io/yizhuang-game/"
      }
    ],
    // 成果条目：type 为 project 时展示项目，authors 中 self 标记本人。
    "publications": [
      {
        "id": "yizhuang",
        "title": "《衣庄：西草市》",
        "type": "project",
        "authors": [],
        "venue": "互动叙事网页项目",
        "year": 2026,
        "selected": true,
        "tags": [
          "Project",
          "网页交互",
          "服装文化"
        ],
        "teaser": "https://beanza.github.io/yizhuang.webp",
        "teaserAlt": "《衣庄：西草市》游戏开场画面",
        "links": {
          "project": "https://beanza.github.io/yizhuang-game/",
          "code": "https://github.com/Beanza/yizhuang-game"
        },
        "summary": "以 1917 年冬的北京前门西草市为背景的互动叙事游戏，包含裁衣、试身与舞台演出。"
      }
    ],
    // 经历：kind 对应教育经历、科研实践等类型。
    "experience": [
      {
        "period": "2026.09 – 至今",
        "organization": "北京服装学院",
        "role": "机械工程硕士在读",
        "kind": "教育经历"
      },
      {
        "period": "2026.07 起",
        "organization": "智能虚拟试衣镜项目",
        "role": "服装版型模块",
        "description": "负责服装版型模块的算法设计、模型微调与测试，并参与系统联调。",
        "kind": "科研实践"
      },
      {
        "period": "2018.09 – 2022.06",
        "organization": "邯郸学院",
        "role": "计算机科学与技术本科",
        "kind": "教育经历"
      }
    ],
    // 荣誉：年份、称号与可选颁发机构。
    "honors": [
      {
        "year": 2026,
        "title": "“华为杯”第二十三届中国研究生数学建模竞赛全国二等奖",
        "issuer": "中国研究生数学建模竞赛组委会"
      }
    ],
    // 资料更新日期。
    "updated": "2026-12-11",
    // 完整项目档案地址，离线预览时也可跳转。
    "archiveUrl": "https://beanza.github.io/projects.html"
  },
  demo: {
    // 个人资料：姓名、机构、简介、研究兴趣与公开链接。
    "profile": {
      "name": "Lin Sample",
      "chineseName": "林示例",
      "affiliation": "Example University",
      "lab": "Visual Systems Laboratory",
      "location": "Example City",
      "email": "lin.sample@example.org",
      "interests": [
        "Computer Vision",
        "Machine Learning",
        "Computer Graphics"
      ],
      "statusBanner": "Fictional development data for testing the academic interface.",
      "role": "计算机科学研究生（虚构样例）",
      "bio": [
        "I study how visual models recover structure from observations and use it to support editing.",
        "My current work focuses on sparse representations, efficient rendering, and accessible visual interfaces."
      ],
      "links": [
        {
          "label": "GitHub",
          "url": "https://example.org/code"
        },
        {
          "label": "Google Scholar",
          "url": "https://example.org/scholar"
        },
        {
          "label": "ORCID",
          "url": "https://example.org/orcid"
        },
        {
          "label": "CV",
          "url": "https://example.org/sample-cv.pdf"
        }
      ]
    },
    // 动态：建议使用 YYYY-MM 日期，链接可省略。
    "news": [
      {
        "date": "2026-12",
        "content": "Illustrative preprint added to the sample publication list."
      },
      {
        "date": "2026-09",
        "content": "Sample project viewer is available.",
        "url": "https://example.org/viewer"
      },
      {
        "date": "2026-06",
        "content": "Shared a fictional poster at the Example Research Showcase."
      },
      {
        "date": "2026-02",
        "content": "Added a visual explanation of cross-view curves."
      },
      {
        "date": "2025-11",
        "content": "Prepared an example project archive for interface testing."
      },
      {
        "date": "2025-09",
        "content": "Began the sample graduate program."
      }
    ],
    // 成果条目：type 为 project 时展示项目，authors 中 self 标记本人。
    "publications": [
      {
        "id": "demo-pub-atlas",
        "title": "Sparse Surface Atlases from a Single View",
        "authors": [
          {
            "name": "Lin Sample",
            "self": true
          },
          {
            "name": "Avery Example"
          },
          {
            "name": "Casey Example"
          }
        ],
        "venue": "Example Workshop on Visual Computing",
        "year": 2026,
        "selected": true,
        "tags": [
          "CV",
          "Graphics"
        ],
        "teaser": "data:image/png;base64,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",
        "teaserAlt": "两条示意曲线，使用虚构数据",
        "links": {
          "paper": "https://example.org/papers/sparse-atlases",
          "project": "https://example.org/projects/sparse-atlases",
          "code": "https://example.org/code/sparse-atlases"
        },
        "bibtex": "@inproceedings{sample2026atlas,\n  title={Sparse Surface Atlases from a Single View},\n  author={Sample, Lin and Example, Avery and Example, Casey},\n  booktitle={Example Workshop on Visual Computing},\n  year={2026}\n}"
      },
      {
        "id": "demo-pub-curves",
        "title": "Cross-View Curve Matching with Structured Tokens",
        "authors": [
          {
            "name": "Avery Example"
          },
          {
            "name": "Lin Sample",
            "self": true
          },
          {
            "name": "River Example"
          },
          {
            "name": "Jordan Example"
          },
          {
            "name": "Morgan Example"
          },
          {
            "name": "Ellis Example"
          }
        ],
        "venue": "Example Symposium on Structured Learning",
        "year": 2026,
        "selected": false,
        "tags": [
          "CV",
          "ML"
        ],
        "links": {
          "paper": "https://example.org/papers/cross-view-curves"
        },
        "bibtex": "@inproceedings{example2026curves,\n  title={Cross-View Curve Matching with Structured Tokens},\n  author={Example, Avery and Sample, Lin and Example, River and Example, Jordan and Example, Morgan and Example, Ellis},\n  booktitle={Example Symposium on Structured Learning},\n  year={2026}\n}"
      },
      {
        "id": "demo-pub-editing",
        "title": "Editing Local Geometry with Text Constraints",
        "authors": [
          {
            "name": "Lin Sample",
            "self": true
          },
          {
            "name": "Casey Example"
          }
        ],
        "venue": "Example Forum on Language and Geometry",
        "year": 2025,
        "selected": true,
        "tags": [
          "LLM",
          "Graphics"
        ],
        "links": {
          "code": "https://example.org/code/text-constraints"
        },
        "bibtex": "@inproceedings{sample2025editing,\n  title={Editing Local Geometry with Text Constraints},\n  author={Sample, Lin and Example, Casey},\n  booktitle={Example Forum on Language and Geometry},\n  year={2025}\n}"
      }
    ],
    // 经历：kind 对应教育经历、科研实践等类型。
    "experience": [
      {
        "period": "2025 – Present",
        "organization": "Example University",
        "role": "M.S. in Computer Science",
        "kind": "教育经历",
        "description": "导师 Avery Example · Fictional program for demonstrating the education timeline."
      },
      {
        "period": "2021 – 2025",
        "organization": "Sample Institute of Technology",
        "role": "B.S. in Computing",
        "kind": "教育经历"
      }
    ],
    // 荣誉：年份、称号与可选颁发机构。
    "honors": [
      {
        "year": 2026,
        "title": "Sample Graduate Research Award",
        "issuer": "Example University"
      },
      {
        "year": 2025,
        "title": "Sample Undergraduate Project Prize"
      }
    ],
    // 资料更新日期。
    "updated": "2026-12-11"
  },
};
