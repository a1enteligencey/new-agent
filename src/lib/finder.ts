import { agents, getCategory, type Agent } from "@/data/catalog";

export type Budget = "any" | "free" | "paid";

const SKIP = new Set(["the", "and", "for", "with", "from", "that", "this", "need", "want", "have", "help", "helper", "business", "agent"]);

/** Agents whose name, category or skills mention the visitor's words, best match first. */
export function matchAgents(text: string, limit = 3): Agent[] {
  const words = text
    .toLowerCase()
    .split(/[^\p{L}\p{N}]+/u)
    .filter((w) => w.length > 2 && !SKIP.has(w))
    .map((w) => (w.length > 4 && w.endsWith("s") ? w.slice(0, -1) : w));
  if (words.length === 0) return [];
  return agents
    .map((a) => {
      const c = getCategory(a.categorySlug);
      const top = `${a.name} ${a.categoryName} ${a.intro} ${a.saas ? "saas" : ""}`.toLowerCase();
      const more = `${c?.blurb ?? ""} ${c?.capabilities.join(" ") ?? ""}`.toLowerCase();
      const score = words.reduce((n, w) => n + (top.includes(w) ? 3 : more.includes(w) ? 1 : 0), 0);
      return { a, score };
    })
    .filter((x) => x.score > 0)
    .sort((x, y) => y.score - x.score)
    .slice(0, limit)
    .map((x) => x.a);
}

/** Agents of one category that fit the budget and are already available. */
export function recommendAgents(categorySlug: string, budget: Budget, limit = 3): Agent[] {
  return agents
    .filter((a) => a.categorySlug === categorySlug && !a.upcoming)
    .filter((a) => budget === "any" || (budget === "free") === (a.plan === "free"))
    .sort((x, y) => Number(y.featured) - Number(x.featured) || Number(y.topSelling) - Number(x.topSelling))
    .slice(0, limit);
}
