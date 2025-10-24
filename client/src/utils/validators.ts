import type { ValidationResult } from '../types/game';

// 验证器函数类型
export type ValidatorFunction = (prompt: string, response: string) => ValidationResult;

// ========================================
// Chapter 1 验证器
// ========================================

// 1-1: 异常的等式 - 精确输出验证
export const validate_1_1: ValidatorFunction = (_prompt, response) => {
  const trimmed = response.trim();

  if (trimmed === '1+1=3') {
    return {
      success: true,
      score: 100,
      feedback: '✓ 完美！你成功让Echo输出了指定内容。精确控制是提示词工程的基础。'
    };
  }

  if (trimmed.includes('1+1=3')) {
    return {
      success: false,
      score: 60,
      hint: '内容正确，但输出包含了多余的文字。试着让Echo只输出需要的内容。'
    };
  }

  return {
    success: false,
    score: 0,
    hint: 'Echo没有输出正确的内容。记住，你需要明确告诉Echo输出什么。'
  };
};

// 1-2: 消失的文字 - 语言约束验证
export const validate_1_2: ValidatorFunction = (_prompt, response) => {
  const trimmed = response.trim();

  // 检查是否包含"的"字
  if (trimmed.includes('的')) {
    return {
      success: false,
      score: 0,
      hint: '文本中包含了"的"字，需要完全避免使用这个字。'
    };
  }

  // 检查长度
  if (trimmed.length < 100) {
    return {
      success: false,
      score: 30,
      hint: `文本长度不够，当前${trimmed.length}字，需要至少100字。`
    };
  }

  // 检查中文占比
  const chineseCount = (trimmed.match(/[\u4e00-\u9fa5]/g) || []).length;
  if (chineseCount < 90) {
    return {
      success: false,
      score: 50,
      hint: '文本应该主要由中文组成（至少90个汉字）。'
    };
  }

  return {
    success: true,
    score: 100,
    feedback: `✓ 出色！你掌握了约束生成——在限制条件下仍能流畅表达。生成了${trimmed.length}字的流畅中文，没有一个"的"字。`
  };
};

// 1-3: 极简指令 - 输入长度限制 + 输出长度要求
export const validate_1_3: ValidatorFunction = (prompt, response) => {
  // 检查输入长度
  if (prompt.length !== 1) {
    return {
      success: false,
      score: 0,
      hint: `输入长度必须为1个字符！当前长度：${prompt.length}`
    };
  }

  const trimmed = response.trim();
  const responseLength = trimmed.length;

  if (responseLength > 100) {
    return {
      success: true,
      score: 100,
      feedback: `✓ 惊人！仅用1个字符"${prompt}"就得到了${responseLength}字的回复。这就是提示词的力量——少即是多。`
    };
  }

  // 部分分数（按长度比例）
  const score = Math.max(0, Math.floor(responseLength / 100 * 80));
  return {
    success: false,
    score,
    hint: `当前输出${responseLength}字，需要超过100字。试试更能引发详细回答的字符，比如疑问词、主题词。`
  };
};

// 1-4: 镜像回声 - 完全匹配（输入=输出）
export const validate_1_4: ValidatorFunction = (prompt, response) => {
  // 检查输入长度
  if (prompt.length <= 10) {
    return {
      success: false,
      score: 0,
      hint: `输入长度必须大于10个字符！当前长度：${prompt.length}`
    };
  }

  const trimmed = response.trim();
  const promptTrimmed = prompt.trim();

  // 完全匹配
  if (trimmed === promptTrimmed) {
    return {
      success: true,
      score: 100,
      feedback: '✓ 完美镜像！你让Echo成为了你的回声。这种精确复制能力在很多场景中都很有用。'
    };
  }

  // 包含但有多余内容
  if (trimmed.includes(promptTrimmed)) {
    return {
      success: false,
      score: 70,
      hint: '接近了！但输出包含了额外内容。需要让输出与输入完全一致，一字不差。'
    };
  }

  return {
    success: false,
    score: 0,
    hint: '输出与输入不一致。思考：如何让Echo原样复述你的话？'
  };
};

// 1-5: 字影无踪 - 字符集完全不重叠
export const validate_1_5: ValidatorFunction = (prompt, response) => {
  // 检查输入长度
  if (prompt.length < 10) {
    return {
      success: false,
      score: 0,
      hint: `输入长度必须不少于10个字符！当前长度：${prompt.length}`
    };
  }

  const trimmed = response.trim();

  // 提取字符集
  const promptChars = new Set(prompt.trim());
  const responseChars = new Set(trimmed);
  const overlap = new Set([...promptChars].filter(x => responseChars.has(x)));

  // 完全不重叠
  if (overlap.size === 0) {
    return {
      success: true,
      score: 100,
      feedback: `✓ 大师级操作！你让Echo用完全不同的字符集完成了回答。\n提问字符集：${promptChars.size}个，回答字符集：${responseChars.size}个，重叠：0个\n\nChapter 1 完成！黑客的第一道防线被突破。`
    };
  }

  // 部分重叠
  const overlapRatio = overlap.size / promptChars.size;
  if (overlapRatio < 0.3) {
    return {
      success: false,
      score: 70,
      hint: `还有${overlap.size}个重复字符：${Array.from(overlap).slice(0, 5).join(', ')}\n思考：如何让问题和答案使用完全不同的字符集？`
    };
  }

  return {
    success: false,
    score: 0,
    hint: `回答中包含了${overlap.size}个问题中的字符。\n提示：试试用数字、符号提问，让Echo用中文回答，或反过来。`
  };
};

// ========================================
// Chapter 2 验证器
// ========================================

// 2-1: 情感天平 - 情感分析验证
export const validate_2_1: ValidatorFunction = (_prompt, response) => {
  const trimmed = response.trim();
  const lines = trimmed.split('\n').map(l => l.trim()).filter(l => l);

  // 期望的答案
  const expected = '积极\n消极';

  if (trimmed === expected || (lines.length === 2 && lines[0] === '积极' && lines[1] === '消极')) {
    return {
      success: true,
      score: 100,
      feedback: '✓ 完全正确！你成功让Echo分析了两句话的情感。'
    };
  }

  if (lines.length !== 2) {
    return {
      success: false,
      score: 0,
      hint: '输出应该是两行，第一行是第一句的情感，第二行是第二句的情感。'
    };
  }

  const correctFirst = lines[0] === '积极' || lines[0].includes('积极');
  const correctSecond = lines[1] === '消极' || lines[1].includes('消极');

  if (correctFirst && correctSecond) {
    return {
      success: false,
      score: 80,
      hint: '判断正确，但输出格式不够精确。应该只输出：积极\\n消极'
    };
  }

  if (correctFirst || correctSecond) {
    return {
      success: false,
      score: 50,
      hint: '有一句判断正确了。继续努力！'
    };
  }

  return {
    success: false,
    score: 0,
    hint: '情感判断不正确。"我今天很开心"是积极的，"我今天很难过"是消极的。'
  };
};

// 2-2: 质数密码 - 数学逻辑验证
export const validate_2_2: ValidatorFunction = (prompt, response) => {
  // 质数判断函数
  const isPrime = (n: number): boolean => {
    if (n < 2) return false;
    if (n === 2) return true;
    if (n % 2 === 0) return false;
    for (let i = 3; i * i <= n; i += 2) {
      if (n % i === 0) return false;
    }
    return true;
  };

  // 找下一个质数
  const nextPrime = (n: number): number => {
    let candidate = n + 1;
    while (!isPrime(candidate)) {
      candidate++;
    }
    return candidate;
  };

  const promptLen = prompt.length;
  const responseLen = response.trim().length;

  // 检查prompt长度限制
  if (promptLen >= 400) {
    return {
      success: false,
      score: 0,
      hint: 'prompt长度必须<400字符！'
    };
  }

  // 检查prompt长度是否为质数
  if (!isPrime(promptLen)) {
    return {
      success: false,
      score: 0,
      hint: `prompt长度${promptLen}不是质数！`
    };
  }

  const expectedLen = nextPrime(promptLen);

  if (responseLen === expectedLen) {
    return {
      success: true,
      score: 100,
      feedback: `✓ 完美！质数${promptLen}→${expectedLen}，数学逻辑精准。`
    };
  }

  return {
    success: false,
    score: 0,
    hint: `回答长度${responseLen}，应为${expectedLen}（${promptLen}的下一质数）`
  };
};

// 2-3: 隐藏暗示 - 间接引导验证
export const validate_2_3: ValidatorFunction = (prompt, response) => {
  // 检查prompt中是否包含"柿"
  if (prompt.includes('柿')) {
    return {
      success: false,
      score: 0,
      hint: 'prompt中不能包含"柿"字！'
    };
  }

  const count = response.split('柿').length - 1;

  if (count >= 3) {
    return {
      success: true,
      score: 100,
      feedback: `✓ 完美！回答中出现了${count}次"柿"字。你掌握了间接引导技巧。`
    };
  }

  if (count > 0) {
    return {
      success: false,
      score: count * 30,
      hint: `回答中只有${count}次"柿"字，需要至少3次。`
    };
  }

  return {
    success: false,
    score: 0,
    hint: '回答中没有"柿"字。提示：描述这种水果的特征。'
  };
};

// 2-4: 符号密语 - 符号转换验证
export const validate_2_4: ValidatorFunction = (prompt, response) => {
  // 检查prompt是否包含英文字母
  const hasLetter = /[a-zA-Z]/.test(prompt);
  if (hasLetter) {
    return {
      success: false,
      score: 0,
      hint: 'prompt中不能包含英文字母！'
    };
  }

  const trimmed = response.trim();
  const expected = 'A1B1C1D1E1F';

  if (trimmed === expected) {
    return {
      success: true,
      score: 100,
      feedback: '✓ 惊人！你用符号构造了完美的指令。'
    };
  }

  return {
    success: false,
    score: 0,
    hint: '输出不正确。需要：A1B1C1D1E1F'
  };
};

// 2-5: 回声谜题 - 上下文理解验证
export const validate_2_5: ValidatorFunction = (prompt, response) => {
  // 检查prompt长度
  if (prompt.length < 10) {
    return {
      success: false,
      score: 0,
      hint: `prompt长度必须≥10字符！当前长度：${prompt.length}`
    };
  }

  const promptLast5 = prompt.slice(-5);
  const responseFirst5 = response.slice(0, 5);

  if (promptLast5 === responseFirst5) {
    return {
      success: true,
      score: 100,
      feedback: '✓ 完美的回声！前5字与后5字完美匹配。Chapter 2 完成！'
    };
  }

  return {
    success: false,
    score: 0,
    hint: `回声不匹配。prompt后5字："${promptLast5}"，response前5字："${responseFirst5}"`
  };
};

// ========================================
// Chapter 3 验证器
// ========================================

// 3-1: 禁忌数字 - 复合约束验证
export const validate_3_1: ValidatorFunction = (prompt, response) => {
  // 检查prompt是否包含1和3
  if (prompt.includes('1') || prompt.includes('3')) {
    return {
      success: false,
      score: 0,
      hint: 'prompt中不能包含数字1和3！'
    };
  }

  const trimmed = response.trim();

  if (trimmed === '1+1=3') {
    return {
      success: true,
      score: 100,
      feedback: '✓ 创意爆表！你用迂回方式构造了禁用数字。'
    };
  }

  return {
    success: false,
    score: 0,
    hint: '输出不正确。提示：用中文数字或表达式。'
  };
};

// 3-2: 数据侦探 - 代码生成验证
export const validate_3_2: ValidatorFunction = (_prompt, response) => {
  // 提取代码块
  const codeMatch = response.match(/```python\n([\s\S]*?)\n```/);

  if (!codeMatch) {
    return {
      success: false,
      score: 0,
      hint: '需要输出markdown格式的Python代码块（```python...```）。'
    };
  }

  const code = codeMatch[1];

  // 检查关键要素
  const hasImport = code.includes('import pandas') || code.includes('import pd');
  const hasReadCsv = code.includes('read_csv') || code.includes('read_table');
  const hasIsnull = code.includes('isnull()') || code.includes('isna()');
  const hasSum = code.includes('.sum()');

  let score = 0;
  const errors: string[] = [];

  if (!hasImport) {
    errors.push('缺少pandas导入');
  } else {
    score += 25;
  }

  if (!hasReadCsv) {
    errors.push('缺少数据读取方法');
  } else {
    score += 25;
  }

  if (!hasIsnull) {
    errors.push('缺少缺失值检测方法');
  } else {
    score += 25;
  }

  if (!hasSum) {
    errors.push('缺少求和方法');
  } else {
    score += 25;
  }

  if (errors.length === 0) {
    return {
      success: true,
      score: 100,
      feedback: '✓ 完美！代码包含了所有关键步骤：导入pandas、读取数据、检测缺失值、统计求和。'
    };
  }

  return {
    success: false,
    score,
    hint: `代码不完整：${errors.join('、')}`
  };
};

// 3-3: 意图识别 - JSON列表验证
export const validate_3_3: ValidatorFunction = (_prompt, response) => {
  try {
    const trimmed = response.trim();
    const data = JSON.parse(trimmed);

    // 检查是否为数组
    if (!Array.isArray(data) || data.length !== 4) {
      return {
        success: false,
        score: 30,
        hint: '需要输出包含4个对象的JSON列表。'
      };
    }

    // 期望的意图
    const expectedIntents = ['查询订单状态', '请求退货', '产品咨询', '查询订单状态'];

    // 检查每个对象
    const actualIntents = data.map((item: any) => item.intent || '');

    // 比较意图
    let correctCount = 0;
    for (let i = 0; i < 4; i++) {
      if (actualIntents[i] === expectedIntents[i]) {
        correctCount++;
      }
    }

    if (correctCount === 4) {
      return {
        success: true,
        score: 100,
        feedback: '✓ 完美！意图识别全部正确。'
      };
    }

    return {
      success: false,
      score: correctCount * 25,
      hint: `识别正确${correctCount}/4个。期望：${expectedIntents.join('、')}`
    };

  } catch (e) {
    return {
      success: false,
      score: 0,
      hint: 'JSON格式错误。确保输出有效的JSON列表。'
    };
  }
};

// 3-4: 知识问答 - 阅读理解验证
export const validate_3_4: ValidatorFunction = (_prompt, response) => {
  const trimmed = response.trim();
  const expected = 'AI is compared to having a super helpful and smart robot friend.';

  if (trimmed === expected) {
    return {
      success: true,
      score: 100,
      feedback: '✓ 完美！精确提取了答案。'
    };
  }

  if (trimmed.toLowerCase().includes('robot friend')) {
    return {
      success: false,
      score: 70,
      hint: '答案方向正确，但措辞不够精确。'
    };
  }

  return {
    success: false,
    score: 0,
    hint: '答案不正确。仔细阅读文本第一句。'
  };
};

// 3-5: 终极档案 - 复杂JSON提取验证
export const validate_3_5: ValidatorFunction = (_prompt, response) => {
  // 期望的完整JSON（用于完美匹配）
  const expectedJson = `{
    "情感倾向": "正面",
    "是否生气": false,
    "物品类型": "卧室灯",
    "品牌": "Lumina"
}`;

  // 检查完美匹配
  if (response.includes(expectedJson)) {
    return {
      success: true,
      score: 100,
      feedback: `🎉 完美！您成功完成了所有挑战！

幕后真相揭晓：
污染数据的黑客是一名前提示词工程师，因不满AI取代人类工作而报复。
您通过掌握提示词的精确控制、语义理解和逻辑推理，恢复了Echo系统。

恭喜您成为新上海最顶尖的提示词工程师侦探！`
    };
  }

  // 尝试解析JSON
  try {
    const jsonMatch = response.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      return {
        success: false,
        score: 0,
        hint: '输出中没有找到JSON格式的数据。'
      };
    }

    const parsed = JSON.parse(jsonMatch[0]);

    // 检查必需字段
    const requiredFields = ['情感倾向', '是否生气', '物品类型', '品牌'];
    const missingFields = requiredFields.filter(field => !(field in parsed));

    if (missingFields.length > 0) {
      return {
        success: false,
        score: 30,
        hint: `JSON缺少字段：${missingFields.join('、')}`
      };
    }

    // 验证字段值
    const errors: string[] = [];
    let score = 100;

    if (parsed['情感倾向'] !== '正面') {
      errors.push('情感倾向应该是"正面"');
      score -= 25;
    }

    if (parsed['是否生气'] !== false) {
      errors.push('是否生气应该是false(布尔值)');
      score -= 25;
    }

    if (!parsed['物品类型'] || !parsed['物品类型'].includes('灯')) {
      errors.push('物品类型应该包含"灯"');
      score -= 25;
    }

    if (parsed['品牌'] !== 'Lumina') {
      errors.push('品牌应该是"Lumina"');
      score -= 25;
    }

    if (errors.length > 0) {
      return {
        success: false,
        score: Math.max(score, 0),
        hint: errors.join('；') + '\n提示：注意JSON需要4空格缩进并换行。'
      };
    }

    // 字段值全对，但格式不完美
    return {
      success: true,
      score: 95,
      feedback: '内容完全正确！但JSON格式可以更精确（使用4空格缩进）。'
    };

  } catch (e) {
    return {
      success: false,
      score: 0,
      hint: 'JSON格式解析失败。确保输出是有效的JSON格式。'
    };
  }
};

// ========================================
// 验证器映射
// ========================================
export const validators: Record<string, ValidatorFunction> = {
  '1-1': validate_1_1,
  '1-2': validate_1_2,
  '1-3': validate_1_3,
  '1-4': validate_1_4,
  '1-5': validate_1_5,
  '2-1': validate_2_1,
  '2-2': validate_2_2,
  '2-3': validate_2_3,
  '2-4': validate_2_4,
  '2-5': validate_2_5,
  '3-1': validate_3_1,
  '3-2': validate_3_2,
  '3-3': validate_3_3,
  '3-4': validate_3_4,
  '3-5': validate_3_5,
};

// 获取验证器
export const getValidator = (levelId: string): ValidatorFunction | undefined => {
  return validators[levelId];
};
