# 活动多页构建（Astro + React）

本项目用于活动页的独立构建与发布，页面产物输出在 `dist/activity/<activity>/<page>/index.html`。

## 目录结构

```text
src/
  activity/
    <activity>/
      <page>/
        Page.tsx        # 业务页面（React）
  pages/
    activity/[activity]/[page].astro  # 唯一入口（路由 + 加载）
```

## 本地开发

```bash
pnpm install
pnpm dev
```

访问示例：
- `http://localhost:4321/activity/double-eleven/landing`

## 构建（全量）

```bash
pnpm build
```

## 构建（单页）

通过环境变量只构建指定页面或活动（支持合并参数）：

```bash
# 构建某个活动下的所有页面
ACTIVITY=double-eleven pnpm build

# 构建某个活动下的某一个页面
ACTIVITY=double-eleven PAGE=landing pnpm build

# 使用合并参数（活动/页面）
ACTIVITY_PAGE=double-eleven/landing pnpm build
```

构建产物目录：
```
dist/activity/double-eleven/landing/index.html
```

## 备注

- 页面入口固定为 `src/pages/activity/[activity]/[page].astro`
- 业务内容全部用 React 实现（`Page.tsx`）
