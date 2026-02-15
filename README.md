# OpenClaw 配置备份

本仓库保存了 OpenClaw 的核心配置、用户自定义技能以及插件配置（已去除所有凭证）。

## 📁 目录结构

```
.openclaw/
├── openclaw.sanitized.json  # OpenClaw 主配置（已脱敏）
├── workspace/
│   ├── skills/              # 所有自定义技能脚本
│   │   ├── auto-fixer/      # 自动修复技能
│   │   ├── code-analysis/   # 代码分析技能
│   │   ├── github-api/      # GitHub API 技能
│   │   ├── playwright-browser/ # 浏览器自动化技能
│   │   ├── windows-gui-control/ # Windows GUI 控制技能
│   │   └── ...              # 更多技能
│   ├── memory/              # 学习记忆数据
│   └── config/              # 配置文件
├── plugins/                 # 插件配置
│   ├── preprocessor/        # 预处理器插件
│   └── searxng-search/      # 搜索插件
└── agents/                  # Agent 配置
```

## 🚀 用途

- 在新机器上快速恢复 OpenClaw 环境
- 版本管理自定义技能与插件配置
- 方便团队共享标准化的 OpenClaw 设置

## ⚠️ 安全说明

以下敏感信息已从配置中移除：
- `credentials/` 目录（包含所有凭证）
- API Keys 和 Tokens
- `channels.feishu.appSecret`
- `gateway.auth.token`

## 📦 恢复方法

```bash
# 克隆仓库
git clone https://github.com/<YOUR_USERNAME>/openclaw-config-backup.git

# 复制到 OpenClaw 配置目录
cp -r openclaw-config-backup/* ~/.openclaw/

# 恢复配置文件
cp ~/.openclaw/openclaw.sanitized.json ~/.openclaw/openclaw.json

# 手动添加敏感凭证
# 编辑 openclaw.json 添加你的 API keys
```

## 🛠️ 技能列表

| 技能名称 | 描述 |
|---------|------|
| auto-fixer | 自动修复代码问题 |
| code-analysis | 代码分析能力 |
| github-api | GitHub API 访问 |
| playwright-browser | 浏览器自动化 |
| windows-gui-control | Windows GUI 控制 |
| web-search | 网页搜索 |
| intelligent-planner | 智能规划 |
| learning-memory | 学习记忆 |
| multi-file-editor | 多文件编辑 |
| sequential-thinking | 顺序思考 |

## 📅 备份信息

- **备份日期**: 2026-02-15
- **OpenClaw 版本**: 2026.2.13
- **系统**: Windows 10

---

*此备份由 OpenClaw 自动创建，敏感信息已自动脱敏处理。*
