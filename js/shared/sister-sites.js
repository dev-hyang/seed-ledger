/* 姐妹站点页：按两个分组（homeworks 家庭应用 / sideworks 个人小工具）列出所有站点的链接。
 *
 * 各站「我的」里有一行「姐妹站点」入口（和「发布日志」一样），点进去是一个单独的页面，页面内容由这里生成。
 * 九宫格应用切换器（app-switcher.js）只管 homeworks 这一组；这一页才是全部站点的总目录。
 * 文件不引用站内模块：样式自己注入（ss- 前缀），颜色读各站的语义变量（带兜底）。
 *
 * 用法：
 *   import { sisterSitesHTML, SISTER_TEXT } from "./shared/sister-sites.js";
 *   页面.innerHTML = sisterSitesHTML({ current: "baby-log", lang: "zh" | "tw" | "en" });
 *   入口行的标题 / 说明：SISTER_TEXT[kind].title / .desc（kind 同 kindOf(lang)）。
 * 母版在 home-pantry/shared/；各站（baby-log、homeschool、shepherd、seed-ledger、workdesk）各留逐字相同的副本。
 * 新增 / 改名站点：只改下面的 GROUPS，再同步各份副本。 */

const BASE = "https://dev-hyang.github.io";
const app = (id, icon, zh, tw, en, subZh, subTw, subEn) => ({ id, icon, url: `${BASE}/${id}/`, name: { zh, tw, en }, sub: { zh: subZh, tw: subTw, en: subEn } });

export const GROUPS = [
  { id: "homeworks", icon: "🏡", name: { zh: "homeworks · 家庭应用", tw: "homeworks · 家庭應用", en: "homeworks · Family apps" },
    sub: { zh: "同一个账号、同一个家庭，互通", tw: "同一個帳號、同一個家庭，互通", en: "One account, one family, shared across apps" },
    apps: [
      app("home-pantry", "🥫", "爱家小助手", "愛家小助手", "Loving Home Helper", "储藏 · 房屋 · 账单", "儲藏 · 房屋 · 帳單", "Pantry · home · bills"),
      app("baby-log", "🌙", "小月亮", "小月亮", "Little Moon", "母婴记录", "母嬰記錄", "Baby log"),
      app("homeschool", "📚", "家庭学堂", "家庭學堂", "Family Homeschool", "在家教育", "在家教育", "Homeschooling"),
      app("shepherd", "🐑", "牧羊人", "牧羊人", "Shepherd", "身心灵 · 家人健康", "身心靈 · 家人健康", "Body, mind, spirit & family health"),
    ] },
  { id: "sideworks", icon: "🛠️", name: { zh: "sideworks · 个人小工具", tw: "sideworks · 個人小工具", en: "sideworks · Side projects" },
    sub: { zh: "工作和生意上用的小工具", tw: "工作和生意上用的小工具", en: "Small tools for work and business" },
    apps: [
      app("workdesk", "🗂️", "工作台", "工作台", "Workdesk", "客户 · 链接 · 集成", "客戶 · 連結 · 整合", "Clients · links · integrations"),
      app("seed-ledger", "🌾", "稻种账本", "稻種帳本", "Rice Seed Ledger", "稻种经销 · 账务", "稻種經銷 · 帳務", "Seed dealer · ledger"),
    ] },
];

export const SISTER_TEXT = {
  zh: { title: "姐妹站点", desc: "homeworks 和 sideworks 里的其他站点", current: "当前", open: "打开" },
  tw: { title: "姐妹站點", desc: "homeworks 和 sideworks 裡的其他站點", current: "目前", open: "打開" },
  en: { title: "Sister sites", desc: "The other sites in homeworks and sideworks", current: "Current", open: "Open" },
};

const CSS = `
.ss-group { margin: 0 0 24px; }
.ss-head { margin: 0 0 8px; }
.ss-head h2 { margin: 0; font-size: 17px; line-height: 1.3; }
.ss-head p { margin: 2px 0 0; font-size: 13px; color: var(--muted, #55695f); }
.ss-list { display: grid; gap: 8px; margin: 0; padding: 0; list-style: none; }
.ss-row { box-sizing: border-box; display: flex; align-items: center; gap: 12px; min-height: 56px; padding: 8px 12px; border: 1px solid var(--line, #cfdcd2); border-radius: 14px; background: var(--surface, #fff); color: var(--ink, #1e3a32); text-decoration: none; }
a.ss-row:hover { background: var(--surface-2, var(--bg, #e3ebe4)); }
a.ss-row:focus-visible { outline: 3px solid var(--focus, #1f6feb); outline-offset: 2px; }
.ss-row[aria-current="true"] { background: var(--surface-2, var(--bg, #e3ebe4)); }
.ss-ico { flex: 0 0 auto; display: inline-flex; align-items: center; justify-content: center; width: 40px; height: 40px; border-radius: 12px; background: var(--bg, #eef3ee); font-size: 22px; }
.ss-txt { flex: 1 1 auto; min-width: 0; display: grid; }
.ss-txt b { font-size: 15px; font-weight: 700; }
.ss-txt small { font-size: 13px; color: var(--muted, #55695f); }
.ss-now { flex: 0 0 auto; font-size: 12px; font-weight: 700; color: var(--pine, var(--slate, #2c6a57)); }
.ss-go { flex: 0 0 auto; font-size: 20px; color: var(--muted, #55695f); }
`;

const ENT = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ENT[c]);
const pick = (o, k) => (o && typeof o === "object" ? o[k] || o.zh || "" : o || "");
export const kindOf = (lang) => (lang === "en" ? "en" : lang === "tw" || /^zh-(Hant|TW|HK)/i.test(lang || "") ? "tw" : "zh");

let cssDone = false;
function ensureCss() {
  if (cssDone || typeof document === "undefined") return; cssDone = true;
  const st = document.createElement("style"); st.id = "ss-css"; st.textContent = CSS; document.head.appendChild(st);
}

function row(a, current, k, tx) {
  const here = a.id === current, name = pick(a.name, k), sub = pick(a.sub, k);
  const body = `<span class="ss-ico" aria-hidden="true">${esc(a.icon)}</span><span class="ss-txt"><b>${esc(name)}</b><small>${esc(sub)}</small></span>`;
  if (here) return `<li><div class="ss-row" aria-current="true" aria-label="${esc(`${name}（${tx.current}），${sub}`)}">${body}<span class="ss-now">✓ ${esc(tx.current)}</span></div></li>`;
  return `<li><a class="ss-row" href="${esc(a.url)}" aria-label="${esc(`${tx.open} ${name}，${sub}`)}">${body}<span class="ss-go" aria-hidden="true">›</span></a></li>`;
}

/** 整页内容（不含页头）：两个分组，每组一个标题 + 站点链接列表；当前站点标「当前」、不可点 */
export function sisterSitesHTML({ current = "", lang = "zh" } = {}) {
  ensureCss();
  const k = kindOf(lang), tx = SISTER_TEXT[k];
  return GROUPS.map((g) => `<section class="ss-group" aria-labelledby="ss-h-${g.id}">
    <div class="ss-head"><h2 id="ss-h-${g.id}">${esc(g.icon)} ${esc(pick(g.name, k))}</h2><p>${esc(pick(g.sub, k))}</p></div>
    <ul class="ss-list">${g.apps.map((a) => row(a, current, k, tx)).join("")}</ul></section>`).join("");
}
