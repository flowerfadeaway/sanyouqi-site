# sanyouqi-site · 三友棋官网

三友棋(微信小游戏)对外官网:纯静态、无构建、无统计、无 cookie。GitHub Pages 托管。
配套方案:`xuanrui-gongsi/docs/鼎棋官网与网站备案方案.md`(托管/备案)、`鼎棋官网收款码方案.md`(打赏码约束)。

## 结构

- `index.html` 单页:首屏(定位=象棋变种合集) → 玩法(六款变种各一张卡,三友棋卡配两版本棋盘图) → 怎么玩(人机/匹配/好友房/排行) → 截图 → 贡献排行榜 → 请开发者喝咖啡 → 页脚
- `assets/site.css` 样式(纸色底 + 墨 + 朱砂,手机优先)
- `assets/supporters.js` **贡献排行榜数据**(董事长手填,见文件头注释) + 渲染
- `assets/coffee-*.svg` 赞赏码/收款码**占位图**,拿到真实图片后替换并改 `index.html` 里两处 `src`
- `assets/board-classic.jpg` 无山海城版棋盘(游戏源码真渲 harness 截的开局图,2026-12-03;分享图 share_invite 上的棋盘是老版,不能用) / `board-shanhai.jpg` 山海城版棋盘(真机截图 p3_03_entry 裁切)
- `assets/hero.jpg` 首屏主视觉(同一 harness 截的「红方选中炮」开局帧,1511×1210,2026-12-03;替换了老版棋盘的海报图)
- `assets/` 其余为游戏图标/棋盘/截图(来自 dingqi 仓)
- `.nojekyll` 关闭 GitHub 默认 Jekyll 处理
- `CNAME` 自定义域名时再加(见下)

## 本地预览

```
cd sanyouqi-site && python3 -m http.server 8000
# 浏览器打开 http://localhost:8000/
```

## 上线到 GitHub Pages

```
gh repo create sanyouqi-site --public --source=. --push
```
建好后仓库 Settings → Pages → Source 选 `main` / `(root)`,几分钟后访问
`https://flowerfadeaway.github.io/sanyouqi-site/`。

## 绑自己的域名(域名到手后)

1. 仓库根目录新建 `CNAME`,内容一行:`你的域名`,提交。
2. 到域名的 DNS 服务商(腾讯云 DNSPod)加记录:
   - 根域名:4 条 **A** → `185.199.108.153` `.109.153` `.110.153` `.111.153`
   - `www`:**CNAME** → `flowerfadeaway.github.io`
3. 仓库 Settings → Pages → Custom domain 填域名,等 DNS 校验通过后勾 **Enforce HTTPS**(证书自动签)。

⚠️ `CNAME` 文件必须提交进仓库,否则下次 push 后自定义域名失效。

## 维护

- **贡献排行榜**:只改 `assets/supporters.js` 的 `window.SUPPORTERS` 数组。**上线前删掉所有 `seed: true` 的示例条目。**
- **喝咖啡码**:替换 `assets/coffee-wechat.*` / `coffee-alipay.*`,同步改 `index.html` 中两处 `src`。
- **文案红线**(上线前跑):
  ```
  grep -nE "打赏|捐款|赞助|支持|充值|会员|回馈|解锁" index.html assets/supporters.js
  ```
  命中要逐条看:「打赏/捐款/赞助/充值/会员/回馈/解锁」必须 0 命中;「支持」只允许功能义(如「支持人机对战」),付款委婉义(「支持我们」「感谢支持」「支持榜」)不得出现——别把「支持」和收款码放在同一屏。

## 铁律

- 不动 `flowerfadeaway.github.io` 仓(AASA/join 是锁钥相宜 universal link 生产链路)。
- 小游戏内**不得**出现本站域名或任何指向「喝咖啡」页的链接(微信运营规范 2.5.13)。
- 官网只写 🟢 已上线/多源印证的规则,🔴 待考证项不上网(dingqi/CLAUDE.md 黄金规则 1)。
