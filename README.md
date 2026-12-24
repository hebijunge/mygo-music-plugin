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
  - 网易云：**第三方公开通道 `api.byfuns.top/1/`**（exhigh 真 320k MP3 / lossless 真 FLAC 16bit，直出 `*.music.126.net`），官方 `outer-url` 仅作 128k 末位兜底；魔数守卫不虚标 24bit
  - 酷我：`mobi.kuwo.cn` / `nmsublist.kuwo.cn`（`320kmp3` 真 320k、`2000kflac` 真 FLAC，128k 兜底）
  - 咪咕：`listen-url` v2.0 PQ 基线 + 官方路径派生（HQ 320k MP3、SQ FLAC、ZQ24 FLAC 24bit，Range + `fLaC` 魔数验真）

## 音质

支持 320k / FLAC（咪咕另支持 flac24bit），按宿主请求档位选择并如实回标，拿不到高档时降档交付、不虚标：

| 平台 | 320k | FLAC | FLAC 24bit |
|---|---|---|---|
| 网易云（byfuns） | ✅ MP3 | ✅ 16bit | 降为 16bit FLAC |
| 酷我 | ✅ MP3 | ✅ 16bit | 降为 16bit FLAC |
| 咪咕 | ✅ MP3 | ✅ 16bit | ✅ 24bit（ZQ24 派生） |

均为 MP3 / FLAC 有损与无损，无 atmos/master 声明。

## 权限

`network` 白名单：`music.163.com`、`*.music.126.net`、`p2.music.126.net`、`api.byfuns.top`、`search.kuwo.cn`、`mobi.kuwo.cn`、`nmsublist.kuwo.cn`、`*.kuwo.cn`、`artistpicserver.kuwo.cn`、`*.kwcdn.kuwo.cn`、`www.kuwo.cn`、`pd.musicapp.migu.cn`、`c.musicapp.migu.cn`、`*.nf.migu.cn`、`d.musicapp.migu.cn`。

## 扩展通道

未混淆源码留档于私有仓 `mygo/hbijunge-sources.unobfuscated.js`。新增平台或通道时在 `channelsOf` 与 `search` 中追加，并同步 `plugin.json` 的 `permissions.network`，再重新构建混淆产物。混淆须保留 `export` 函数名（MyGo 通过 `moejs.Compile` 的 `mod.Exports()` 静态识别能力）。

## 已知限制

- 会员/付费曲目需平台会员，插件不外传账号也不绕过付费限制。
- 咪咕搜索响应无时长字段，部分曲目时长显示为 0:00（取链播放正常）。
