/* 更多 → 姐妹站点：弹出一页，按 homeworks / sideworks 两组列出所有站点的链接（内容由 js/shared/sister-sites.js 生成）。 */
import { t, locale } from "../core/i18n.js";
import { sisterSitesHTML } from "../shared/sister-sites.js";
import { ACT } from "./actions.js";
import { show } from "./kit.js";

ACT["open-sites"] = () => show(() => ({ title: t("姐妹站点"), body: sisterSitesHTML({ current: "seed-ledger", lang: locale() }) }));
