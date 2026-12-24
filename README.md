# 合璧音源 · MyGo Music 插件

网易云、酷我、咪咕、QQ 音乐、汽水音乐、酷狗六平台官方/第三方公开通道聚合插件，免登录、无需额外 API 服务、不绕过付费限制。

## 安装

- MyGo Music → 插件 → + → 从 GitHub 安装：`hebijunge/mygo-music-plugin`
- 或打开安装链接：`mygo-music://install-plugin?repo=hebijunge/mygo-music-plugin`

## 功能

- 六平台聚合搜索（`search`，各 20 首交替归并，保证宿主截断前 10 条时各平台均可见）、搜索建议（`suggest`）
- 封面（`artwork`）：六平台均取官方封面直链
- 歌词（`lyrics`）：网易云 / 酷我 / 咪咕官方 LRC
- 流式播放（`stream`）：`racePriority` 竞速链骨架，按独占窗错峰发起通道，上位失败立即接管、首胜后其余请求排空；每平台校验最终直链与魔数，拒收试听片段
  - 网易云：`api.byfuns.top/1/` 第三方（exhigh 320k / lossless 真 FLAC），官方 `outer-url` 仅末位兜底
  - 酷我：`mobi.kuwo.cn` / `nmsublist.kuwo.cn`（128k / 320k MP3 / 2000k FLAC）
  - 咪咕：`listen-url` v2.0 PQ 基线 + 官方路径派生（HQ 320k / SQ FLAC / ZQ24 FLAC 24bit）
  - QQ 音乐：`api.vkeys.cn` 第三方（quality 6=128k / 8=320k / 10=FLAC）
  - 汽水音乐：`molan.guoyue2010.cn` 第三方（Q08=128k / Q06=192k / Q02=FLAC）
  - 酷狗：按歌名+歌手搜酷我 rid → 酷我官方 320k / 2000k FLAC 跨源通道（对应主仓 `kuwo:des-std` 语义）
- 首页热门榜单（`home`）、简体中文界面

## 音质

按宿主请求档位选择并如实回标，拿不到高档时降档交付、不虚标：

| 平台 | 320k | FLAC | FLAC 24bit |
|---|---|---|---|
| 网易云（byfuns） | ✅ MP3 | ✅ 16bit | 降为 16bit |
| 酷我 | ✅ MP3 | ✅ 16bit | 降为 16bit |
| 咪咕 | ✅ MP3 | ✅ 16bit | ✅ 24bit |
| QQ（vkeys） | ✅ MP3 | ✅ 16bit | 降为 16bit |
| 汽水（molan） | 降为 192k | ✅ 16bit（部分曲目降 192k） | 降为 16bit/192k |
| 酷狗（酷我跨源） | ✅ MP3 | ✅ 16bit | 降为 16bit |

无 atmos/master 声明。B 站匿名链路因宿主侧 412 风控暂未启用，代码保留。

## 权限

`network` 白名单覆盖各平台 API、封面与音频 CDN 域名（含 `*.qqmusic.qq.com`、`*.douyinstatic.com`、`*.douyinvod.com` 等音频域；MyGo 对宿主抓取的音频也校验此白名单，缺域会导致播放 paused）。

## 扩展通道

未混淆源码留档于私有仓 `mygo/hbijunge-sources.unobfuscated.js`。新增平台或通道时在 `channelsOf` 与 `search` 中追加，并同步 `plugin.json` 的 `permissions.network`，再重新构建混淆产物。混淆须保留 `export` 函数名（MyGo 通过 `moejs.Compile` 的 `mod.Exports()` 静态识别能力）。

## 已知限制

- 会员/付费曲目需平台会员，插件不外传账号也不绕过付费限制。
- 咪咕搜索响应无时长字段，部分曲目时长显示为 0:00（取链播放正常）。
- 酷狗条目无封面（上游搜索响应不含封面地址）。
