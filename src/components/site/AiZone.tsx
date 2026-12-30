import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { MessageCircle, Scale, Search, Sparkles } from "lucide-react";

import { AgentCard } from "@/components/site/AgentCard";
import { Price } from "@/components/site/Price";
import { SampleTag } from "@/components/site/SampleTag";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { agents, categories, getAgent, getCategory, type Agent } from "@/data/catalog";
import { matchAgents, recommendAgents, type Budget } from "@/lib/finder";

const tools = [
  { key: "finder", icon: Search, title: "AI Product Finder", text: "Say what you need and see the agents that fit." },
  { key: "recommend", icon: Sparkles, title: "AI Recommendation", text: "Pick your business and budget for a short list." },
  { key: "compare", icon: Scale, title: "AI Compare", text: "Put two agents side by side before you choose." },
  { key: "sales", icon: MessageCircle, title: "AI Sales Assistant", text: "Chat with Nova about what would suit you." },
] as const;

type ToolKey = (typeof tools)[number]["key"];

const field = "h-12 rounded-full bg-card px-4 text-base";

export function AiZone() {
  const [tool, setTool] = useState<ToolKey>("finder");
  return (
    <section className="mt-12" aria-labelledby="ai-zone">
      <div className="flex items-center gap-2">
        <h2 id="ai-zone" className="text-2xl font-bold sm:text-3xl">AI Zone</h2>
        <SampleTag />
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {tools.map((x) => (
          <button
            key={x.key}
            type="button"
            aria-pressed={tool === x.key}
            onClick={() => setTool(x.key)}
            className={`flex min-w-0 flex-col items-start rounded-2xl surface p-4 text-left transition-[border-color,box-shadow] duration-200 hover:border-primary focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring ${tool === x.key ? "border-primary shadow-glow" : ""}`}
          >
            <x.icon className="h-6 w-6 text-pumpkin" />
            <span className="mt-3 text-base font-bold text-foreground sm:text-lg">{x.title}</span>
            <span className="mt-1 text-sm text-muted-foreground">{x.text}</span>
          </button>
        ))}
      </div>
      <div className="mt-3 rounded-2xl surface p-4 sm:p-6">
        {tool === "finder" ? <Finder /> : null}
        {tool === "recommend" ? <Recommend /> : null}
        {tool === "compare" ? <Compare /> : null}
        {tool === "sales" ? <SalesAssistant /> : null}
      </div>
    </section>
  );
}

function Results({ list, empty }: { list: Agent[]; empty: string }) {
  return (
    <div className="mt-4" aria-live="polite">
      {list.length > 0 ? (
        <div className="flex flex-wrap gap-3">
          {list.map((a) => (
            <AgentCard key={a.id} agent={a} />
          ))}
        </div>
      ) : (
        <p className="text-muted-foreground">{empty}</p>
      )}
    </div>
  );
}

function Finder() {
  const [text, setText] = useState("");
  return (
    <>
      <label className="block">
        <span className="text-base font-semibold text-foreground">What do you need help with?</span>
        <input
          type="search"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Try “hotel booking” or “shop billing”"
          className="mt-2 h-12 w-full max-w-xl rounded-full border border-input bg-card px-5 text-base text-foreground placeholder:text-muted-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
        />
      </label>
      <Results
        list={matchAgents(text)}
        empty={text.trim().length > 2 ? "No agent matches that yet. Try a simpler word." : "Your best matches will show here."}
      />
    </>
  );
}

function Recommend() {
  const [slug, setSlug] = useState("education-e-learning");
  const [budget, setBudget] = useState<Budget>("any");
  return (
    <>
      <div className="grid gap-3 sm:grid-cols-[minmax(0,22rem)_12rem]">
        <Select value={slug} onValueChange={setSlug}>
          <SelectTrigger aria-label="Your business" className={field}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {categories.map((c) => (
              <SelectItem key={c.slug} value={c.slug}>
                {c.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={budget} onValueChange={(v) => setBudget(v === "free" || v === "paid" ? v : "any")}>
          <SelectTrigger aria-label="Your budget" className={field}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="any">Any budget</SelectItem>
            <SelectItem value="free">Free only</SelectItem>
            <SelectItem value="paid">Paid plans</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <Results list={recommendAgents(slug, budget)} empty="Nothing in this budget yet. Try “Any budget”." />
    </>
  );
}

function Compare() {
  const [first, setFirst] = useState("edumate");
  const [second, setSecond] = useState("milo");
  const pair = [getAgent(first), getAgent(second)].filter((a): a is Agent => a !== undefined);
  return (
    <>
      <div className="grid grid-cols-2 gap-3">
        <AgentSelect label="First agent" value={first} onChange={setFirst} />
        <AgentSelect label="Second agent" value={second} onChange={setSecond} />
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3">
        {pair.map((a, i) => (
          <div key={i} className="min-w-0 rounded-xl bg-background p-4">
            <img
              src={a.avatar}
              alt={`${a.name}, ${a.categoryName} agent`}
              width={320}
              height={320}
              loading="lazy"
              decoding="async"
              className="h-20 w-20 rounded-2xl object-cover"
            />
            <h3 className="mt-3 truncate text-lg font-bold">{a.name}</h3>
            <dl className="mt-2 space-y-3 text-sm">
              <div>
                <dt className="text-muted-foreground">Best for</dt>
                <dd>{a.categoryName}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Price</dt>
                <dd className="font-bold text-pumpkin">
                  <Price plan={a.plan} />
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Languages</dt>
                <dd>{a.languages.join(" • ")}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Can do</dt>
                <dd>
                  <ul className="list-disc space-y-1 pl-4">
                    {getCategory(a.categorySlug)?.capabilities.map((c) => <li key={c}>{c}</li>)}
                  </ul>
                </dd>
              </div>
            </dl>
            <Link
              to="/agents/$agentId"
              params={{ agentId: a.id }}
              className="mt-4 inline-block text-sm font-semibold text-primary hover:underline"
            >
              See {a.name}
            </Link>
          </div>
        ))}
      </div>
    </>
  );
}

function AgentSelect({ label, value, onChange }: { label: string; value: string; onChange: (id: string) => void }) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger aria-label={label} className={`${field} min-w-0`}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {agents.filter((a) => !a.saas).map((a) => (
          <SelectItem key={a.id} value={a.id}>
            {a.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

function SalesAssistant() {
  const nova = getAgent("nova");
  if (!nova) return null;
  return (
    <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4">
      <img
        src={nova.avatar}
        alt="Nova, sales agent"
        width={320}
        height={320}
        loading="lazy"
        decoding="async"
        className="h-24 w-24 rounded-3xl object-cover sm:h-32 sm:w-32"
      />
      <div className="min-w-0">
        <p className="text-lg font-semibold">Hi, I'm Nova. Shall we find what suits your business?</p>
        <Button asChild size="lg" className="mt-3 h-12 rounded-full px-6 text-base font-bold">
          <Link to="/agents/$agentId/talk" params={{ agentId: nova.id }}>
            Chat with Nova
          </Link>
        </Button>
      </div>
    </div>
  );
}
