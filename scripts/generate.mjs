import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

const FONT_SANS = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif";
const FONT_MONO = "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace";

const LANGUAGE_META = {
  TypeScript: { color: '#3178c6', short: 'TS', text: '#ffffff', badgeBg: '#2563a8' },
  JavaScript: { color: '#f1d732', short: 'JS', text: '#161b22', badgeBg: '#dfc31f' },
  HTML: { color: '#e34c26', short: 'HTML', text: '#ffffff', badgeBg: '#c93e1b' },
  CSS: { color: '#7952b3', short: 'CSS', text: '#ffffff', badgeBg: '#633e99' },
  SCSS: { color: '#c6538c', short: 'SCSS', text: '#ffffff', badgeBg: '#ad4277' },
  Python: { color: '#3572a5', short: 'PY', text: '#ffffff', badgeBg: '#2a5d87' },
  Rust: { color: '#dea584', short: 'RS', text: '#161b22', badgeBg: '#c98d6b' },
  Go: { color: '#00add8', short: 'GO', text: '#ffffff', badgeBg: '#0091b5' },
  Java: { color: '#b07219', short: 'JAVA', text: '#ffffff', badgeBg: '#945e12' },
  'C++': { color: '#f34b7d', short: 'C++', text: '#ffffff', badgeBg: '#d93868' },
  C: { color: '#555555', short: 'C', text: '#ffffff', badgeBg: '#444444' },
  'C#': { color: '#178600', short: 'C#', text: '#ffffff', badgeBg: '#126b00' },
  Vue: { color: '#41b883', short: 'VUE', text: '#0d1117', badgeBg: '#349e6f' },
  Svelte: { color: '#ff3e00', short: 'SV', text: '#ffffff', badgeBg: '#db3500' },
  Shell: { color: '#89e051', short: 'SH', text: '#0d1117', badgeBg: '#71c43b' },
  Dart: { color: '#00b4ab', short: 'DART', text: '#ffffff', badgeBg: '#00968f' },
  Kotlin: { color: '#a97bff', short: 'KT', text: '#ffffff', badgeBg: '#915ef2' },
  Swift: { color: '#f05138', short: 'SW', text: '#ffffff', badgeBg: '#d4422a' },
  PHP: { color: '#4f5d95', short: 'PHP', text: '#ffffff', badgeBg: '#3f4b7a' },
  Ruby: { color: '#701516', short: 'RB', text: '#ffffff', badgeBg: '#591011' },
  Solidity: { color: '#6e7681', short: 'SOL', text: '#ffffff', badgeBg: '#575e68' },
  Unknown: { color: '#8b949e', short: 'REPO', text: '#ffffff', badgeBg: '#6e7681' },
};

const THEMES = {
  dark: {
    mode: 'dark',
    bg: '#0d1117',
    bgGradStart: '#10161e',
    bgGradEnd: '#0b0f14',
    surface: '#161b22',
    cardFooter: '#131922',
    border: '#262c36',
    borderSubtle: '#21262d',
    text: '#f0f6fc',
    textSecondary: '#8b949e',
    textMuted: '#6e7681',
    accent: '#3fb950',
    accentBlue: '#58a6ff',
    dotGrid: '#21262d',
    spokeColor: '#30363d',
    pillBg: '#161b22',
    pillBorder: '#30363d',
    pillText: '#c9d1d9',
    avatarRing: '#30363d',
    avatarGlow: '#58a6ff',
    // Warm Atlas Parchment cards (iconic contrast on GitHub Dark)
    atlasBg: '#faf4e6',
    atlasGrid: '#eee6d3',
    atlasDash: '#d7ccb2',
    atlasBorder: '#30363d',
    atlasCrimson: '#b83a2d',
    atlasInk: '#172033',
    atlasSub: '#4a5568',
    atlasMuted: '#717b8a',
    atlasHeat: ['#eae2cf', '#bdd5c3', '#82b591', '#488a63', '#1e6241'],
  },
  light: {
    mode: 'light',
    bg: '#ffffff',
    bgGradStart: '#ffffff',
    bgGradEnd: '#f6f8fa',
    surface: '#f6f8fa',
    cardFooter: '#f6f8fa',
    border: '#d0d7de',
    borderSubtle: '#e1e6ec',
    text: '#1f2328',
    textSecondary: '#59636e',
    textMuted: '#6e7781',
    accent: '#1a7f37',
    accentBlue: '#0969da',
    dotGrid: '#d8dee4',
    spokeColor: '#afb8c1',
    pillBg: '#f6f8fa',
    pillBorder: '#d0d7de',
    pillText: '#24292f',
    avatarRing: '#d0d7de',
    avatarGlow: '#0969da',
    // Warm Atlas Parchment cards (crisp border on GitHub Light)
    atlasBg: '#faf4e6',
    atlasGrid: '#ece3ce',
    atlasDash: '#d4c8ac',
    atlasBorder: '#d9ceb4',
    atlasCrimson: '#b83a2d',
    atlasInk: '#172033',
    atlasSub: '#4a5568',
    atlasMuted: '#6d7785',
    atlasHeat: ['#eae2cf', '#bdd5c3', '#82b591', '#488a63', '#1e6241'],
  },
};

function esc(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function truncate(str = '', max = 22) {
  if (!str) return '';
  return str.length <= max ? str : `${str.slice(0, max - 1).trimEnd()}…`;
}

function approxTextWidth(str = '', fontSize = 12, isMono = false) {
  let w = 0;
  for (const ch of String(str)) {
    if (isMono) {
      w += fontSize * 0.62;
    } else if (/[A-ZMW@#%&]/.test(ch)) {
      w += fontSize * 0.72;
    } else if (/[ilI1.,:;|!'` ]/.test(ch)) {
      w += fontSize * 0.34;
    } else {
      w += fontSize * 0.56;
    }
  }
  return w;
}

function wrapText(text = '', maxChars = 60, maxLines = 3) {
  const clean = String(text || '').replace(/\s+/g, ' ').trim();
  if (!clean) return [];
  const words = clean.split(' ');
  const lines = [];
  let current = '';

  for (let i = 0; i < words.length; i += 1) {
    const word = words[i];
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length <= maxChars) {
      current = candidate;
    } else {
      if (lines.length === maxLines - 1) {
        const trimmed = (current || word).replace(/[,;:\-–—]+$/, '').trimEnd();
        lines.push(trimmed.length >= maxChars ? `${trimmed.slice(0, maxChars - 1).trimEnd()}…` : `${trimmed}…`);
        return lines;
      }
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines.slice(0, maxLines);
}

function getLangMeta(language) {
  if (!language) return LANGUAGE_META.Unknown;
  if (LANGUAGE_META[language]) return LANGUAGE_META[language];
  const short = language.replace(/[^A-Za-z0-9+#]/g, '').slice(0, 4).toUpperCase() || 'CODE';
  return { color: '#8b949e', short, text: '#ffffff', badgeBg: '#6e7681' };
}

function formatNumber(n) {
  if (n >= 1000) return `${(n / 1000).toFixed(n >= 10000 ? 0 : 1)}k`;
  return String(n);
}

async function fetchJson(url, token) {
  const headers = {
    'User-Agent': 'project-map-readme-generator',
    Accept: 'application/vnd.github+json',
  };
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(url, { headers });
  if (!res.ok) {
    throw new Error(`GitHub API ${res.status} for ${url}: ${await res.text()}`);
  }
  return res.json();
}

async function fetchAvatarDataUri(avatarUrl) {
  if (!avatarUrl) return null;
  try {
    const sep = avatarUrl.includes('?') ? '&' : '?';
    const res = await fetch(`${avatarUrl}${sep}s=240`, {
      headers: { 'User-Agent': 'project-map-readme-generator' },
    });
    if (!res.ok) return null;
    const contentType = res.headers.get('content-type') || 'image/png';
    const buf = Buffer.from(await res.arrayBuffer());
    return `data:${contentType.split(';')[0]};base64,${buf.toString('base64')}`;
  } catch {
    return null;
  }
}

async function loadPreviewDataUri(repo, allowAutoFetch = true) {
  const previewDir = path.join(ROOT, 'assets', 'previews');
  const candidates = [
    { ext: 'jpg', mime: 'image/jpeg' },
    { ext: 'jpeg', mime: 'image/jpeg' },
    { ext: 'png', mime: 'image/png' },
    { ext: 'webp', mime: 'image/webp' },
  ];

  for (const c of candidates) {
    const filePath = path.join(previewDir, `${repo.name}.${c.ext}`);
    try {
      const buf = await fs.readFile(filePath);
      if (buf.length > 0) {
        return `data:${c.mime};base64,${buf.toString('base64')}`;
      }
    } catch {
      // Not present
    }
  }

  // Optional auto-capture fallback via Microlink if repo has a live homepage
  if (allowAutoFetch && repo.homepage) {
    try {
      const api = `https://api.microlink.io/?url=${encodeURIComponent(repo.homepage)}&screenshot=true&meta=false&viewport.width=880&viewport.height=522&waitForTimeout=3000`;
      const res = await fetch(api, { signal: AbortSignal.timeout(20000) });
      if (res.ok) {
        const json = await res.json();
        const shotUrl = json?.data?.screenshot?.url;
        if (shotUrl) {
          const imgRes = await fetch(shotUrl, { signal: AbortSignal.timeout(15000) });
          if (imgRes.ok) {
            const mime = (imgRes.headers.get('content-type') || 'image/png').split(';')[0];
            const buf = Buffer.from(await imgRes.arrayBuffer());
            await fs.mkdir(previewDir, { recursive: true });
            const ext = mime.includes('jpeg') ? 'jpg' : 'png';
            await fs.writeFile(path.join(previewDir, `${repo.name}.${ext}`), buf);
            return `data:${mime};base64,${buf.toString('base64')}`;
          }
        }
      }
    } catch {
      // Fall through to vector fallback card
    }
  }
  return null;
}

async function fetchContributionsGraphQL(username, token) {
  const query = `
    query($login: String!) {
      user(login: $login) {
        contributionsCollection {
          contributionCalendar {
            totalContributions
            weeks {
              contributionDays {
                date
                contributionCount
                contributionLevel
              }
            }
          }
        }
      }
    }
  `;
  const res = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: {
      'User-Agent': 'project-map-readme-generator',
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ query, variables: { login: username } }),
  });
  if (!res.ok) return null;
  const payload = await res.json();
  const cal = payload?.data?.user?.contributionsCollection?.contributionCalendar;
  if (!cal) return null;

  const levelMap = {
    NONE: 0,
    FIRST_QUARTILE: 1,
    SECOND_QUARTILE: 2,
    THIRD_QUARTILE: 3,
    FOURTH_QUARTILE: 4,
  };
  const days = [];
  for (const w of cal.weeks || []) {
    for (const d of w.contributionDays || []) {
      days.push({
        date: d.date,
        count: d.contributionCount || 0,
        level: levelMap[d.contributionLevel] ?? 0,
      });
    }
  }
  return {
    totalYear: cal.totalContributions || days.reduce((s, d) => s + d.count, 0),
    days: days.sort((a, b) => a.date.localeCompare(b.date)),
  };
}

async function fetchContributionsPublic(username) {
  const res = await fetch(`https://github.com/users/${encodeURIComponent(username)}/contributions`, {
    headers: { 'User-Agent': 'project-map-readme-generator' },
  });
  if (!res.ok) {
    throw new Error(`Contributions page HTTP ${res.status}`);
  }
  const html = await res.text();

  const totalMatch = html.match(/([\d,]+)\s+contributions?\s+in\s+the\s+last\s+year/i);
  const totalYear = totalMatch ? Number(totalMatch[1].replace(/,/g, '')) : 0;

  const tooltipCounts = new Map();
  const tipRe = /<tool-tip[^>]*for="([^"]+)"[^>]*>([\s\S]*?)<\/tool-tip>/g;
  let m;
  while ((m = tipRe.exec(html)) !== null) {
    const id = m[1];
    const txt = m[2].replace(/<[^>]+>/g, '').trim();
    const numMatch = txt.match(/^(\d+)\s+contribution/i);
    tooltipCounts.set(id, numMatch ? Number(numMatch[1]) : 0);
  }

  const days = [];
  const tdRe = /<td[^>]*data-date="(\d{4}-\d{2}-\d{2})"[^>]*>/g;
  while ((m = tdRe.exec(html)) !== null) {
    const tag = m[0];
    const date = m[1];
    const levelMatch = tag.match(/data-level="(\d)"/);
    const idMatch = tag.match(/id="([^"]+)"/);
    const level = levelMatch ? Number(levelMatch[1]) : 0;
    const count = idMatch && tooltipCounts.has(idMatch[1]) ? tooltipCounts.get(idMatch[1]) : (level > 0 ? level : 0);
    days.push({ date, count, level });
  }

  days.sort((a, b) => a.date.localeCompare(b.date));
  const computedTotal = totalYear || days.reduce((s, d) => s + d.count, 0);
  return { totalYear: computedTotal, days };
}

async function fetchContributions(username, token) {
  if (token) {
    try {
      const gql = await fetchContributionsGraphQL(username, token);
      if (gql && gql.days.length > 0) return gql;
    } catch {
      // Fallback to public HTML endpoint
    }
  }
  return fetchContributionsPublic(username);
}

function computeContributionStats(contrib) {
  const days = contrib.days || [];
  let longestStreak = 0;
  let running = 0;
  for (const d of days) {
    if (d.count > 0 || d.level > 0) {
      running += 1;
      if (running > longestStreak) longestStreak = running;
    } else {
      running = 0;
    }
  }

  let currentStreak = 0;
  let idx = days.length - 1;
  if (idx >= 0 && days[idx].count === 0 && days[idx].level === 0) {
    idx -= 1;
  }
  while (idx >= 0 && (days[idx].count > 0 || days[idx].level > 0)) {
    currentStreak += 1;
    idx -= 1;
  }

  const lastDays = days.slice(-182);
  const weeks = [];
  let currentWeek = [];
  for (const d of lastDays) {
    const dow = new Date(`${d.date}T00:00:00Z`).getUTCDay();
    if (weeks.length === 0 && currentWeek.length === 0 && dow > 0) {
      for (let pad = 0; pad < dow; pad += 1) currentWeek.push(null);
    }
    currentWeek.push(d);
    if (currentWeek.length === 7) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
  }
  if (currentWeek.length > 0) {
    while (currentWeek.length < 7) currentWeek.push(null);
    weeks.push(currentWeek);
  }
  const trimmedWeeks = weeks.slice(-26);
  const activeDays26w = lastDays.filter((d) => d.count > 0 || d.level > 0).length;

  return {
    totalYear: contrib.totalYear || 0,
    currentStreak,
    longestStreak,
    activeDays26w,
    weeks: trimmedWeeks,
  };
}

function scoreRepo(repo, featuredSet) {
  const now = Date.now();
  const pushed = new Date(repo.pushed_at || repo.updated_at || 0).getTime();
  const ageDays = Math.max(1, (now - pushed) / (1000 * 60 * 60 * 24));
  const recencyBoost = Math.max(0, 40 - Math.log2(ageDays) * 4);
  const featuredBoost = featuredSet.has(repo.name.toLowerCase()) ? 60 : 0;
  const homepageBoost = repo.homepage ? 20 : 0;
  const descBoost = repo.description ? 10 : 0;
  const starBoost = (repo.stargazers_count || 0) * 12 + (repo.forks_count || 0) * 5;
  return featuredBoost + starBoost + homepageBoost + descBoost + recencyBoost;
}

function computeGraphLayout(repos, featuredSet) {
  const W = 900;
  const H = 540;
  const cx = 450;
  const cy = 310;
  const avatarR = 36;

  if (repos.length === 0) return { width: W, height: H, cx, cy, avatarR, nodes: [], edges: [], totalStars: 0 };

  const totalStars = repos.reduce((s, r) => s + (r.stargazers_count || 0), 0);
  const maxStars = Math.max(1, ...repos.map((r) => r.stargazers_count || 0));
  const scores = repos.map((r) => scoreRepo(r, featuredSet));
  const minScore = Math.min(...scores);
  const maxScore = Math.max(...scores, minScore + 1);

  const langOrder = [];
  for (const r of repos) {
    const l = r.language || 'Unknown';
    if (!langOrder.includes(l)) langOrder.push(l);
  }

  const enriched = repos.map((repo, idx) => {
    const sc = scores[idx];
    const normScore = (sc - minScore) / (maxScore - minScore);
    const isFeatured = featuredSet.has(repo.name.toLowerCase());
    let radius;
    if (totalStars > 0) {
      const starWeight = Math.log1p(repo.stargazers_count || 0) / Math.log1p(maxStars);
      radius = Math.round(21 + starWeight * 12 + (isFeatured ? 2 : 0));
    } else {
      radius = Math.round(20 + normScore * 10);
    }
    return {
      repo,
      isFeatured,
      score: sc,
      radius,
      lang: repo.language || 'Unknown',
      langIdx: langOrder.indexOf(repo.language || 'Unknown'),
    };
  });

  const innerCount = Math.min(enriched.length, Math.max(4, Math.ceil(enriched.length * 0.45)));
  const sortedByWeight = [...enriched].sort((a, b) => b.score - a.score);
  const innerSet = new Set(sortedByWeight.slice(0, innerCount).map((n) => n.repo.name));

  const innerNodes = enriched
    .filter((n) => innerSet.has(n.repo.name))
    .sort((a, b) => a.langIdx - b.langIdx || b.score - a.score);
  const outerNodes = enriched
    .filter((n) => !innerSet.has(n.repo.name))
    .sort((a, b) => a.langIdx - b.langIdx || b.score - a.score);

  const nodes = [];
  const placeRing = (list, rx, ry, angleOffset) => {
    const count = list.length;
    list.forEach((item, i) => {
      const angle = angleOffset + (i / Math.max(1, count)) * Math.PI * 2;
      const wobble = 1 + Math.sin(i * 2.3 + angleOffset) * 0.08;
      nodes.push({
        ...item,
        x: cx + Math.cos(angle) * rx * wobble,
        y: cy + Math.sin(angle) * ry * wobble,
        targetRx: rx,
        targetRy: ry,
        ring: rx < 200 ? 'inner' : 'outer',
      });
    });
  };

  if (outerNodes.length === 0) {
    placeRing(innerNodes, 215, 132, -Math.PI / 2.6);
  } else {
    placeRing(innerNodes, 155, 108, -Math.PI / 3);
    placeRing(outerNodes, 305, 155, -Math.PI / 6);
  }

  const padLeft = 94;
  const padRight = W - 94;
  const padTop = 146;
  const padBottom = H - 62;

  for (let iter = 0; iter < 220; iter += 1) {
    for (let i = 0; i < nodes.length; i += 1) {
      for (let j = i + 1; j < nodes.length; j += 1) {
        const a = nodes[i];
        const b = nodes[j];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const minDistX = a.radius + b.radius + 64;
        const minDistY = a.radius + b.radius + 46;
        const nx = dx / minDistX;
        const ny = dy / minDistY;
        const dist = Math.hypot(nx, ny) || 0.001;
        if (dist < 1) {
          const push = (1 - dist) * 0.45;
          const fx = (nx / dist) * push * minDistX * 0.35;
          const fy = (ny / dist) * push * minDistY * 0.35;
          a.x -= fx;
          a.y -= fy;
          b.x += fx;
          b.y += fy;
        }
      }
    }

    for (const n of nodes) {
      const dx = n.x - cx;
      const dy = n.y - cy;
      const dist = Math.hypot(dx, dy) || 0.001;
      const minCenter = avatarR + n.radius + 54;
      if (dist < minCenter) {
        const push = (minCenter - dist) * 0.5;
        n.x += (dx / dist) * push;
        n.y += (dy / dist) * push;
      }

      const angle = Math.atan2(dy / n.targetRy, dx / n.targetRx);
      const tx = cx + Math.cos(angle) * n.targetRx;
      const ty = cy + Math.sin(angle) * n.targetRy;
      n.x += (tx - n.x) * 0.04;
      n.y += (ty - n.y) * 0.04;

      n.x = Math.max(padLeft, Math.min(padRight, n.x));
      n.y = Math.max(padTop, Math.min(padBottom, n.y));
    }
  }

  const edgeSet = new Set();
  const edges = [];

  for (let i = 0; i < nodes.length; i += 1) {
    const a = nodes[i];
    const candidates = [];
    for (let j = 0; j < nodes.length; j += 1) {
      if (i === j) continue;
      const b = nodes[j];
      const sameLang = a.lang !== 'Unknown' && a.lang === b.lang;
      const aTags = new Set((a.repo.topics || []).map((t) => t.toLowerCase()));
      const bTags = new Set((b.repo.topics || []).map((t) => t.toLowerCase()));
      let sharedTopics = 0;
      for (const t of aTags) if (bTags.has(t)) sharedTopics += 1;

      if (sameLang || sharedTopics > 0) {
        const dist = Math.hypot(b.x - a.x, b.y - a.y);
        candidates.push({ j, dist, sameLang, color: sameLang ? getLangMeta(a.lang).color : null });
      }
    }
    candidates.sort((u, v) => u.dist - v.dist);
    for (const c of candidates.slice(0, 2)) {
      const key = i < c.j ? `${i}-${c.j}` : `${c.j}-${i}`;
      if (!edgeSet.has(key)) {
        edgeSet.add(key);
        edges.push({
          from: nodes[i],
          to: nodes[c.j],
          color: c.color,
          sameLang: c.sameLang,
        });
      }
    }
  }

  return { width: W, height: H, cx, cy, avatarR, nodes, edges, totalStars };
}

function quadBezierPoint(x1, y1, qx, qy, x2, y2, t = 0.5) {
  const mt = 1 - t;
  return {
    x: mt * mt * x1 + 2 * mt * t * qx + t * t * x2,
    y: mt * mt * y1 + 2 * mt * t * qy + t * t * y2,
  };
}

function renderCurvedEdge(x1, y1, x2, y2, cx, cy, bend = 0.14) {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const qx = mx + (mx - cx) * bend;
  const qy = my + (my - cy) * bend;
  const mid = quadBezierPoint(x1, y1, qx, qy, x2, y2, 0.5);
  return {
    d: `M ${x1.toFixed(1)} ${y1.toFixed(1)} Q ${qx.toFixed(1)} ${qy.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`,
    mid,
  };
}

function renderCompassRose(cx, cy, r, theme) {
  const needleH = r * 0.62;
  const needleW = r * 0.22;
  return `
  <g>
    <text x="${cx}" y="${cy - r - 6}" text-anchor="middle" font-family="${FONT_MONO}" font-size="9.5" font-weight="700" fill="${theme.atlasSub}">N</text>
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="${theme.atlasBg}" stroke="${theme.atlasMuted}" stroke-width="1"/>
    <circle cx="${cx}" cy="${cy}" r="${(r * 0.82).toFixed(1)}" fill="none" stroke="${theme.atlasDash}" stroke-width="0.6"/>
    <g transform="translate(${cx}, ${cy})">
      <g class="compass-needle">
        <polygon points="0,${(-needleH).toFixed(1)} ${needleW.toFixed(1)},0 0,0" fill="${theme.atlasCrimson}"/>
        <polygon points="0,${(-needleH).toFixed(1)} ${(-needleW).toFixed(1)},0 0,0" fill="#d64d3e"/>
        <polygon points="0,${needleH.toFixed(1)} ${needleW.toFixed(1)},0 0,0" fill="${theme.atlasCrimson}" opacity="0.72"/>
        <polygon points="0,${needleH.toFixed(1)} ${(-needleW).toFixed(1)},0 0,0" fill="${theme.atlasCrimson}" opacity="0.52"/>
        <circle cx="0" cy="0" r="2" fill="${theme.atlasBg}"/>
      </g>
    </g>
  </g>`;
}

function renderAtlasBackdrop(W, H, theme, idPrefix) {
  return `
  <defs>
    <pattern id="${idPrefix}-grid" width="36" height="36" patternUnits="userSpaceOnUse">
      <path d="M 36 0 L 0 0 0 36" fill="none" stroke="${theme.atlasGrid}" stroke-width="1"/>
    </pattern>
    <clipPath id="${idPrefix}-clip">
      <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="16"/>
    </clipPath>
  </defs>
  <g clip-path="url(#${idPrefix}-clip)">
    <rect x="0" y="0" width="${W}" height="${H}" fill="${theme.atlasBg}"/>
    <rect x="0" y="0" width="${W}" height="${H}" fill="url(#${idPrefix}-grid)"/>
  </g>
  <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="16" fill="none" stroke="${theme.atlasBorder}" stroke-width="1"/>
  <rect x="7.5" y="7.5" width="${W - 15}" height="${H - 15}" rx="11" fill="none" stroke="${theme.atlasDash}" stroke-width="1" stroke-dasharray="4 4"/>`;
}

function renderProjectMapSvg(theme, config, user, layout, avatarDataUri) {
  const { width: W, height: H, cx, cy, avatarR, nodes, edges } = layout;

  const subtitle = config.mapSubtitle || 'Size is stars & impact. Lines join projects that share a language or topics.';
  const counterLabel = `${nodes.length} repos mapped`;
  const counterW = Math.ceil(approxTextWidth(counterLabel, 11, true)) + 36;
  const counterX = W - 28 - counterW;

  const dots = [];
  for (let gx = 40; gx <= W - 40; gx += 28) {
    for (let gy = 114; gy <= H - 30; gy += 28) {
      const distRatio = Math.hypot((gx - cx) / 420, (gy - cy) / 220);
      if (distRatio < 1.05) {
        const op = Math.max(0.08, (1 - distRatio) * 0.42).toFixed(2);
        dots.push(`<circle cx="${gx}" cy="${gy}" r="1" fill="${theme.dotGrid}" opacity="${op}"/>`);
      }
    }
  }

  const spokesSvg = nodes
    .map((n, i) => {
      const op = n.ring === 'inner' ? (theme.mode === 'dark' ? '0.32' : '0.28') : (theme.mode === 'dark' ? '0.16' : '0.18');
      const delay = (0.1 + i * 0.06).toFixed(2);
      const { d } = renderCurvedEdge(cx, cy, n.x, n.y, cx, cy - 40, 0.05);
      const pulseDur = (3.8 + (i % 4) * 0.9).toFixed(1);
      const pulseBegin = (1.1 + i * 0.45).toFixed(2);
      const spokeParticle =
        n.ring === 'inner'
          ? `
    <circle r="2.1" fill="${theme.accentBlue}" opacity="0">
      <animateMotion dur="${pulseDur}s" begin="${pulseBegin}s" repeatCount="indefinite" path="${d}"/>
      <animate attributeName="opacity" values="0;0.75;0.75;0" keyTimes="0;0.15;0.85;1" dur="${pulseDur}s" begin="${pulseBegin}s" repeatCount="indefinite"/>
    </circle>`
          : '';
      return `<path class="draw" style="animation-delay:${delay}s" pathLength="1" d="${d}" fill="none" stroke="${theme.spokeColor}" stroke-width="1.2" opacity="${op}"/>${spokeParticle}`;
    })
    .join('\n    ');

  const edgesSvg = edges
    .map((e, i) => {
      const stroke = e.color || theme.accentBlue;
      const op = theme.mode === 'dark' ? '0.42' : '0.38';
      const delay = (0.45 + i * 0.08).toFixed(2);
      const dur = (3.2 + (i % 5) * 0.75).toFixed(1);
      const begin = (1.2 + i * 0.35).toFixed(2);
      const { d } = renderCurvedEdge(e.from.x, e.from.y, e.to.x, e.to.y, cx, cy, 0.14);
      return `<path class="draw" style="animation-delay:${delay}s" pathLength="1" d="${d}" fill="none" stroke="${stroke}" stroke-width="1.45" opacity="${op}"/>
    <g>
      <circle r="5.5" fill="${stroke}" opacity="0">
        <animateMotion dur="${dur}s" begin="${begin}s" repeatCount="indefinite" path="${d}"/>
        <animate attributeName="opacity" values="0;0.28;0.28;0" keyTimes="0;0.12;0.88;1" dur="${dur}s" begin="${begin}s" repeatCount="indefinite"/>
      </circle>
      <circle r="2.6" fill="${stroke}" opacity="0">
        <animateMotion dur="${dur}s" begin="${begin}s" repeatCount="indefinite" path="${d}"/>
        <animate attributeName="opacity" values="0;0.95;0.95;0" keyTimes="0;0.12;0.88;1" dur="${dur}s" begin="${begin}s" repeatCount="indefinite"/>
      </circle>
    </g>`;
    })
    .join('\n    ');

  const nodesSvg = nodes
    .map((n, i) => {
      const meta = getLangMeta(n.lang);
      const r = n.radius;
      const x = n.x.toFixed(1);
      const y = n.y.toFixed(1);
      const badgeSize = Math.round(r * 1.12);
      const fontSize = meta.short.length <= 2 ? Math.round(r * 0.56) : Math.round(r * 0.41);
      const labelName = truncate(n.repo.name, 20);
      const subText =
        n.repo.stargazers_count > 0
          ? `★ ${formatNumber(n.repo.stargazers_count)}`
          : n.repo.homepage
            ? `● Live · ${new Date(n.repo.pushed_at).getUTCFullYear()}`
            : `★ 0`;
      const subColor = n.repo.stargazers_count > 0 ? theme.textSecondary : n.repo.homepage ? theme.accent : theme.textMuted;
      const popDelay = (0.18 + i * 0.07).toFixed(2);
      const breatheDelay = (i * 0.4).toFixed(2);

      return `
    <g transform="translate(${x}, ${y})">
      <g class="pop" style="animation-delay:${popDelay}s">
        <circle class="halo" style="animation-delay:${breatheDelay}s" cx="0" cy="0" r="${r + 6}" fill="${meta.color}"/>
        <circle cx="0" cy="0" r="${r}" fill="${meta.color}" stroke="${theme.bg}" stroke-width="2"/>
        <rect x="${(-badgeSize / 2).toFixed(1)}" y="${(-badgeSize / 2).toFixed(1)}" width="${badgeSize}" height="${badgeSize}" rx="${Math.round(badgeSize * 0.22)}" fill="${meta.badgeBg}" opacity="0.55"/>
        <text x="0" y="${(fontSize * 0.35).toFixed(1)}" text-anchor="middle" font-family="${FONT_SANS}" font-size="${fontSize}" font-weight="800" fill="${meta.text}" letter-spacing="-0.02em">${esc(meta.short)}</text>
        <text x="0" y="${(r + 16).toFixed(1)}" text-anchor="middle" font-family="${FONT_SANS}" font-size="11.5" font-weight="600" fill="${theme.text}">${esc(labelName)}</text>
        <text x="0" y="${(r + 29).toFixed(1)}" text-anchor="middle" font-family="${FONT_MONO}" font-size="9.5" fill="${subColor}">${esc(subText)}</text>
      </g>
    </g>`;
    })
    .join('');

  const initials = (config.displayName || user.name || user.login)
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() || '')
    .join('');

  const avatarContent = avatarDataUri
    ? `<image href="${avatarDataUri}" x="${cx - avatarR}" y="${cy - avatarR}" width="${avatarR * 2}" height="${avatarR * 2}" clip-path="url(#avatar-clip)" preserveAspectRatio="xMidYMid slice"/>`
    : `<circle cx="${cx}" cy="${cy}" r="${avatarR}" fill="${theme.surface}"/>
       <text x="${cx}" y="${cy + 7}" text-anchor="middle" font-family="${FONT_SANS}" font-size="22" font-weight="700" fill="${theme.text}">${esc(initials)}</text>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Project Map of ${esc(user.login)}">
  <style>
    .draw {
      stroke-dasharray: 1;
      stroke-dashoffset: 1;
      animation: draw-line 1.15s cubic-bezier(.22,.9,.35,1) forwards;
    }
    @keyframes draw-line {
      to { stroke-dashoffset: 0; }
    }
    .pop {
      transform: scale(0);
      animation: node-pop 0.65s cubic-bezier(.2,1.4,.4,1) forwards;
    }
    @keyframes node-pop {
      to { transform: scale(1); }
    }
    .halo {
      opacity: ${theme.mode === 'dark' ? '0.16' : '0.14'};
      animation: halo-breathe 3.6s ease-in-out infinite;
    }
    @keyframes halo-breathe {
      0%, 100% { opacity: ${theme.mode === 'dark' ? '0.13' : '0.11'}; }
      50% { opacity: ${theme.mode === 'dark' ? '0.26' : '0.22'}; }
    }
    .pulse-ring {
      transform-box: fill-box;
      transform-origin: center;
      animation: avatar-pulse 3.2s ease-out infinite;
    }
    .pulse-ring-2 {
      transform-box: fill-box;
      transform-origin: center;
      animation: avatar-pulse 3.2s ease-out 1.6s infinite;
    }
    @keyframes avatar-pulse {
      0% { transform: scale(0.95); opacity: 0.65; }
      100% { transform: scale(1.65); opacity: 0; }
    }
    .live-dot {
      animation: dot-blink 2.2s ease-in-out infinite;
    }
    @keyframes dot-blink {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.35; }
    }
    @media (prefers-reduced-motion: reduce) {
      .draw { stroke-dashoffset: 0; animation: none; }
      .pop { transform: scale(1); animation: none; }
      .halo, .pulse-ring, .pulse-ring-2, .live-dot { animation: none !important; }
    }
  </style>
  <defs>
    <linearGradient id="bg-grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${theme.bgGradStart}"/>
      <stop offset="100%" stop-color="${theme.bgGradEnd}"/>
    </linearGradient>
    <radialGradient id="center-glow" cx="50%" cy="56%" r="48%">
      <stop offset="0%" stop-color="${theme.avatarGlow}" stop-opacity="${theme.mode === 'dark' ? '0.13' : '0.07'}"/>
      <stop offset="100%" stop-color="${theme.avatarGlow}" stop-opacity="0"/>
    </radialGradient>
    <clipPath id="avatar-clip">
      <circle cx="${cx}" cy="${cy}" r="${avatarR}"/>
    </clipPath>
  </defs>

  <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="16" fill="url(#bg-grad)" stroke="${theme.border}"/>
  <rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="15" fill="url(#center-glow)"/>

  <g>${dots.join('')}</g>

  <circle class="live-dot" cx="34" cy="36" r="3.5" fill="${theme.accent}"/>
  <text x="46" y="40" font-family="${FONT_MONO}" font-size="11" font-weight="700" fill="${theme.accent}" letter-spacing="0.16em">PROJECT MAP</text>
  <text x="30" y="72" font-family="${FONT_SANS}" font-size="25" font-weight="750" fill="${theme.text}" letter-spacing="-0.02em">${esc(config.mapTitle)}</text>
  <text x="30" y="94" font-family="${FONT_SANS}" font-size="13" fill="${theme.textSecondary}">${esc(subtitle)}</text>

  <rect x="${counterX}" y="26" width="${counterW}" height="28" rx="14" fill="${theme.pillBg}" stroke="${theme.pillBorder}"/>
  <circle class="live-dot" cx="${counterX + 15}" cy="40" r="3.5" fill="${theme.accentBlue}"/>
  <text x="${counterX + 26}" y="44" font-family="${FONT_MONO}" font-size="11" font-weight="600" fill="${theme.pillText}">${esc(counterLabel)}</text>

  <g>
    ${spokesSvg}
    ${edgesSvg}
  </g>

  ${nodesSvg}

  <g>
    <circle class="pulse-ring" cx="${cx}" cy="${cy}" r="${avatarR + 4}" fill="none" stroke="${theme.avatarGlow}" stroke-width="1.5"/>
    <circle class="pulse-ring-2" cx="${cx}" cy="${cy}" r="${avatarR + 4}" fill="none" stroke="${theme.accent}" stroke-width="1.2"/>
    <circle cx="${cx}" cy="${cy}" r="${avatarR + 10}" fill="${theme.avatarGlow}" opacity="${theme.mode === 'dark' ? '0.14' : '0.10'}"/>
    <circle cx="${cx}" cy="${cy}" r="${avatarR + 4}" fill="${theme.bg}" stroke="${theme.avatarRing}" stroke-width="1.5"/>
    ${avatarContent}
    <circle cx="${cx}" cy="${cy}" r="${avatarR}" fill="none" stroke="${theme.border}" stroke-width="1.5"/>
  </g>

  <text x="${W - 26}" y="${H - 18}" text-anchor="end" font-family="${FONT_MONO}" font-size="10.5" fill="${theme.textMuted}">@${esc(user.login)} · live project map</text>
</svg>
`;
}

function renderLanguageLegendSvg(theme, repos) {
  const W = 900;
  const H = 48;
  const counts = new Map();
  for (const r of repos) {
    const lang = r.language || 'Unknown';
    counts.set(lang, (counts.get(lang) || 0) + 1);
  }
  const entries = [...counts.entries()].sort((a, b) => b[1] - a[1]);

  let lx = 6;
  const cy = 24;
  const items = entries.slice(0, 7).map(([lang, count]) => {
    const meta = getLangMeta(lang);
    const badgeSize = 20;
    const badgeFont = meta.short.length <= 2 ? 9.5 : 7;
    const labelW = Math.ceil(approxTextWidth(lang, 12.5, false));
    const countText = `·  ${count}`;
    const countW = Math.ceil(approxTextWidth(countText, 12, true));

    const el = `
  <g>
    <rect x="${lx}" y="${cy - badgeSize / 2}" width="${badgeSize}" height="${badgeSize}" rx="5" fill="${meta.color}"/>
    <text x="${lx + badgeSize / 2}" y="${cy + badgeFont * 0.36}" text-anchor="middle" font-family="${FONT_SANS}" font-size="${badgeFont}" font-weight="800" fill="${meta.text}">${esc(meta.short)}</text>
    <text x="${lx + badgeSize + 9}" y="${cy + 4.5}" font-family="${FONT_SANS}" font-size="12.5" font-weight="600" fill="${theme.text}">${esc(lang)}</text>
    <text x="${lx + badgeSize + 9 + labelW + 7}" y="${cy + 4.5}" font-family="${FONT_MONO}" font-size="12" fill="${theme.textMuted}">${esc(countText)}</text>
  </g>`;
    lx += badgeSize + 9 + labelW + 7 + countW + 28;
    return el;
  });

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Languages on the map">
  ${items.join('')}
</svg>
`;
}

function renderCartographerSvg(theme, config, user, repos, avatarDataUri) {
  const W = 900;
  const H = 216;
  const displayName = config.displayName || user.name || user.login;
  const bio =
    config.bio ||
    (user.bio ? user.bio.replace(/[\r\n]+/g, ' · ').trim() : 'Building thoughtful software on the web.');
  const bioLines = wrapText(bio, 64, 2);

  const totalStars = repos.reduce((s, r) => s + (r.stargazers_count || 0), 0);
  const followers = user.followers ?? 0;
  const publicRepos = user.public_repos ?? repos.length;
  const liveCount = repos.filter((r) => Boolean(r.homepage)).length;

  const statsLine = `${followers} followers   ·   ${publicRepos} repositories   ·   ★ ${formatNumber(totalStars)} stars   ·   ${liveCount} live demos`;

  const avatarCx = 768;
  const avatarCy = 114;
  const avatarR = 60;
  const initials = displayName
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() || '')
    .join('');

  const avatarEl = avatarDataUri
    ? `<image href="${avatarDataUri}" x="${avatarCx - avatarR}" y="${avatarCy - avatarR}" width="${avatarR * 2}" height="${avatarR * 2}" clip-path="url(#carto-avatar)" preserveAspectRatio="xMidYMid slice"/>`
    : `<circle cx="${avatarCx}" cy="${avatarCy}" r="${avatarR}" fill="${theme.atlasGrid}"/>
       <text x="${avatarCx}" y="${avatarCy + 9}" text-anchor="middle" font-family="${FONT_SANS}" font-size="26" font-weight="700" fill="${theme.atlasInk}">${esc(initials)}</text>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="About ${esc(displayName)}">
  <style>
    .compass-needle {
      animation: compass-sway 5.5s ease-in-out infinite;
    }
    @keyframes compass-sway {
      0%, 100% { transform: rotate(-6deg); }
      50% { transform: rotate(7deg); }
    }
    @media (prefers-reduced-motion: reduce) {
      .compass-needle { animation: none; }
    }
  </style>
  ${renderAtlasBackdrop(W, H, theme, 'carto')}
  <defs>
    <clipPath id="carto-avatar">
      <circle cx="${avatarCx}" cy="${avatarCy}" r="${avatarR}"/>
    </clipPath>
  </defs>

  <!-- Crimson diamond + THE CARTOGRAPHER eyebrow -->
  <polygon points="44,44 48.5,48.5 44,53 39.5,48.5" fill="${theme.atlasCrimson}"/>
  <text x="58" y="52.5" font-family="${FONT_MONO}" font-size="11" font-weight="700" fill="${theme.atlasCrimson}" letter-spacing="0.16em">THE CARTOGRAPHER</text>

  <!-- Name -->
  <text x="40" y="96" font-family="${FONT_SANS}" font-size="31" font-weight="800" fill="${theme.atlasInk}" letter-spacing="-0.025em">${esc(displayName)}</text>

  <!-- Bio -->
  ${bioLines
    .map(
      (line, i) =>
        `<text x="40" y="${126 + i * 21}" font-family="${FONT_SANS}" font-size="14" fill="${theme.atlasSub}">${esc(line)}</text>`
    )
    .join('\n  ')}

  <!-- Stats footer -->
  <text x="40" y="182" font-family="${FONT_MONO}" font-size="11.5" font-weight="500" fill="${theme.atlasMuted}">${esc(statsLine)}</text>

  <!-- Circular crimson-ringed portrait -->
  <circle cx="${avatarCx}" cy="${avatarCy}" r="${avatarR + 3}" fill="${theme.atlasBg}" stroke="${theme.atlasCrimson}" stroke-width="2.5"/>
  ${avatarEl}

  <!-- Mini compass perched top-right of portrait -->
  ${renderCompassRose(820, 48, 17, theme)}
</svg>
`;
}

function renderProjectCardSvg(theme, repo, index, previewDataUri) {
  const W = 442;
  const H = 314;
  const previewH = 256;
  const meta = getLangMeta(repo.language);
  const badgeFont = meta.short.length <= 2 ? 10 : 7.5;
  const starCount = formatNumber(repo.stargazers_count || 0);

  let topArea;
  if (previewDataUri) {
    topArea = `
    <image href="${previewDataUri}" x="1" y="1" width="${W - 2}" height="${previewH}" preserveAspectRatio="xMidYMin slice"/>
    <rect x="1" y="${previewH - 1}" width="${W - 2}" height="1" fill="${theme.borderSubtle}"/>`;
  } else {
    const desc = repo._description || repo.description || 'Open-source repository built and maintained on GitHub.';
    const descLines = wrapText(desc, 44, 3);
    topArea = `
    <rect x="0" y="0" width="${W}" height="${previewH}" fill="${theme.bg}"/>
    <rect x="0" y="0" width="${W}" height="3" fill="${meta.color}"/>
    <text x="28" y="88" font-family="${FONT_SANS}" font-size="26" font-weight="800" fill="${theme.text}" letter-spacing="-0.02em">${esc(truncate(repo.name, 22))}</text>
    ${descLines
      .map(
        (line, i) =>
          `<text x="28" y="${124 + i * 21}" font-family="${FONT_SANS}" font-size="13.5" fill="${theme.textSecondary}">${esc(line)}</text>`
      )
      .join('\n    ')}
    <rect x="0" y="${previewH - 1}" width="${W}" height="1" fill="${theme.borderSubtle}"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(repo.name)} preview card">
  <defs>
    <clipPath id="card-clip-${index}">
      <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="14"/>
    </clipPath>
  </defs>

  <g clip-path="url(#card-clip-${index})">
    <rect x="0" y="0" width="${W}" height="${H}" fill="${theme.cardFooter}"/>
    ${topArea}

    <!-- Footer bar -->
    <rect x="0" y="${previewH}" width="${W}" height="${H - previewH}" fill="${theme.cardFooter}"/>
    <rect x="18" y="${previewH + 17}" width="24" height="24" rx="6" fill="${meta.color}"/>
    <text x="30" y="${previewH + 29 + badgeFont * 0.36}" text-anchor="middle" font-family="${FONT_SANS}" font-size="${badgeFont}" font-weight="800" fill="${meta.text}">${esc(meta.short)}</text>
    <text x="52" y="${previewH + 34}" font-family="${FONT_SANS}" font-size="14.5" font-weight="700" fill="${theme.text}">${esc(truncate(repo.name, 27))}</text>

    <!-- Star count right -->
    <path d="M ${W - 46} ${previewH + 23.5} l 1.7 3.4 3.8 0.5 -2.7 2.7 0.6 3.7 -3.4 -1.8 -3.4 1.8 0.6 -3.7 -2.7 -2.7 3.8 -0.5 z" fill="none" stroke="${theme.textMuted}" stroke-width="1.2" stroke-linejoin="round"/>
    <text x="${W - 34}" y="${previewH + 33.5}" font-family="${FONT_MONO}" font-size="12" fill="${theme.textSecondary}">${esc(starCount)}</text>
  </g>

  <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="14" fill="none" stroke="${theme.border}" stroke-width="1"/>
</svg>
`;
}

function renderExpeditionLogSvg(theme, stats) {
  const W = 900;
  const H = 228;
  const weeks = stats.weeks || [];

  const gridX = 40;
  const gridY = 82;
  const cell = 13.5;
  const gap = 3.5;
  const step = cell + gap;

  const cells = [];
  weeks.forEach((week, wi) => {
    week.forEach((day, di) => {
      if (!day) return;
      const x = (gridX + wi * step).toFixed(1);
      const y = (gridY + di * step).toFixed(1);
      const lvl = Math.max(0, Math.min(4, day.level || 0));
      const fill = theme.atlasHeat[lvl];
      cells.push(`<rect x="${x}" y="${y}" width="${cell}" height="${cell}" rx="3" fill="${fill}"/>`);
    });
  });

  const statX = 562;
  const rightStats = [
    { label: 'DAYS TRAVELLING', value: `${stats.currentStreak} ${stats.currentStreak === 1 ? 'day' : 'days'}` },
    { label: 'LONGEST JOURNEY', value: `${stats.longestStreak} ${stats.longestStreak === 1 ? 'day' : 'days'}` },
    { label: 'STEPS THIS YEAR', value: `${stats.totalYear.toLocaleString('en-US')}` },
  ];

  const rightRows = rightStats
    .map((row, idx) => {
      const ry = 76 + idx * 49;
      return `
    <text x="${statX}" y="${ry}" font-family="${FONT_MONO}" font-size="10.5" font-weight="600" fill="${theme.atlasMuted}" letter-spacing="0.12em">${esc(row.label)}</text>
    <text x="${statX}" y="${ry + 24}" font-family="${FONT_SANS}" font-size="22" font-weight="800" fill="${theme.atlasInk}" letter-spacing="-0.02em">${esc(row.value)}</text>`;
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Expedition Log: 26 weeks of contributions">
  <style>
    .compass-needle {
      animation: compass-sway 6s ease-in-out infinite;
    }
    @keyframes compass-sway {
      0%, 100% { transform: rotate(-7deg); }
      50% { transform: rotate(6deg); }
    }
    @media (prefers-reduced-motion: reduce) {
      .compass-needle { animation: none; }
    }
  </style>
  ${renderAtlasBackdrop(W, H, theme, 'exp')}

  <!-- Eyebrow -->
  <polygon points="44,44 48.5,48.5 44,53 39.5,48.5" fill="${theme.atlasCrimson}"/>
  <text x="58" y="52.5" font-family="${FONT_MONO}" font-size="11" font-weight="700" fill="${theme.atlasCrimson}" letter-spacing="0.16em">EXPEDITION LOG · 26 WEEKS</text>

  <!-- Compass top-right -->
  ${renderCompassRose(834, 62, 22, theme)}

  <!-- 26-week heatmap -->
  ${cells.join('\n  ')}

  <!-- Right stats -->
  ${rightRows}
</svg>
`;
}

function pictureTag(darkPath, lightPath, alt, width = '100%') {
  return `<picture>
    <source media="(prefers-color-scheme: dark)" srcset="${darkPath}">
    <source media="(prefers-color-scheme: light)" srcset="${lightPath}">
    <img alt="${esc(alt)}" src="${darkPath}" width="${width}">
  </picture>`;
}

function renderReadmeMd(config, user, featuredRepos) {
  const displayName = config.displayName || user.name || user.login;
  const linkRow = (config.links || [])
    .map((l) => `<a href="${l.url}">${l.label}</a>`)
    .join(' &nbsp;&middot;&nbsp; ');

  const cardRows = [];
  for (let i = 0; i < featuredRepos.length; i += 2) {
    const left = featuredRepos[i];
    const right = featuredRepos[i + 1];
    const leftHtml = `<a href="${left.html_url}">
    ${pictureTag(`./assets/dark/card-${i}.svg`, `./assets/light/card-${i}.svg`, `${left.name}: ${left._description || left.description || ''}`, '48.5%')}
  </a>`;
    const rightHtml = right
      ? `&nbsp;
  <a href="${right.html_url}">
    ${pictureTag(`./assets/dark/card-${i + 1}.svg`, `./assets/light/card-${i + 1}.svg`, `${right.name}: ${right._description || right.description || ''}`, '48.5%')}
  </a>`
      : '';
    cardRows.push(`<p align="center">\n  ${leftHtml}\n  ${rightHtml}\n</p>`);
  }

  return `<p align="center">
  ${pictureTag('./assets/dark/project-map.svg', './assets/light/project-map.svg', `Project Map of ${displayName}'s repositories`)}
</p>

<p align="center">
  ${pictureTag('./assets/dark/language-legend.svg', './assets/light/language-legend.svg', 'Languages on the map')}
</p>

<p>
  ${linkRow}
</p>

<p align="center">
  ${pictureTag('./assets/dark/about.svg', './assets/light/about.svg', `The Cartographer — About ${displayName}`)}
</p>

### Up close

${cardRows.join('\n\n')}

<p align="center">
  ${pictureTag('./assets/dark/activity.svg', './assets/light/activity.svg', 'Expedition Log: last 26 weeks of contributions and streak')}
</p>

<p>
  <sub>Project Map &middot; drawn live from my public repositories &middot; auto-updated daily via GitHub Actions</sub>
</p>
`;
}

function renderPreviewHtml(config, featuredRepos) {
  const linkHtml = (config.links || [])
    .map((l) => `<a href="${l.url}" target="_blank" rel="noreferrer">${esc(l.label)}</a>`)
    .join(' &middot; ');

  const cards = (mode) =>
    featuredRepos
      .map(
        (r, i) =>
          `<a href="${r.html_url}" target="_blank" rel="noreferrer"><img src="./assets/${mode}/card-${i}.svg" alt="${esc(r.name)}"/></a>`
      )
      .join('\n        ');

  const panel = (mode, label) => `
    <section class="panel ${mode}">
      <div class="badge">${label}</div>
      <img class="full" src="./assets/${mode}/project-map.svg" alt="Project Map (${mode})"/>
      <img class="full" src="./assets/${mode}/language-legend.svg" alt="Language Legend (${mode})"/>
      <div class="links">${linkHtml}</div>
      <img class="full" src="./assets/${mode}/about.svg" alt="The Cartographer (${mode})"/>
      <h3>Up close</h3>
      <div class="grid">
        ${cards(mode)}
      </div>
      <img class="full" src="./assets/${mode}/activity.svg" alt="Expedition Log (${mode})"/>
      <div class="footer">Project Map &middot; drawn live from my public repositories &middot; auto-updated daily via GitHub Actions</div>
    </section>`;

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8"/>
  <meta name="viewport" content="width=device-width,initial-scale=1"/>
  <title>${esc(config.username)} — Project Map README Preview</title>
  <style>
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif;
      background: #010409;
      color: #e6edf3;
      padding: 24px;
    }
    .toolbar {
      max-width: 920px;
      margin: 0 auto 20px;
      display: flex;
      gap: 10px;
      align-items: center;
      justify-content: space-between;
    }
    .toolbar button {
      background: #21262d;
      color: #e6edf3;
      border: 1px solid #30363d;
      border-radius: 8px;
      padding: 8px 14px;
      cursor: pointer;
      font-weight: 600;
    }
    .toolbar button.active { background: #238636; border-color: #2ea043; }
    .panel {
      max-width: 920px;
      margin: 0 auto 36px;
      padding: 28px;
      border-radius: 16px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .panel.dark { background: #0d1117; border: 1px solid #30363d; color: #e6edf3; }
    .panel.light { background: #ffffff; border: 1px solid #d0d7de; color: #1f2328; }
    .badge {
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 11px;
      text-transform: uppercase;
      letter-spacing: 0.12em;
      opacity: 0.65;
    }
    .links { font-size: 14px; margin: 2px 0 6px; }
    .panel.dark .links a { color: #58a6ff; text-decoration: none; }
    .panel.light .links a { color: #0969da; text-decoration: none; }
    h3 { margin: 10px 0 2px; font-size: 20px; font-weight: 700; }
    img.full { width: 100%; height: auto; display: block; }
    .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
    .grid img { width: 100%; height: auto; display: block; }
    .footer { font-size: 12px; opacity: 0.65; margin-top: 6px; }
    .hidden { display: none !important; }
  </style>
</head>
<body>
  <div class="toolbar">
    <strong>@${esc(config.username)} / README.md — Local Preview</strong>
    <div>
      <button id="btn-both" class="active" onclick="setMode('both')">Both</button>
      <button id="btn-dark" onclick="setMode('dark')">Dark</button>
      <button id="btn-light" onclick="setMode('light')">Light</button>
    </div>
  </div>
  ${panel('dark', 'GitHub Dark Mode Preview')}
  ${panel('light', 'GitHub Light Mode Preview')}
  <script>
    function setMode(m) {
      document.querySelectorAll('.toolbar button').forEach(b => b.classList.remove('active'));
      document.getElementById('btn-' + m).classList.add('active');
      document.querySelector('.panel.dark').classList.toggle('hidden', m === 'light');
      document.querySelector('.panel.light').classList.toggle('hidden', m === 'dark');
    }
  </script>
</body>
</html>
`;
}

async function main() {
  const configPath = path.join(ROOT, 'profile.config.json');
  const config = JSON.parse(await fs.readFile(configPath, 'utf8'));
  const username = config.username;
  const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN || '';

  console.log(`Fetching GitHub profile & repositories for @${username}...`);
  const [user, rawRepos, contrib] = await Promise.all([
    fetchJson(`https://api.github.com/users/${encodeURIComponent(username)}`, token),
    fetchJson(`https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100&sort=updated`, token),
    fetchContributions(username, token),
  ]);

  const avatarDataUri = await fetchAvatarDataUri(user.avatar_url);
  const excludeSet = new Set((config.excludeRepos || []).map((n) => n.toLowerCase()));
  const overrides = config.repoOverrides || {};

  const publicRepos = rawRepos
    .filter((r) => !r.fork && !r.archived && !excludeSet.has(r.name.toLowerCase()))
    .map((r) => {
      const ov = overrides[r.name] || {};
      return {
        ...r,
        _description: ov.description || r.description || '',
      };
    });

  const featuredOrder = (config.featuredRepos || []).map((n) => n.toLowerCase());
  const featuredSet = new Set(featuredOrder);

  const featuredRepos = [];
  for (const name of featuredOrder) {
    const found = publicRepos.find((r) => r.name.toLowerCase() === name);
    if (found) featuredRepos.push(found);
  }
  const remainingScored = publicRepos
    .filter((r) => !featuredRepos.some((f) => f.name === r.name))
    .sort((a, b) => scoreRepo(b, featuredSet) - scoreRepo(a, featuredSet));
  while (featuredRepos.length < 4 && remainingScored.length > 0) {
    featuredRepos.push(remainingScored.shift());
  }

  const previewUris = await Promise.all(
    featuredRepos.map((repo) => loadPreviewDataUri(repo, config.autoFetchMissingPreviews !== false))
  );

  const mapRepos = [...publicRepos]
    .sort((a, b) => scoreRepo(b, featuredSet) - scoreRepo(a, featuredSet))
    .slice(0, config.maxMapRepos || 16);

  const layout = computeGraphLayout(mapRepos, featuredSet);
  const contribStats = computeContributionStats(contrib);

  await fs.mkdir(path.join(ROOT, 'assets', 'dark'), { recursive: true });
  await fs.mkdir(path.join(ROOT, 'assets', 'light'), { recursive: true });

  for (const mode of ['dark', 'light']) {
    const theme = THEMES[mode];
    const dir = path.join(ROOT, 'assets', mode);

    await fs.writeFile(
      path.join(dir, 'project-map.svg'),
      renderProjectMapSvg(theme, config, user, layout, avatarDataUri),
      'utf8'
    );
    await fs.writeFile(
      path.join(dir, 'language-legend.svg'),
      renderLanguageLegendSvg(theme, mapRepos),
      'utf8'
    );
    await fs.writeFile(
      path.join(dir, 'about.svg'),
      renderCartographerSvg(theme, config, user, publicRepos, avatarDataUri),
      'utf8'
    );
    for (let i = 0; i < featuredRepos.length; i += 1) {
      await fs.writeFile(
        path.join(dir, `card-${i}.svg`),
        renderProjectCardSvg(theme, featuredRepos[i], i, previewUris[i]),
        'utf8'
      );
    }
    await fs.writeFile(
      path.join(dir, 'activity.svg'),
      renderExpeditionLogSvg(theme, contribStats),
      'utf8'
    );
  }

  const readme = renderReadmeMd(config, user, featuredRepos);
  await fs.writeFile(path.join(ROOT, 'README.md'), readme, 'utf8');

  const previewHtml = renderPreviewHtml(config, featuredRepos);
  await fs.writeFile(path.join(ROOT, 'preview.html'), previewHtml, 'utf8');

  console.log(`Generated ${mapRepos.length} mapped repos, ${featuredRepos.length} Up Close preview cards, and dark/light Atlas SVGs.`);
  console.log(`Contributions (12m): ${contribStats.totalYear} | Current streak: ${contribStats.currentStreak}d | Longest streak: ${contribStats.longestStreak}d`);
}

main().catch((err) => {
  console.error('Generation failed:', err);
  process.exit(1);
});
