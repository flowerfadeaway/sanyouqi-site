# sanyouqi-site · 三友棋官网

三友棋(微信小游戏)对外官网:纯静态、无构建、无统计、无 cookie。
GitHub Pages 托管(2026-12-03 董事长选定,正式地址 `https://flowerfadeaway.github.io/sanyouqi-site/`)。
配套方案:`xuanrui-gongsi/docs/鼎棋官网与网站备案方案.md`(托管/备案)、`鼎棋官网收款码方案.md`(打赏码约束)。

## 结构

- `index.html` 单页:首屏(定位=象棋变种合集) → 玩法(六款变种各一张卡,三友棋卡配两版本棋盘图) → 怎么玩(人机/匹配/好友房/排行) → 截图 → 贡献排行榜 → 请开发者喝咖啡 → 页脚
- `assets/site.css` 样式(纸色底 + 墨 + 朱砂,手机优先)
- `assets/supporters.js` **贡献排行榜数据**(董事长手填,见文件头注释) + 渲染
- `assets/coffee-wechat.png` / `coffee-alipay.png` **个人收款码**(2026-12-04 上线;从官方海报裁的:去掉「推荐使用…」大字和底部 logo,留品牌色底 + 白卡 + 二维码 + 打码昵称,540×540)。原图是董事长的个人文件,不进仓;换商户码时替换这两张并改 `index.html` 两处 `src`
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
2026-12-03 已上线,Fastly 法兰克福边缘节点回源,本机实测首页 0.6~2.2s、`hero.jpg` 3.4~6.9s。

## 备选(未采用):微信云开发静态托管

2026-12-03 两边各部署一份对比后,董事长选了 GitHub Pages;云开发那份只是测试残留,下面的记录留作以后需要时的参考。

- 入口只有一条:微信开发者工具 → 云开发控制台 → 静态网站托管 → 文件管理 → 上传文件夹。
  CloudBase CLI(`tcb`)登录的是腾讯云账号,看不到这个微信环境(`Env not exist in your account`),`cli cloud` 也没有 hosting 子命令。
- **上传文件夹会把文件夹本身传成一级目录**:现在的地址带 `/sanyouqi-site-deploy/` 前缀。
  正式启用时要么进到文件夹里全选内容上传(落在根 `/`),要么就用这个带前缀的地址。
- 默认域名 `cloud1-d9gj5ldcgb87eab52-1467450845.tcloudbaseapp.com`(免备案、境内 CDN,腾讯口径「以测试为主」);
  本机实测首页 0.37~0.6s、`hero.jpg` 0.42~0.55s,比 GitHub Pages 快约 8~10 倍。
  **但浏览器直接打开会先出「页面访问提示」中间页**(点「确定访问」有 3 秒倒计时,之后靠 cookie `cloudbase_confirm_domain_access` 8 小时内不再弹),
  官方文档明说**没有任何开关能去掉,唯一途径是绑已 ICP 备案的自定义域名**(docs.cloudbase.net/service/alias)。
  要给真实用户用就得走:买新域名 → 腾讯云 ICP 备案(公司主体)→ 网站配置 → 自定义域名(CNAME + SSL 证书)。
  注意 betterperson.cn 是锁钥相宜的备案域名,不得挪用。
- 部署前先做一份干净拷贝(去掉 `.git`、`README.md`、`.nojekyll`、`.DS_Store`),上传拷贝而不是仓库目录。
- 正式地址是 GitHub Pages,`index.html` 的 `og:image` / `og:url` 已写成 GitHub 绝对 URL;若将来换域名,记得同步改这两行。

## 绑自己的域名(域名到手后)

1. 仓库根目录新建 `CNAME`,内容一行:`你的域名`,提交。
2. 到域名的 DNS 服务商(腾讯云 DNSPod)加记录:
   - 根域名:4 条 **A** → `185.199.108.153` `.109.153` `.110.153` `.111.153`
   - `www`:**CNAME** → `flowerfadeaway.github.io`
3. 仓库 Settings → Pages → Custom domain 填域名,等 DNS 校验通过后勾 **Enforce HTTPS**(证书自动签)。

⚠️ `CNAME` 文件必须提交进仓库,否则下次 push 后自定义域名失效。

## 维护

- **贡献排行榜**:只改 `assets/supporters.js` 的 `window.SUPPORTERS` 数组。**上线前删掉所有 `seed: true` 的示例条目。**
- **喝咖啡码**:替换 `assets/coffee-wechat.png` / `coffee-alipay.png`(保持正方形,建议 540×540),同步改 `index.html` 中两处 `src`;换完用手机实际扫一次。
- **文案红线**(上线前跑):
  ```
  grep -nE "打赏|捐款|赞助|支持|充值|会员|回馈|解锁" index.html assets/supporters.js
  ```
  命中要逐条看:「打赏/捐款/赞助/充值/会员/回馈/解锁」必须 0 命中;「支持」只允许功能义(如「支持人机对战」),付款委婉义(「支持我们」「感谢支持」「支持榜」)不得出现——别把「支持」和收款码放在同一屏。

## 铁律

- 不动 `flowerfadeaway.github.io` 仓(AASA/join 是锁钥相宜 universal link 生产链路)。
- 小游戏内**不得**出现本站域名或任何指向「喝咖啡」页的链接(微信运营规范 2.5.13)。
- 官网只写 🟢 已上线/多源印证的规则,🔴 待考证项不上网(dingqi/CLAUDE.md 黄金规则 1)。
