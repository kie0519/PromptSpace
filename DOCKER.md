# PromptSpace Docker 部署指南

本文档介绍如何使用 Docker 部署 PromptSpace 应用。

## 📋 前置要求

- Docker 20.10+
- Docker Compose 2.0+
- 至少 2GB 可用内存
- 至少 2GB 可用磁盘空间

## 🚀 快速开始

### 方式一：使用 Docker Compose（推荐）

```bash
# 1. 克隆项目
git clone https://github.com/kie0519/PromptSpace.git
cd PromptSpace

# 2. 构建并启动容器
docker-compose up -d

# 3. 访问应用
# 打开浏览器访问 http://localhost:3000
```

### 方式二：使用 Docker 命令

```bash
# 1. 构建镜像
docker build -t promptspace:latest .

# 2. 运行容器
docker run -d \
  --name promptspace-web \
  -p 3000:80 \
  --restart unless-stopped \
  promptspace:latest

# 3. 访问应用
# 打开浏览器访问 http://localhost:3000
```

## 📦 Docker 文件说明

### Dockerfile

多阶段构建的 Dockerfile，包含：
- **构建阶段**: 使用 Node.js 18 Alpine 编译 React 应用
- **生产阶段**: 使用 Nginx Alpine 提供静态文件服务

### docker-compose.yml

Docker Compose 配置文件，特性：
- 自动构建镜像
- 端口映射：3000:80
- 健康检查
- 自动重启策略
- 网络隔离

### nginx.conf

Nginx 配置文件，包含：
- Gzip 压缩
- 静态资源缓存（1年）
- 安全头设置
- React Router SPA 支持
- 健康检查端点

### .dockerignore

忽略不必要的文件，减小镜像体积：
- node_modules
- 开发文件
- Git 文件
- 文档文件

## 🔧 常用命令

### 查看容器状态
```bash
docker-compose ps
```

### 查看容器日志
```bash
# 实时查看日志
docker-compose logs -f

# 查看最近 100 行日志
docker-compose logs --tail=100
```

### 停止容器
```bash
docker-compose down
```

### 重启容器
```bash
docker-compose restart
```

### 重新构建镜像
```bash
# 强制重新构建（不使用缓存）
docker-compose build --no-cache

# 重新构建并启动
docker-compose up -d --build
```

### 进入容器
```bash
docker-compose exec promptspace sh
```

### 健康检查
```bash
# 检查容器健康状态
docker inspect --format='{{.State.Health.Status}}' promptspace-web

# 访问健康检查端点
curl http://localhost:3000/health
```

## 🎯 端口配置

默认端口映射：`3000:80`

如需修改，编辑 `docker-compose.yml` 中的 `ports` 部分：

```yaml
ports:
  - "8080:80"  # 修改为 8080 端口
```

## 🔒 生产环境部署建议

### 1. 使用反向代理
建议使用 Nginx 或 Traefik 作为反向代理：

```nginx
# Nginx 反向代理配置示例
server {
    listen 80;
    server_name promptspace.example.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

### 2. 启用 HTTPS
使用 Let's Encrypt 获取免费 SSL 证书：

```bash
# 使用 Certbot
certbot --nginx -d promptspace.example.com
```

### 3. 资源限制
在生产环境中限制容器资源：

```yaml
# docker-compose.yml
services:
  promptspace:
    # ...
    deploy:
      resources:
        limits:
          cpus: '1'
          memory: 512M
        reservations:
          cpus: '0.5'
          memory: 256M
```

### 4. 日志管理
配置日志轮转：

```yaml
# docker-compose.yml
services:
  promptspace:
    # ...
    logging:
      driver: "json-file"
      options:
        max-size: "10m"
        max-file: "3"
```

## 🐛 故障排查

### 容器无法启动

```bash
# 查看详细日志
docker-compose logs promptspace

# 检查镜像是否构建成功
docker images | grep promptspace
```

### 端口被占用

```bash
# Windows
netstat -ano | findstr :3000

# Linux/Mac
lsof -i :3000

# 修改 docker-compose.yml 使用其他端口
ports:
  - "8080:80"
```

### 应用无法访问

```bash
# 1. 检查容器是否运行
docker ps

# 2. 检查健康状态
docker inspect promptspace-web | grep Health -A 10

# 3. 检查 Nginx 配置
docker-compose exec promptspace nginx -t

# 4. 重启容器
docker-compose restart
```

### 更新代码后镜像未更新

```bash
# 强制重新构建
docker-compose build --no-cache
docker-compose up -d
```

## 📊 镜像信息

- **基础镜像**: node:18-alpine (构建阶段), nginx:alpine (运行阶段)
- **预计镜像大小**: ~50MB
- **暴露端口**: 80
- **工作目录**: /usr/share/nginx/html

## 🔄 更新部署

```bash
# 1. 拉取最新代码
git pull origin main

# 2. 重新构建镜像
docker-compose build --no-cache

# 3. 重启容器
docker-compose down
docker-compose up -d

# 4. 验证
curl http://localhost:3000/health
```

## 📈 性能优化

### 1. 启用多阶段构建缓存
Docker 已配置多阶段构建，自动优化构建速度。

### 2. Gzip 压缩
Nginx 已配置 Gzip 压缩，减少传输数据量。

### 3. 静态资源缓存
静态资源设置 1 年缓存，提升加载速度。

### 4. CDN 加速（可选）
将静态资源上传到 CDN，进一步提升访问速度。

## 🌐 环境变量

当前版本为纯前端应用，无需配置环境变量。

未来如需配置 API 地址等，可在 `docker-compose.yml` 中添加：

```yaml
environment:
  - VITE_API_URL=https://api.example.com
  - VITE_ENV=production
```

## 📝 许可证

本项目采用 MIT 协议开源。

## 🆘 获取帮助

- **GitHub Issues**: https://github.com/kie0519/PromptSpace/issues
- **文档**: 查看 README.md 和 CLAUDE.md

---

**最后更新**: 2025-01-24
**Docker 版本**: 20.10+
**Docker Compose 版本**: 2.0+
