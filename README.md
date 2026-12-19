# Zeno Runtime Public

Official prebuilt runtime distribution repository for **Zeno Engine** — a mobile-first 2D / 2.5D / 3D game engine and IDE.

## What Is This Repository?
This repository hosts **compiled, release-ready runtime artifacts, build templates, and public AI scripting specs** (such as Android runtime AAR libraries, Windows export templates, and `llms.txt`) used by Zeno Engine's automated cloud and offline game export pipelines.

- **Purpose**: Automated dependency & template distribution for building standalone Android (APK / AAB) and Windows (EXE) games created with Zeno Engine, plus public scripting references for AI assistants.
- **Note on Source Code**: Engine source code is maintained in private repositories. This public repository contains distribution templates, prebuilt runtime binaries, and public scripting documentation only.

## Supported Export Targets
- **Android**: Standalone `.apk` & Google Play `.aab` via cloud build workflow
- **Windows**: Offline standalone `.exe` package (LWJGL OpenGL 3.3 runtime parity)

## Usage
You do not need to clone or edit this repository manually. Zeno Engine automatically pulls the required runtime templates during **Publish / Export** inside the editor.

---

## 🤖 AI-Assisted Scripting (External AI & Coding Agents)

This repository includes official public scripting specifications so any external AI (ChatGPT, Claude, Gemini, DeepSeek, Cursor, Codex, etc.) can write valid **Zeno Engine** 2D / 2.5D / 3D JavaScript without hallucinating browser DOM, Unity, or Godot APIs.

### 1. For Chat AI (ChatGPT / Claude / Gemini / DeepSeek)
- **With Web Access (URL):** Send the raw `llms.txt` link before your request:
  ```text
  Read https://raw.githubusercontent.com/mmonsternap-source/Zeno-Runtime-Public/main/llms.txt first, then strictly follow the Zeno Engine API to write a 2D dash & jump script for my player node.
  ```
- **Offline / No Web Access (Mobile Recommended):** In Zeno Editor, open the **Project/API** or **Script/Data** tab and tap **📋 Copy AI Coding Spec** (or **🧩 Copy Spec + Scene Nodes**), then paste directly into any AI chat.

### 2. For AI Coding Agents & IDEs (Cursor / Codex / Claude Code)
Copy the public specification files into your Zeno project workspace (or point your agent to this repo):
- `llms.txt` — Single-file quick scripting spec, coordinate rules, and gold examples.
- `AGENTS.md` — Project rules and checklist for coding agents (Codex, Claude Code, etc.).
- `.cursorrules` — Drop-in rules for Cursor IDE.
- `zeno-gamedev/` — Standard Agent Skill package (`SKILL.md`, `references/api.md`, `references/scene-schema.md`, and `examples/`).

---

## 🤖 用外部 AI 给 Zeno Engine 写脚本（中文指南）

本仓库内置了 Zeno Engine 官方公开脚本规范，可直接喂给 **ChatGPT、DeepSeek、Claude、Gemini、豆包、Cursor、Codex** 等外部 AI，避免生成错误的浏览器 DOM、Unity 或 Godot 代码。

### 1. 聊天类 AI（DeepSeek / 豆包 / ChatGPT / Claude / Gemini）
- **联网读取（最方便）：** 在对话框里直接发送 `llms.txt` 链接并提出需求：
  ```text
  请先读取 https://raw.githubusercontent.com/mmonsternap-source/Zeno-Runtime-Public/main/llms.txt ，严格按照里面的 Zeno Engine 公开 API，帮我写一个带二段跳和冲刺的 2D 角色控制脚本。
  ```
- **手机端免联网（推荐）：** 在 Zeno 编辑器底部切到 **「工程/API」** 或 **「脚本/数据」**，点 **「📋 复制 AI 编程规范」** 或 **「🧩 连同当前场景一起复制」**，直接粘贴给任意 AI 即可出码。

### 2. AI 编程智能体与 IDE（Cursor / Codex / Claude Code）
将仓库中的规范文件放入你的工程目录，或直接让智能体加载本仓库：
- `llms.txt`：单文件总规范（防幻觉规则、坐标系、核心 API 与范例）
- `AGENTS.md`：供 Codex / Claude Code 等命令行智能体读取的开发规则
- `.cursorrules`：Cursor IDE 专用规则文件
- `zeno-gamedev/`：标准 Agent Skill 目录，包含 `SKILL.md`、完整公开接口文档 `references/api.md`、场景结构 `references/scene-schema.md` 及 2D/2.5D/3D 范例脚本 `examples/`

---

## License & Rights
© Chai Ming Feng. All rights reserved.

The prebuilt runtime binaries and templates in this repository are provided solely for packaging and distributing games created with Zeno Engine. Reverse engineering, decompiling, redistributing the standalone runtime templates as another engine, or unauthorized commercial resale of the engine runtime is not permitted.
