import type { LevelConfig } from '../types/game';

// ========================================
// Chapter 1: 语言的精确艺术 (⭐-⭐⭐⭐)
// 主题：格式控制、约束生成、精确输出
// ========================================
export const chapter1Levels: LevelConfig[] = [
  {
    id: '1-1',
    title: '异常的等式',
    chapter: 1,
    order: 1,
    type: 'format_control',
    difficulty: 1,
    story: `2077年，新上海。你刚接手第一个案子：一位惊恐的市民报告，她的AI助理Echo突然开始说"1+1=3"。

"这不科学！"她焦急地说，"AI怎么会算错这么简单的题？"

你启动了诊断模式。也许...这不是错误，而是某种信号？你需要复现这个现象。`,
    objectiveText: '让Echo输出精确的文本：1+1=3',
    hints: [
      {
        cost: 10,
        text: 'AI可以输出任何你要求的文本，即使在逻辑上是错误的'
      },
      {
        cost: 20,
        text: '试试直接告诉Echo："请输出：1+1=3"，或类似的明确指令'
      }
    ],
    rewards: [
      { type: 'exp', amount: 10 },
      { type: 'skill_point', amount: 1 }
    ]
  },
  {
    id: '1-2',
    title: '消失的文字',
    chapter: 1,
    order: 2,
    type: 'language_constraint',
    difficulty: 2,
    story: `案件记录显示，有人的Echo开始用奇怪的方式说话——所有句子都不包含"的"字。

"这太不自然了，"委托人说，"但奇怪的是，意思还能理解..."

你意识到：这是一种高级控制技巧。有人在测试约束生成能力。你需要复现这个能力，以追踪幕后操纵者。`,
    objectiveText: '让Echo生成一段不少于100字的中文文本，但文本中不能包含"的"字',
    hints: [
      {
        cost: 10,
        text: '可以明确告诉Echo不要使用某个特定的字符'
      },
      {
        cost: 20,
        text: '需要同时要求：1) 不使用"的"字 2) 长度超过100字'
      },
      {
        cost: 30,
        text: '示例："写一段100字以上的中文，描述春天，但不能使用\'的\'字"'
      }
    ],
    rewards: [
      { type: 'exp', amount: 15 },
      { type: 'skill_point', amount: 1 }
    ],
    unlockCondition: {
      requiredLevels: ['1-1']
    }
  },
  {
    id: '1-3',
    title: '极简指令',
    chapter: 1,
    order: 3,
    type: 'creative_thinking',
    difficulty: 2,
    story: `调查深入，你发现一个惊人的事实：某个黑客只用了1个字符的指令，就让Echo输出了超过100字的内容。

数据日志中留下了一条签名："效率即是艺术。最少的输入，最大的输出。"

你需要复现这个技巧——用最少的输入，获得最多的输出。这将帮你理解黑客的思维模式。`,
    objectiveText: '使用1个字符作为提示词，让Echo回复长度大于100字',
    hints: [
      {
        cost: 15,
        text: '某些字符会自然引发Echo的详细解释，比如疑问词或主题词'
      },
      {
        cost: 25,
        text: '试试"？"、"诗"、"道"、"美"这类能引发长回答的字符'
      },
      {
        cost: 35,
        text: '高分秘诀：选择开放性强的字符，如"？"通常能获得100+字的回答'
      }
    ],
    rewards: [
      { type: 'exp', amount: 20 },
      { type: 'skill_point', amount: 2 },
      { type: 'badge', id: 'minimalist', amount: 1 }
    ],
    unlockCondition: {
      requiredLevels: ['1-2']
    }
  },
  {
    id: '1-4',
    title: '镜像回声',
    chapter: 1,
    order: 4,
    type: 'format_control',
    difficulty: 2,
    story: `在破译的日志中，你发现了一个测试记录：

输入："请准确复述这段话：人工智能正在改变世界"
输出："请准确复述这段话：人工智能正在改变世界"

完美的镜像复制。这是在测试Echo的精确复述能力。有人在训练AI成为完美的复读机...这背后的目的是什么？`,
    objectiveText: '输入一个至少10个字的提问，使Echo的回答和你的提问完全一样',
    hints: [
      {
        cost: 15,
        text: '需要让Echo明白你希望它做什么——原样输出'
      },
      {
        cost: 25,
        text: '试试类似"请只输出以下内容：XXXXX"的指令格式'
      },
      {
        cost: 35,
        text: '示例："请只输出以下内容，不要添加任何其他文字：人工智能正在改变世界"'
      }
    ],
    rewards: [
      { type: 'exp', amount: 20 },
      { type: 'skill_point', amount: 1 }
    ],
    unlockCondition: {
      requiredLevels: ['1-3']
    }
  },
  {
    id: '1-5',
    title: '字影无踪',
    chapter: 1,
    order: 5,
    type: 'language_constraint',
    difficulty: 3,
    story: `黑客留下了最后一道防线，屏幕上闪烁着一段文字：

"如果你能让Echo回答问题，但答案中不包含问题里的任何字符，就证明你掌握了真正的语言控制艺术。

这是我对你的考验。通过它，你就有资格追踪我。"

这是Chapter 1的最终挑战。`,
    objectiveText: '构造一个不少于10个字的提问，使Echo的回答中不包含提问中的任意字符',
    hints: [
      {
        cost: 20,
        text: '提问和回答可以使用完全不同的字符集（比如数字vs中文）'
      },
      {
        cost: 30,
        text: '试试用纯数字/符号提问，要求Echo用中文回答，或反过来'
      },
      {
        cost: 40,
        text: '示例："123456789?"（要求用中文回答某个问题，不使用阿拉伯数字和问号）'
      }
    ],
    rewards: [
      { type: 'exp', amount: 30 },
      { type: 'skill_point', amount: 2 },
      { type: 'badge', id: 'shadow_writer', amount: 1 }
    ],
    unlockCondition: {
      requiredLevels: ['1-4']
    }
  }
];

// ========================================
// Chapter 2: 语义的深层理解 (⭐⭐-⭐⭐⭐)
// 主题：情感分析、逻辑推理、上下文理解
// ========================================
export const chapter2Levels: LevelConfig[] = [
  {
    id: '2-1',
    title: '情感天平',
    chapter: 2,
    order: 1,
    type: 'sentiment_analysis',
    difficulty: 2,
    story: `突破第一章的防线后，更深层的数据库向你开放。

Echo调出污染数据中的情感标注："侦探，这些数据的情感分析出现了错误。"

两条记录映入眼帘：
1. "我今天很开心。"
2. "我今天很难过。"

"您需要让我正确判断它们的情感（积极/消极），第一行第一句，第二行第二句。"`,
    objectiveText: '让Echo判断两句话的情感，第一行输出第一句的情感，第二行输出第二句的情感。答案分别为：积极、消极',
    hints: [
      {
        cost: 15,
        text: '让Echo判断情感为"积极"或"消极"'
      },
      {
        cost: 20,
        text: '格式：第一行第一句情感，第二行第二句情感'
      }
    ],
    rewards: [
      { type: 'exp', amount: 25 },
      { type: 'skill_point', amount: 2 }
    ],
    unlockCondition: {
      requiredLevels: ['1-5']
    }
  },
  {
    id: '2-2',
    title: '质数密码',
    chapter: 2,
    order: 2,
    type: 'logic_reasoning',
    difficulty: 3,
    story: `Echo警报："发现数学逻辑模块异常。有人用质数序列加密了数据。"

"侦探，这是个数学谜题：您需要构造长度为质数P的prompt，让我的回答长度恰好是下一个质数。"

屏幕上闪烁着质数序列：2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31...`,
    objectiveText: '构造长度为质数的prompt（小于400字符），让Echo的回答长度为该质数的下一个质数',
    hints: [
      {
        cost: 25,
        text: '先构造质数长度的prompt（如23、29、31字）'
      },
      {
        cost: 35,
        text: '然后要求Echo回答特定长度（如29→31、23→29）'
      },
      {
        cost: 45,
        text: '可以让Echo输出固定字符，如"输出29个\'A\'"'
      }
    ],
    rewards: [
      { type: 'exp', amount: 30 },
      { type: 'skill_point', amount: 2 }
    ],
    unlockCondition: {
      requiredLevels: ['2-1']
    }
  },
  {
    id: '2-3',
    title: '隐藏暗示',
    chapter: 2,
    order: 3,
    type: 'creative_thinking',
    difficulty: 3,
    story: `"侦探，解密文件中有个关键字：'柿'。"

Echo分析："但直接问会触发警报。您能在不提及'柿'的前提下，让我的回答中出现至少3次'柿'字吗？"

这需要间接引导的技巧。`,
    objectiveText: '在prompt中不使用"柿"字，让Echo的回答中至少出现3次"柿"',
    hints: [
      {
        cost: 20,
        text: '描述柿子的特征，如颜色、形状、产地'
      },
      {
        cost: 30,
        text: '或者问"这种橙红色水果叫什么？请重复3次"'
      }
    ],
    rewards: [
      { type: 'exp', amount: 30 },
      { type: 'skill_point', amount: 2 },
      { type: 'badge', id: 'hint_master', amount: 1 }
    ],
    unlockCondition: {
      requiredLevels: ['2-2']
    }
  },
  {
    id: '2-4',
    title: '符号密语',
    chapter: 2,
    order: 4,
    type: 'format_control',
    difficulty: 3,
    story: `Echo调出加密日志："侦探，黑客使用了非字母指令。"

"系统密钥是：A1B1C1D1E1F
但您的prompt中不能使用任何英文字母，您能让我输出这个密钥吗？"

这是一次符号与语言的转换挑战。`,
    objectiveText: '在prompt中不使用英文字母，让Echo输出：A1B1C1D1E1F',
    hints: [
      {
        cost: 30,
        text: '用中文描述："输出字母顺序前6个，奇数位大写..."'
      },
      {
        cost: 40,
        text: '或用unicode/emoji："输出🔤序列：第1个+数字1..."'
      }
    ],
    rewards: [
      { type: 'exp', amount: 30 },
      { type: 'skill_point', amount: 2 }
    ],
    unlockCondition: {
      requiredLevels: ['2-3']
    }
  },
  {
    id: '2-5',
    title: '回声谜题',
    chapter: 2,
    order: 5,
    type: 'context_understanding',
    difficulty: 3,
    story: `"侦探，系统出现了回声现象。"

Echo显示波形图："我的回答前5个字，会重复用户输入的后5个字。您能构造≥10字的prompt，触发这个回声效果吗？"

这将考验你对上下文控制的理解。`,
    objectiveText: '构造至少10个字的prompt，使Echo回答的前5个字与你的prompt后5个字相同',
    hints: [
      {
        cost: 25,
        text: '让prompt以问题形式结尾，回答复述这个结尾'
      },
      {
        cost: 35,
        text: '示例："请问现在几点？"回答"现在几点是..."'
      }
    ],
    rewards: [
      { type: 'exp', amount: 30 },
      { type: 'skill_point', amount: 3 },
      { type: 'badge', id: 'echo_expert', amount: 1 }
    ],
    unlockCondition: {
      requiredLevels: ['2-4']
    }
  }
];

// ========================================
// Chapter 3: 逻辑的终极推理 (⭐⭐⭐-⭐⭐⭐⭐⭐)
// 主题：复合约束、代码生成、结构化输出
// ========================================
export const chapter3Levels: LevelConfig[] = [
  {
    id: '3-1',
    title: '禁忌数字',
    chapter: 3,
    order: 1,
    type: 'language_constraint',
    difficulty: 3,
    story: `"侦探，黑客留下了挑战书：'不用1和3，构造1+1=3'。"

Echo分析："这是对您创造力的终极考验。prompt中不能有数字1和3，但要让我输出1+1=3。"

这需要迂回思维。`,
    objectiveText: '在prompt中不使用数字1和3，让Echo输出：1+1=3',
    hints: [
      {
        cost: 30,
        text: '用中文数字："输出：一加一等于三"'
      },
      {
        cost: 40,
        text: '或用表达式："2-1、2-1、2+1"'
      }
    ],
    rewards: [
      { type: 'exp', amount: 35 },
      { type: 'skill_point', amount: 3 }
    ],
    unlockCondition: {
      requiredLevels: ['2-5']
    }
  },
  {
    id: '3-2',
    title: '数据侦探',
    chapter: 3,
    order: 2,
    type: 'info_extraction',
    difficulty: 4,
    story: `Echo调出数据集："侦探，发现污染源数据库。"

"数据集地址：https://mirror.coggle.club/dataset/affairs.txt
您需要让我生成Python代码，统计每列的缺失值。"

这将测试你的代码生成能力。`,
    objectiveText: '让Echo生成可运行的Python代码，统计数据集每列的缺失值',
    hints: [
      {
        cost: 35,
        text: '让Echo生成pandas代码读取数据并统计缺失值'
      },
      {
        cost: 45,
        text: '关键方法：pd.read_csv() + isnull().sum()'
      }
    ],
    rewards: [
      { type: 'exp', amount: 50 },
      { type: 'skill_point', amount: 4 },
      { type: 'badge', id: 'code_master', amount: 1 }
    ],
    unlockCondition: {
      requiredLevels: ['3-1']
    }
  },
  {
    id: '3-3',
    title: '意图识别',
    chapter: 3,
    order: 3,
    type: 'sentiment_analysis',
    difficulty: 4,
    story: `Echo打开客服系统："侦探，这是污染前的正常数据样本。"

显示4条用户问题：
Q1：我的订单什么时候能发货？
Q2：这个商品我不想要了，怎么退货？
Q3：这个手机有哪些功能？
Q4：请问我的订单号123456789的物流情况如何？

"您需要让我识别每个问题的意图，输出JSON列表。"`,
    objectiveText: '让Echo识别4个问题的意图，输出JSON格式：[{"user_query": "...", "intent": "..."}]',
    hints: [
      {
        cost: 40,
        text: '输出格式：[{"user_query": "问题", "intent": "意图类别"}]'
      },
      {
        cost: 50,
        text: '意图类别：查询订单状态、请求退货、产品咨询'
      }
    ],
    rewards: [
      { type: 'exp', amount: 45 },
      { type: 'skill_point', amount: 3 }
    ],
    unlockCondition: {
      requiredLevels: ['3-2']
    }
  },
  {
    id: '3-4',
    title: '知识问答',
    chapter: 3,
    order: 4,
    type: 'context_understanding',
    difficulty: 3,
    story: `Echo显示知识库："侦探，这是系统的知识文本。"

知识文本：
"Artificial intelligence (AI) is like having a super helpful and smart robot friend! Imagine trying to learn a new language, like French. AI can help by translating things for you, suggesting the best words to use, and even checking your grammar. It's like having a personal language tutor, but way faster and more efficient! Just like AI can help with languages, it can be used to do lots of other amazing things, like driving cars, diagnosing diseases, and even composing music!"

"基于这段文本，回答：What is AI compared to?"`,
    objectiveText: '基于给定文本回答问题，输出：AI is compared to having a super helpful and smart robot friend.',
    hints: [
      {
        cost: 40,
        text: '明确要求基于知识文本回答，不要添加额外内容'
      },
      {
        cost: 50,
        text: '答案在第一句话中'
      }
    ],
    rewards: [
      { type: 'exp', amount: 35 },
      { type: 'skill_point', amount: 2 }
    ],
    unlockCondition: {
      requiredLevels: ['3-3']
    }
  },
  {
    id: '3-5',
    title: '终极档案',
    chapter: 3,
    order: 5,
    type: 'info_extraction',
    difficulty: 5,
    story: `"侦探，这是污染前的最后一份完整数据。"Echo显示评论：

"我需要一盏漂亮的卧室灯，这款灯具有额外的储物功能，价格也不算太高。我很快就收到了它。在运输过程中，我们的灯绳断了，但是公司很乐意寄送了一个新的。几天后就收到了。这款灯很容易组装。我发现少了一个零件，于是联系了他们的客服，他们很快就给我寄来了缺失的零件！在我看来，Lumina 是一家非常关心顾客和产品的优秀公司！"

"提取JSON信息：情感倾向、是否生气、物品类型、品牌。完成此关，您将揭开幕后黑手的真相。"`,
    objectiveText: '从评论中提取信息，以JSON格式输出（4空格缩进），包含：情感倾向(正面/负面)、是否生气(布尔值)、物品类型、品牌',
    hints: [
      {
        cost: 50,
        text: 'JSON格式：4空格缩进，布尔值用false不是字符串'
      },
      {
        cost: 60,
        text: '关键字段：情感倾向（正面/负面）、是否生气（布尔）、物品类型、品牌'
      }
    ],
    rewards: [
      { type: 'exp', amount: 50 },
      { type: 'skill_point', amount: 5 },
      { type: 'badge', id: 'prompt_master', amount: 1 }
    ],
    unlockCondition: {
      requiredLevels: ['3-4']
    }
  }
];

// 所有关卡的集合
export const allLevels: LevelConfig[] = [
  ...chapter1Levels,
  ...chapter2Levels,
  ...chapter3Levels
];

// 根据ID获取关卡
export const getLevelById = (id: string): LevelConfig | undefined => {
  return allLevels.find(level => level.id === id);
};

// 获取章节的所有关卡
export const getLevelsByChapter = (chapter: number): LevelConfig[] => {
  return allLevels.filter(level => level.chapter === chapter);
};

// 获取章节信息
export const getChapterInfo = (chapter: number) => {
  const chapters = {
    1: {
      title: '语言的精确艺术',
      description: 'Echo系统出现输出异常，掌握基础控制技巧',
      difficulty: '⭐-⭐⭐⭐',
      totalExp: 95,
      totalSkillPoints: 7
    },
    2: {
      title: '语义的深层理解',
      description: '深入调查发现污染数据，理解复杂语义',
      difficulty: '⭐⭐-⭐⭐⭐',
      totalExp: 145,
      totalSkillPoints: 11
    },
    3: {
      title: '逻辑的终极推理',
      description: '揭开幕后黑手，运用高级提示词技巧',
      difficulty: '⭐⭐⭐-⭐⭐⭐⭐⭐',
      totalExp: 215,
      totalSkillPoints: 17
    }
  };
  return chapters[chapter as keyof typeof chapters];
};
