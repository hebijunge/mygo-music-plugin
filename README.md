# 合璧音源 · MyGo Music 插件

网易云、酷我、咪咕三平台官方公开接口聚合插件，免登录、无需额外 API 服务、不绕过付费限制。

## 安装

- MyGo Music → 插件 → + → 从 GitHub 安装：`hebijunge/mygo-music-plugin`
- 或打开安装链接：`mygo-music://install-plugin?repo=hebijunge/mygo-music-plugin`

## 功能

- 三平台聚合搜索（`search`，每次各 20 首）、搜索建议（`suggest`）
- 流式播放（`stream`）：`racePriority` 竞速链骨架，按独占窗错峰发起通道，上位失败立即接管、首胜后其余请求排空；每平台均校验最终直链为对应官方 CDN，并拒收试听片段
  - 网易云：`official-v1`（320k）→ `outer-url`（128k）
  - 酷我：`mobi.kuwo.cn` → `nmsublist.kuwo.cn`（128k 整曲）
  - 咪咕：`listen-url` v2.0（128k 整曲）
- 歌词（`lyrics`，网易云）、首页热门榜单（`home`）
- 简体中文界面

## 权限

`network`：`music.163.com`、`*.music.126.net`、`search.kuwo.cn`、`mobi.kuwo.cn`、`nmsublist.kuwo.cn`、`*.kuwo.cn`、`pd.musicapp.migu.cn`、`c.musicapp.migu.cn`、`*.nf.migu.cn`。

## 扩展通道

未混淆源码留档于私有仓 `mygo/hbijunge-sources.unobfuscated.js`。新增平台或通道时在 `channelsOf` 与 `search` 中追加，并同步 `plugin.json` 的 `permissions.network`，再重新构建混淆产物。混淆须保留 `export` 函数名（MyGo 通过 `moejs.Compile` 的 `mod.Exports()` 静态识别能力）。

## 已知限制

- 会员/付费曲目需平台会员，插件不外传账号也不绕过付费限制。
- 音质由官方公开接口决定，按实测标注，不虚标无损。
