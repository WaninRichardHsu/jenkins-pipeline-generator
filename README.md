# Jenkins Pipeline Generator

自動生成 Jenkinsfile 的 CLI 工具

## 安裝

### 本地使用
```bash
npm install
npm link
```

### 發佈到 npm 後安裝
```bash
npm install -g jenkins-pipeline-generator
```

## 使用方式

### 互動式生成
```bash
jenkins-gen generate
# 或使用簡寫
jenkins-gen gen
```

## 指令列表

| 指令 | 說明 |
|------|------|
| `jenkins-gen generate` | 互動式生成 Jenkinsfile |
| `jenkins-gen --help` | 顯示幫助 |

## 範例

```bash
# 快速開始
jenkins-gen gen
```
