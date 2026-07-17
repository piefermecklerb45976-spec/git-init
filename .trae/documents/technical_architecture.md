## 1. Architecture Design
```mermaid
graph TD
    A[User Browser] --> B[Frontend HTML/CSS/JS]
    B --> C[Static Files]
```

## 2. Technology Description
- **Frontend**: Pure HTML5 + CSS3 + JavaScript (Vanilla JS)
- **Styling**: Custom CSS with CSS variables for theming
- **Animation**: CSS animations and JavaScript scroll effects
- **Icons**: Lucide icons via CDN
- **Build Tool**: None (static HTML/CSS/JS)

## 3. Route Definitions
| Route | Purpose |
|-------|---------|
| / | Home page with all sections |

## 4. API Definitions (not applicable)
- 本项目为静态网页，无后端API

## 5. Server Architecture Diagram (not applicable)
- 本项目为静态网页，无需服务器端架构

## 6. Data Model (not applicable)
- 本项目为静态网页，无需数据库

## 7. File Structure
```
├── index.html          # 主页面
├── styles.css          # 样式文件
├── script.js           # JavaScript逻辑
└── assets/             # 资源目录
    └── images/         # 图片资源
```
