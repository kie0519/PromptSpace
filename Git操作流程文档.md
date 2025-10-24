# Git操作流程文档

## 项目概述
- **项目名称**: Person Index Web Application
- **项目路径**: `D:\Jupyter\AI-Develop\11-app\web-app\html-python\Person_Index`
- **远程仓库**: https://github.com/kie0519/index.git
- **项目文件**: 
  - `index.html` - 主页面文件
  - `styles.css` - 样式文件
  - `script.js` - JavaScript文件
  - `avatar.jpg` - 头像图片
  - `icon.jpg` - 图标文件

## 一、初始化Git仓库并首次推送

### 1.1 检查项目状态
```bash
# 检查当前目录是否已是git仓库
git status
# 输出: fatal: not a git repository (or any of the parent directories): .git
```

### 1.2 初始化Git仓库
```bash
# 初始化本地git仓库
git init
# 输出: Initialized empty Git repository in D:/Jupyter/AI-Develop/11-app/web-app/html-python/Person_Index/.git/
```

### 1.3 添加项目文件
```bash
# 将所有文件添加到暂存区
git add .
# 输出警告: LF will be replaced by CRLF (Windows换行符转换警告，可忽略)
```

### 1.4 创建初始提交
```bash
# 进行第一次提交
git commit -m "Initial commit: Person Index web application"
# 输出: [master (root-commit) f6fc1e6] Initial commit: Person Index web application
#       5 files changed, 2307 insertions(+)
#       create mode 100644 avatar.jpg
#       create mode 100644 icon.jpg
#       create mode 100644 index.html
#       create mode 100644 script.js
#       create mode 100644 styles.css
```

### 1.5 设置主分支
```bash
# 将默认分支重命名为main（GitHub标准）
git branch -M main
```

### 1.6 添加远程仓库
```bash
# 添加远程GitHub仓库
git remote add origin https://github.com/kie0519/index.git

# 验证远程仓库配置
git remote -v
# 输出: origin  https://github.com/kie0519/index.git (fetch)
#       origin  https://github.com/kie0519/index.git (push)
```

### 1.7 首次推送到远程仓库
```bash
# 推送到远程main分支并设置上游跟踪
git push -u origin main
# 输出: Enumerating objects: 7, done.
#       Counting objects: 100% (7/7), done.
#       Delta compression using up to 22 threads
#       Compressing objects: 100% (7/7), done.
#       Writing objects: 100% (7/7), 43.87 KiB | 8.77 MiB/s, done.
#       Total 7 (delta 0), reused 0 (delta 0), pack-reused 0
#       To https://github.com/kie0519/index.git
#        * [new branch]      main -> main
#       branch 'main' set up to track 'origin/main'.
```

**首次推送结果：**
- ✅ 成功推送5个文件
- ✅ 推送数据量：43.87 KiB
- ✅ 建立main分支跟踪关系

## 二、项目更新后的推送流程

### 2.1 检查项目更改状态
```bash
# 查看工作目录状态
git status
# 输出: On branch main
#       Your branch is up to date with 'origin/main'.
#       Changes not staged for commit:
#         modified:   index.html
#         modified:   styles.css
```

**发现的更改：**
- `index.html` 已修改
- `styles.css` 已修改

### 2.2 暂存更改的文件
```bash
# 添加所有更改到暂存区
git add .
# 输出警告: LF will be replaced by CRLF (可忽略的换行符警告)
```

### 2.3 提交更改
```bash
# 提交更改到本地仓库
git commit -m "Update: 更新页面内容和样式"
# 输出: [main 403ad41] Update: 更新页面内容和样式
#       2 files changed, 139 insertions(+), 80 deletions(-)
```

### 2.4 推送更新到远程仓库
```bash
# 推送到远程仓库
git push
# 输出: Enumerating objects: 7, done.
#       Counting objects: 100% (7/7), done.
#       Delta compression using up to 22 threads
#       Compressing objects: 100% (4/4), done.
#       Writing objects: 100% (4/4), 1.37 KiB | 704.00 KiB/s, done.
#       Total 4 (delta 3), reused 0 (delta 0), pack-reused 0
#       remote: Resolving deltas: 100% (3/3), completed with 3 local objects.
#       To https://github.com/kie0519/index.git
#          f6fc1e6..403ad41  main -> main
```

### 2.5 验证推送成功
```bash
# 确认当前状态
git status
# 输出: On branch main
#       Your branch is up to date with 'origin/main'.
#       nothing to commit, working tree clean
```

**更新推送结果：**
- ✅ 修改了2个文件
- ✅ 新增139行代码，删除80行代码（净增加59行）
- ✅ 推送数据量：1.37 KiB
- ✅ 工作目录状态：干净

## 三、常用Git命令参考

### 基础操作
```bash
git init                    # 初始化仓库
git add .                   # 添加所有文件到暂存区
git add <filename>          # 添加指定文件到暂存区
git commit -m "提交信息"     # 提交到本地仓库
git status                  # 查看工作目录状态
git log --oneline          # 查看提交历史
```

### 远程仓库操作
```bash
git remote add origin <url>        # 添加远程仓库
git remote -v                      # 查看远程仓库信息
git push -u origin main           # 首次推送并设置上游分支
git push                          # 推送到远程仓库
git pull                          # 从远程仓库拉取更新
```

### 分支操作
```bash
git branch                     # 查看本地分支
git branch -M main            # 重命名当前分支为main
git checkout -b <branch>      # 创建并切换到新分支
git merge <branch>            # 合并分支
```

## 四、操作总结

### 项目历史
- **初始提交**: f6fc1e6 - "Initial commit: Person Index web application"
- **更新提交**: 403ad41 - "Update: 更新页面内容和样式"

### 推送统计
- **总提交次数**: 2次
- **总推送数据**: 45.24 KiB (43.87 + 1.37)
- **项目文件数**: 5个
- **当前代码行数**: 约2366行 (2307 + 59)

### 仓库信息
- **GitHub仓库**: https://github.com/kie0519/index.git
- **主分支**: main
- **本地路径**: D:\Jupyter\AI-Develop\11-app\web-app\html-python\Person_Index

---

**文档生成时间**: $(Get-Date)  
**操作系统**: Windows 11  
**Git环境**: PowerShell
