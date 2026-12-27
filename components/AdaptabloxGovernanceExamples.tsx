"use client";

import { useEffect, useRef } from "react";
import { mountGovernanceExamples } from "./governance-examples/runtime";

export default function AdaptabloxGovernanceExamples() {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (host.current) return mountGovernanceExamples(host.current);
  }, []);
  return <div className="w-full min-w-0 shrink-0" ref={host} data-node-id="demo-governance-examples" data-no-swipe-nav />;
}
