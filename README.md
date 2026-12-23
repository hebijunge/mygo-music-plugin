# 合璧音源 · MyGo Music 插件

网易云音乐官方公开接口聚合插件，免登录、无需额外 API 服务、不绕过付费限制。

## 安装

- MyGo Music → 插件 → + → 从 GitHub 安装：`hebijunge/mygo-music-plugin`
- 或打开安装链接：`mygo-music://install-plugin?repo=hebijunge/mygo-music-plugin`

## 功能

- 搜索单曲（`search`）、搜索建议（`suggest`）
- 流式播放（`stream`）：`racePriority` 竞速链骨架，按独占窗错峰发起通道，上位失败立即接管、首胜后其余请求排空；当前已挂官方 `official-v1` 与 `outer-url` 两条通道，均校验最终直链为 `*.music.126.net` 官方 CDN，付费/无版权曲目明确拒收
- 歌词（`lyrics`）、首页热门榜单（`home`）
- 简体中文界面

## 权限

仅申请 `network: ["music.163.com", "*.music.126.net"]`。

## 扩展通道

源码留档于私有仓 `mygo/hbijunge-sources.unobfuscated.js`。新增第三方取链通道时，在 `CHANNELS` 数组追加 `{ name, delay, run }` 并在 `plugin.json` 的 `permissions.network` 登记域名，再重新构建混淆产物。混淆须保留 `export` 函数名（MyGo 通过 `moejs.Compile` 的 `mod.Exports()` 静态识别能力）。

## 已知限制

- 会员/付费曲目需平台会员，插件不外传账号也不绕过付费限制。
- 音质由官方公开接口决定，不虚标无损。
