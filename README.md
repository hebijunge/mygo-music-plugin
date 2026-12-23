# 合璧音源 · MyGo Music 插件

网易云音乐官方公开接口聚合插件，免登录、无需额外 API 服务、不绕过付费限制。

## 安装

- MyGo Music → 插件 → + → 从 GitHub 安装：`hebijunge/mygo-music-plugin`
- 或打开安装链接：`mygo-music://install-plugin?repo=hebijunge/mygo-music-plugin`

## 功能

- 搜索单曲（`search`）、搜索建议（`suggest`）
- 流式播放（`stream`）：免费曲目走官方外链 302 到 `*.music.126.net` 整曲；付费/无版权曲目明确拒收
- 歌词（`lyrics`）、首页热门榜单（`home`）
- 简体中文界面

## 权限

仅申请 `network: ["music.163.com", "*.music.126.net"]`。

## 已知限制

- 会员/付费曲目需平台会员，插件不外传账号也不绕过付费限制。
- 音质由官方公开接口决定，不虚标无损。
