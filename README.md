# 合璧音源 · MyGo Music 插件

网易云、酷我、咪咕三平台官方公开接口聚合插件，免登录、无需额外 API 服务、不绕过付费限制。

## 安装

- MyGo Music → 插件 → + → 从 GitHub 安装：`hebijunge/mygo-music-plugin`
- 或打开安装链接：`mygo-music://install-plugin?repo=hebijunge/mygo-music-plugin`

## 功能

- 三平台聚合搜索（`search`，各 20 首交替归并，保证宿主截断前 10 条时三平台均可见）、搜索建议（`suggest`）
- 封面（`artwork`）：三平台均取官方封面直链
- 歌词（`lyrics`）：三平台均取官方 LRC
- 流式播放（`stream`）：`racePriority` 竞速链骨架，按独占窗错峰发起通道，上位失败立即接管、首胜后其余请求排空；每平台校验最终直链为对应官方 CDN，并拒收试听片段
  - 网易云：`official-v1`（320k/192k/128k mp3）→ `outer-url`（128k mp3）
  - 酷我：`mobi.kuwo.cn` → `nmsublist.kuwo.cn`（128k mp3 整曲）
  - 咪咕：`listen-url` v2.0（128k mp3 整曲）
- 首页热门榜单（`home`）、简体中文界面

## 音质

三平台匿名公开链路均为 MP3 有损：网易云 `official-v1` 按实测码率标 320k/192k/128k（常见 320k），`outer-url` 与酷我、咪咕为 128k。无 FLAC/无损档，不虚标。

## 权限

`network` 白名单：`music.163.com`、`*.music.126.net`、`p2.music.126.net`、`search.kuwo.cn`、`mobi.kuwo.cn`、`nmsublist.kuwo.cn`、`*.kuwo.cn`、`artistpicserver.kuwo.cn`、`*.kwcdn.kuwo.cn`、`www.kuwo.cn`、`pd.musicapp.migu.cn`、`c.musicapp.migu.cn`、`*.nf.migu.cn`、`d.musicapp.migu.cn`。

## 扩展通道

未混淆源码留档于私有仓 `mygo/hbijunge-sources.unobfuscated.js`。新增平台或通道时在 `channelsOf` 与 `search` 中追加，并同步 `plugin.json` 的 `permissions.network`，再重新构建混淆产物。混淆须保留 `export` 函数名（MyGo 通过 `moejs.Compile` 的 `mod.Exports()` 静态识别能力）。

## 已知限制

- 会员/付费曲目需平台会员，插件不外传账号也不绕过付费限制。
- 咪咕搜索响应无时长字段，部分曲目时长显示为 0:00（取链播放正常）。
