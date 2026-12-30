import { useState } from "react";

import { AgentCard } from "@/components/site/AgentCard";
import { Slider } from "@/components/site/Slider";
import type { Agent } from "@/data/catalog";

const STEP = 10;

/** A sliding row that adds more cards as the visitor moves along, so long lists stay fast. */
export function CardRow({ label, list }: { label: string; list: Agent[] }) {
  const [shown, setShown] = useState(STEP);
  return (
    <Slider
      label={label}
      onNearEnd={() => {
        if (shown < list.length) setShown(shown + STEP);
      }}
    >
      {list.slice(0, shown).map((a, i) => (
        <div role="listitem" aria-setsize={list.length} aria-posinset={i + 1} key={a.id} className="shrink-0">
          <AgentCard agent={a} />
        </div>
      ))}
    </Slider>
  );
}
