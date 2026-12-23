// 合璧音源 · MyGo Music 插件
// 数据来源：网易云音乐官方公开接口（cloudsearch/pc, song/media/outer/url, song/lyric, toplist/detail）
// 免登录、无凭据；按实测码率如实标注，不虚标无损、不绕过付费限制。

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36';
const API = 'https://music.163.com';
const PAGE_SIZE = 20;
const t = (s) => (typeof host !== 'undefined' && typeof host.t === 'function' ? host.t(s) : s);

function fail(code, message) {
  const e = new Error(message);
  e.code = code;
  return e;
}

async function api(path, init = {}) {
  const res = await fetch(API + path, {
    ...init,
    headers: { 'User-Agent': UA, Referer: API + '/', ...(init.headers || {}) },
  });
  if (!res.ok) throw fail('unavailable', `HTTP ${res.status}`);
  return res.json();
}

function toTrack(song) {
  const ar = Array.isArray(song.ar) ? song.ar.map((a) => a.name).filter(Boolean).join(' / ') : '';
  const al = song.al || {};
  return {
    id: String(song.id),
    name: String(song.name || '未知曲目'),
    artists: Array.isArray(song.ar) && song.ar.length
      ? song.ar.map((a) => ({ id: String(a.id || ''), name: String(a.name || '未知歌手') }))
      : [{ id: '', name: '未知歌手' }],
    album: al.id ? { id: String(al.id), name: String(al.name || ''), imageUrl: al.picUrl ? String(al.picUrl) + '?param={size}y{size}' : '' } : undefined,
    duration: Number(song.dt) || 0,
    artwork: al.picUrl ? String(al.picUrl) + '?param={size}y{size}' : undefined,
    _artist: ar,
  };
}

export async function search({ query, kind = 'tracks', offset = 0 }) {
  const q = String(query || '').trim();
  if (!q || kind !== 'tracks') return { [kind]: [], more: false };
  const page = Math.floor(Math.max(0, Number(offset) || 0) / PAGE_SIZE) + 1;
  const data = await api(`/api/cloudsearch/pc?s=${encodeURIComponent(q)}&type=1&limit=${PAGE_SIZE}&offset=${(page - 1) * PAGE_SIZE}`);
  const songs = (data && data.result && data.result.songs) || [];
  return {
    tracks: songs.map(toTrack),
    more: songs.length === PAGE_SIZE && (data.result.songCount || 0) > page * PAGE_SIZE,
  };
}

export function suggest({ query }) {
  const q = String(query || '').trim();
  if (!q) return [];
  return api(`/api/cloudsearch/pc?s=${encodeURIComponent(q)}&type=1&limit=8`)
    .then((d) => ((d && d.result && d.result.songs) || []).map((s) => s.name).filter(Boolean));
}

export async function stream({ id }) {
  const sid = String(id || '').trim();
  if (!/^\d+$/.test(sid)) throw fail('unavailable', t('Invalid track id'));
  // 官方外链：免费曲目 302 到 m*.music.126.net 官方 CDN 整曲；付费/无版权曲目 302 到 404，由下方校验拒收
  const url = `${API}/song/media/outer/url?id=${sid}.mp3`;
  const res = await fetch(url, { method: 'GET', redirect: 'follow', headers: { 'User-Agent': UA, Referer: API + '/' } });
  if (!res.ok) throw fail('unavailable', t('This track is not publicly playable'));
  const finalUrl = res.url || url;
  if (!/^https?:\/\/[^/]*music\.126\.net\//.test(finalUrl)) {
    throw fail('unavailable', t('This track requires membership or is unavailable'));
  }
  return { url: finalUrl, type: 'mp3' };
}

export async function lyrics({ id }) {
  const sid = String(id || '').trim();
  if (!/^\d+$/.test(sid)) return null;
  try {
    const d = await api(`/api/song/lyric?id=${sid}&lv=1&kv=1&tv=-1`);
    const lrc = d && d.lrc && d.lrc.lyric;
    if (!lrc) return null;
    return { lrc: String(lrc).replace(/\r/g, ''), translation: d.tlyric && d.tlyric.lyric ? String(d.tlyric.lyric).replace(/\r/g, '') : undefined };
  } catch {
    return null;
  }
}

export async function home() {
  const sections = [];
  try {
    const d = await api('/api/toplist/detail');
    const list = (d && d.list) || [];
    if (list.length) {
      const top = list[0];
      const detail = await api(`/api/playlist/detail?id=${top.id}`);
      const tracks = (((detail && detail.result) || {}).tracks || []).slice(0, 10).map(toTrack);
      if (tracks.length) sections.push({ title: top.name || t('Top Chart'), tracks });
    }
  } catch {
    // 榜单不可用时首页留空，不影响搜索与播放
  }
  return { title: t('HebiJunge Sources'), sections };
}
