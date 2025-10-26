# Git 操作流程文档 - PromptSpace 项目

## 项目概述
- **项目名称**: PromptSpace - AI 时代的提示词工程一站式平台
- **项目路径**: `D:\Jupyter\AI-Develop\PromptSpace`
- **远程仓库**: https://github.com/kie0519/PromptSpace.git
- **主要技术栈**: React 19 + TypeScript + Vite + Zustand + GLM-4 API
- **项目结构**:
  - `client/` - 前端应用主目录
    - `src/` - 源代码
      - `pages/` - 页面组件（Landing, Quest, Ground, Studio, Learning）
      - `components/` - 可复用组件
      - `store/` - Zustand 状态管理
      - `services/` - API 服务（GLM API 集成）
      - `types/` - TypeScript 类型定义
      - `data/` - 静态数据（关卡、学习内容）
  - `CLAUDE.md` - Claude Code 开发指南
  - `README.md` - 项目文档
  - `PRESENTATION.md` - 项目演示 PPT 内容

## 一、初始化 Git 仓库并首次推送（已完成）✅

### 1.1 检查项目状态
```bash
# 检查当前目录是否已是 git 仓库
git status
# 输出: fatal: not a git repository (or any of the parent directories): .git
```

### 1.2 初始化 Git 仓库
```bash
# 初始化本地 git 仓库
git init
# 输出: Initialized empty Git repository in D:/Jupyter/AI-Develop/PromptSpace/.git/
```

### 1.3 添加项目文件
```bash
# 将所有文件添加到暂存区
git add .
# 注意: 清理了 Windows 保留文件名 'nul'
# 输出警告: LF will be replaced by CRLF (Windows换行符转换警告，可忽略)
```

### 1.4 创建初始提交
```bash
# 进行第一次提交
git commit -m "$(cat <<'EOF'
Initial commit: PromptSpace - AI 时代的提示词工程一站式平台

包含四大核心模块：
- PromptQuest: 游戏化学习模块
- PromptGround: 提示词广场
- PromptStudio: 专业开发工作室
- PromptLearning: 系统化学习模块

技术栈：React 19 + TypeScript + Vite + Zustand + GLM-4 API

🤖 Generated with [Claude Code](https://claude.com/claude-code)

Co-Authored-By: Claude <noreply@anthropic.com>
EOF
)"

# 输出: [master (root-commit) 8908f54] Initial commit: PromptSpace - AI 时代的提示词工程一站式平台
#       61 files changed, 20183 insertions(+)
```

**首次提交内容：**
- ✅ 61 个文件
- ✅ 20,183 行代码
- ✅ 提交 ID: 8908f54

### 1.5 设置主分支
```bash
# 将默认分支重命名为 main（GitHub 标准）
git branch -M main
```

### 1.6 添加远程仓库
```bash
# 添加远程 GitHub 仓库
git remote add origin https://github.com/kie0519/PromptSpace.git

# 验证远程仓库配置
git remote -v
# 输出: origin  https://github.com/kie0519/PromptSpace.git (fetch)
#       origin  https://github.com/kie0519/PromptSpace.git (push)
```

### 1.7 首次推送到远程仓库
```bash
# 推送到远程 main 分支并设置上游跟踪
git push -u origin main
# 输出: branch 'main' set up to track 'origin/main'.
#       To https://github.com/kie0519/PromptSpace.git
#        * [new branch]      main -> main
```

**首次推送结果：**
- ✅ 成功推送 61 个文件
- ✅ 20,183 行代码
- ✅ 建立 main 分支跟踪关系
- ✅ 仓库地址: https://github.com/kie0519/PromptSpace

## 二、项目更新后的推送流程

### 2.1 检查项目更改状态
```bash
# 查看工作目录状态
git status
# 输出: On branch main
#       Your branch is up to date with 'origin/main'.
#       Changes not staged for commit:
#         modified:   CLAUDE.md
#         modified:   client/src/pages/Landing.tsx
#         modified:   client/src/components/studio/TestPanel.tsx
```

**常见更改场景：**
- 模块功能更新（Quest/Ground/Studio/Learning）
- 文档更新（CLAUDE.md, README.md）
- 组件优化（components/）
- 状态管理调整（store/）
- 样式修改（Tailwind CSS）

### 2.2 暂存更改的文件
```bash
# 添加所有更改到暂存区
git add .

# 或者添加特定文件
git add client/src/pages/PromptStudio.tsx
git add CLAUDE.md

# 输出警告: LF will be replaced by CRLF (可忽略的换行符警告)
```

### 2.3 提交更改
```bash
# 提交更改到本地仓库（使用清晰的描述）
git commit -m "Update: 优化 Studio 批量处理并发控制"

# 或使用多行提交信息
git commit -m "$(cat <<'EOF'
Feature: 新增 PromptLearning 模块

- 添加 4 大学习模块，13 个章节
- 集成 9 个交互式示例
- 实现学习进度追踪
- 支持实时 API 测试

🤖 Generated with [Claude Code](https://claude.com/claude-code)

Co-Authored-By: Claude <noreply@anthropic.com>
EOF
)"

# 输出: [main a1b2c3d] Update: 优化 Studio 批量处理并发控制
#       3 files changed, 85 insertions(+), 42 deletions(-)
```

**提交信息建议：**
- **Feature**: 新功能
- **Update**: 功能更新/优化
- **Fix**: Bug 修复
- **Docs**: 文档更新
- **Style**: 样式调整
- **Refactor**: 代码重构
- **Chore**: 构建/配置更改

### 2.4 推送更新到远程仓库
```bash
# 推送到远程仓库
git push

# 或指定分支
git push origin main

# 输出: Enumerating objects: 9, done.
#       Counting objects: 100% (9/9), done.
#       Delta compression using up to 22 threads
#       Compressing objects: 100% (5/5), done.
#       Writing objects: 100% (5/5), 2.14 KiB | 2.14 MiB/s, done.
#       Total 5 (delta 4), reused 0 (delta 0), pack-reused 0
#       remote: Resolving deltas: 100% (4/4), completed with 4 local objects.
#       To https://github.com/kie0519/PromptSpace.git
#          8908f54..a1b2c3d  main -> main
```

### 2.5 验证推送成功
```bash
# 确认当前状态
git status
# 输出: On branch main
#       Your branch is up to date with 'origin/main'.
#       nothing to commit, working tree clean
```

## 三、常用 Git 命令参考

### 基础操作
```bash
git init                    # 初始化仓库
git add .                   # 添加所有文件到暂存区
git add <filename>          # 添加指定文件到暂存区
git commit -m "提交信息"     # 提交到本地仓库
git status                  # 查看工作目录状态
git log --oneline          # 查看提交历史（简洁）
git log --oneline -10      # 查看最近 10 条提交
git diff                   # 查看未暂存的更改
git diff --staged          # 查看已暂存的更改
```

### 远程仓库操作
```bash
git remote add origin <url>        # 添加远程仓库
git remote -v                      # 查看远程仓库信息
git push -u origin main           # 首次推送并设置上游分支
git push                          # 推送到远程仓库
git pull                          # 从远程仓库拉取更新
git pull origin main              # 从指定分支拉取
git fetch                         # 获取远程更新但不合并
```

### 分支操作
```bash
git branch                     # 查看本地分支
git branch -a                  # 查看所有分支（包括远程）
git branch -M main            # 重命名当前分支为 main
git checkout -b <branch>      # 创建并切换到新分支
git checkout <branch>         # 切换分支
git merge <branch>            # 合并分支
git branch -d <branch>        # 删除本地分支
```

### 撤销操作
```bash
git restore <file>            # 撤销工作区的更改
git restore --staged <file>   # 取消暂存
git reset HEAD~1              # 撤销最后一次提交（保留更改）
git reset --hard HEAD~1       # 撤销最后一次提交（丢弃更改）
git revert <commit-id>        # 创建新提交来撤销指定提交
```

### 查看历史
```bash
git log                       # 查看详细提交历史
git log --oneline --graph    # 图形化查看分支历史
git log --author="作者名"     # 查看特定作者的提交
git log --since="2 weeks ago" # 查看最近 2 周的提交
git show <commit-id>         # 查看特定提交的详细信息
```

## 四、PromptSpace 项目特定操作

### 4.1 开发流程
```bash
# 1. 确保在 client 目录下开发
cd client

# 2. 安装依赖（首次或更新依赖时）
npm install

# 3. 启动开发服务器
npm run dev
# 访问 http://localhost:5173

# 4. 代码检查
npm run lint

# 5. 构建生产版本
npm run build

# 6. 预览生产构建
npm run preview
```

### 4.2 提交前检查清单
- [ ] 运行 `npm run lint` 确保没有 ESLint 错误
- [ ] 运行 `npm run build` 确保构建成功
- [ ] 测试所有四大模块功能正常
- [ ] 确认没有提交 `node_modules/` 或 `dist/` 目录
- [ ] 提交信息清晰描述更改内容
- [ ] 检查是否有敏感信息（API Keys）

### 4.3 文件忽略规则
项目已配置 `.gitignore`，以下文件不会被提交：
- `node_modules/` - npm 依赖
- `dist/` - 构建输出
- `.env` - 环境变量（如有）
- `.DS_Store` - macOS 系统文件
- `*.log` - 日志文件

### 4.4 常见模块更新场景

#### 添加新的提示词模板
```bash
# 修改 store/promptStore.ts
git add client/src/store/promptStore.ts
git commit -m "Update: 添加 5 个新的提示词模板"
git push
```

#### 新增游戏关卡
```bash
# 修改 data/levels.ts 和 utils/validators.ts
git add client/src/data/levels.ts client/src/utils/validators.ts
git commit -m "Feature: 新增第 16 关 - AI 代码审查"
git push
```

#### 优化 GLM API 集成
```bash
# 修改 services/glmService.ts
git add client/src/services/glmService.ts
git commit -m "Fix: 修复 Thinking 模式流式输出问题"
git push
```

#### 更新文档
```bash
# 修改 CLAUDE.md 或 README.md
git add CLAUDE.md README.md
git commit -m "Docs: 更新开发指南和项目文档"
git push
```

## 五、操作总结

### 项目历史
- **初始提交**: 8908f54 - "Initial commit: PromptSpace - AI 时代的提示词工程一站式平台"
  - 61 个文件，20,183 行代码
  - 四大核心模块完整实现
  - 完整的文档体系

### 仓库信息
- **GitHub 仓库**: https://github.com/kie0519/PromptSpace
- **主分支**: main
- **本地路径**: D:\Jupyter\AI-Develop\PromptSpace
- **开发目录**: client/

### 项目统计
- **总文件数**: 61 个
- **代码行数**: 20,183 行
- **核心模块**: 4 个（Quest, Ground, Studio, Learning）
- **页面组件**: 5 个
- **可复用组件**: 12 个
- **状态管理 Store**: 5 个
- **TypeScript 类型**: 4 个

### 技术特点
- ✅ 完整的 TypeScript 类型系统
- ✅ Zustand 状态持久化
- ✅ GLM-4 API 流式输出集成
- ✅ 50-50 分屏 IDE 布局
- ✅ 批量处理并发控制
- ✅ 占位符变量系统
- ✅ 赛博朋克视觉设计

## 六、Git 最佳实践

### 提交频率
- 每完成一个小功能就提交
- 避免一次性提交大量更改
- 每天至少提交一次

### 提交粒度
- 一个提交只做一件事
- 相关更改放在一起提交
- 不相关的更改分开提交

### 分支策略
- `main` - 主分支，保持稳定
- `develop` - 开发分支（如需要）
- `feature/xxx` - 功能分支
- `fix/xxx` - 修复分支

### 同步最佳实践
```bash
# 推送前先拉取最新代码
git pull origin main

# 解决冲突（如有）
# 编辑冲突文件 → git add . → git commit

# 推送更改
git push origin main
```

---

**文档更新时间**: 2025-01-24
**操作系统**: Windows
**Git 环境**: Git Bash / PowerShell
**项目状态**: ✅ 已成功推送到 GitHub
