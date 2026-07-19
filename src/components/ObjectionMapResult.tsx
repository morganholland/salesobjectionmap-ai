"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Lightbulb,
  Shield,
  Users,
  AlertTriangle,
  MessageSquare,
  Copy,
  Check,
  HandHeart,
  RefreshCw,
  Dumbbell,
  HelpCircle,
} from "lucide-react";
import { useState } from "react";

export interface ObjectionMapData {
  summary: string;
  objections: {
    category: string;
    objection: string;
    severity: "high" | "medium" | "low";
    rebuttal: {
      acknowledge: string;
      reframe: string;
      evidence: string;
      ask: string;
    };
  }[];
  personaAngles: {
    persona: string;
    topConcern: string;
    winningAngle: string;
  }[];
  dealRiskSignals: {
    signal: string;
    meaning: string;
    recoveryMove: string;
  }[];
  talkTrack: string[];
}

interface ObjectionMapResultProps {
  data: ObjectionMapData;
}

const severityColors: Record<string, string> = {
  high: "destructive",
  medium: "secondary",
  low: "outline",
};

export default function ObjectionMapResult({ data }: ObjectionMapResultProps) {
  const [copied, setCopied] = useState(false);

  // Group objections by category
  const grouped: Record<string, typeof data.objections> = {};
  data.objections?.forEach((o) => {
    if (!grouped[o.category]) grouped[o.category] = [];
    grouped[o.category].push(o);
  });

  const handleCopy = async () => {
    const markdown = mapToMarkdown(data);
    await navigator.clipboard.writeText(markdown);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-4">
      {/* Copy button */}
      <div className="flex justify-end">
        <Button variant="outline" onClick={handleCopy}>
          {copied ? (
            <>
              <Check className="w-4 h-4 mr-2" />
              Copied!
            </>
          ) : (
            <>
              <Copy className="w-4 h-4 mr-2" />
              Copy to Clipboard
            </>
          )}
        </Button>
      </div>

      <Accordion
        multiple
        defaultValue={["summary", "objections", "personas", "risks", "talktrack"]}
        className="space-y-3"
      >
        {/* Executive Summary */}
        <AccordionItem
          value="summary"
          className="bg-white rounded-xl border border-slate-200 overflow-hidden"
        >
          <AccordionTrigger className="px-6 py-4 hover:no-underline hover:bg-slate-50">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-orange-100 flex items-center justify-center">
                <Lightbulb className="w-4 h-4 text-orange-600" />
              </div>
              <span className="font-semibold">Executive Summary</span>
            </div>
          </AccordionTrigger>
          <AccordionContent className="px-6 pb-5">
            <p className="text-slate-700 leading-relaxed">{data.summary}</p>
          </AccordionContent>
        </AccordionItem>

        {/* Objection Map */}
        <AccordionItem
          value="objections"
          className="bg-white rounded-xl border border-slate-200 overflow-hidden"
        >
          <AccordionTrigger className="px-6 py-4 hover:no-underline hover:bg-slate-50">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-red-100 flex items-center justify-center">
                <Shield className="w-4 h-4 text-red-600" />
              </div>
              <span className="font-semibold">Objection Map</span>
              <Badge variant="secondary" className="ml-2">
                {data.objections?.length ?? 0}
              </Badge>
            </div>
          </AccordionTrigger>
          <AccordionContent className="px-6 pb-5 space-y-6">
            {Object.entries(grouped).map(([category, items]) => (
              <div key={category}>
                <h4 className="text-sm font-bold text-slate-500 uppercase tracking-wide mb-3">
                  {category}
                </h4>
                <div className="space-y-4">
                  {items.map((o, i) => (
                    <div
                      key={i}
                      className="border border-slate-200 rounded-lg overflow-hidden"
                    >
                      <div className="flex items-center justify-between px-4 py-3 bg-slate-50">
                        <p className="font-medium text-slate-800">{o.objection}</p>
                        <Badge
                          variant={severityColors[o.severity] as never}
                          className="ml-3 shrink-0"
                        >
                          {o.severity}
                        </Badge>
                      </div>
                      <div className="p-4 space-y-3">
                        <RebuttalStep
                          icon={HandHeart}
                          label="Acknowledge"
                          text={o.rebuttal.acknowledge}
                          color="blue"
                        />
                        <RebuttalStep
                          icon={RefreshCw}
                          label="Reframe"
                          text={o.rebuttal.reframe}
                          color="violet"
                        />
                        <RebuttalStep
                          icon={Dumbbell}
                          label="Evidence"
                          text={o.rebuttal.evidence}
                          color="emerald"
                        />
                        <RebuttalStep
                          icon={HelpCircle}
                          label="Ask"
                          text={o.rebuttal.ask}
                          color="amber"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </AccordionContent>
        </AccordionItem>

        {/* Persona Angles */}
        <AccordionItem
          value="personas"
          className="bg-white rounded-xl border border-slate-200 overflow-hidden"
        >
          <AccordionTrigger className="px-6 py-4 hover:no-underline hover:bg-slate-50">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-indigo-100 flex items-center justify-center">
                <Users className="w-4 h-4 text-indigo-600" />
              </div>
              <span className="font-semibold">Persona-Specific Angles</span>
              <Badge variant="secondary" className="ml-2">
                {data.personaAngles?.length ?? 0}
              </Badge>
            </div>
          </AccordionTrigger>
          <AccordionContent className="px-6 pb-5">
            <div className="grid gap-4 sm:grid-cols-2">
              {data.personaAngles?.map((p, i) => (
                <Card key={i} className="border-slate-200">
                  <CardHeader className="pb-2">
                    <CardTitle className="flex items-center gap-2 text-base">
                      <div className="w-7 h-7 rounded-lg bg-indigo-100 flex items-center justify-center">
                        <Users className="w-3.5 h-3.5 text-indigo-600" />
                      </div>
                      {p.persona}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <div>
                      <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                        Top Concern
                      </p>
                      <p className="text-sm text-slate-700">{p.topConcern}</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                        Winning Angle
                      </p>
                      <p className="text-sm text-slate-700">{p.winningAngle}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        {/* Deal Risk Signals */}
        <AccordionItem
          value="risks"
          className="bg-white rounded-xl border border-slate-200 overflow-hidden"
        >
          <AccordionTrigger className="px-6 py-4 hover:no-underline hover:bg-slate-50">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center">
                <AlertTriangle className="w-4 h-4 text-amber-600" />
              </div>
              <span className="font-semibold">Deal Risk Signals</span>
              <Badge variant="secondary" className="ml-2">
                {data.dealRiskSignals?.length ?? 0}
              </Badge>
            </div>
          </AccordionTrigger>
          <AccordionContent className="px-6 pb-5 space-y-3">
            {data.dealRiskSignals?.map((r, i) => (
              <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-amber-50 border border-amber-100">
                <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <div className="flex-1 min-w-0 space-y-1">
                  <p className="font-medium text-sm text-slate-800">{r.signal}</p>
                  <p className="text-sm text-slate-600">
                    <span className="font-semibold">Meaning:</span> {r.meaning}
                  </p>
                  <p className="text-sm text-emerald-700">
                    <span className="font-semibold">Recovery:</span> {r.recoveryMove}
                  </p>
                </div>
              </div>
            ))}
          </AccordionContent>
        </AccordionItem>

        {/* Talk Track */}
        <AccordionItem
          value="talktrack"
          className="bg-white rounded-xl border border-slate-200 overflow-hidden"
        >
          <AccordionTrigger className="px-6 py-4 hover:no-underline hover:bg-slate-50">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center">
                <MessageSquare className="w-4 h-4 text-emerald-600" />
              </div>
              <span className="font-semibold">Talk Track Summary</span>
            </div>
          </AccordionTrigger>
          <AccordionContent className="px-6 pb-5">
            <Card className="border-emerald-200 bg-emerald-50/50">
              <CardContent className="p-4 space-y-2">
                {data.talkTrack?.map((point, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <span className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    <p className="text-sm text-slate-700">{point}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}

function RebuttalStep({
  icon: Icon,
  label,
  text,
  color,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  text: string;
  color: string;
}) {
  const colorMap: Record<string, string> = {
    blue: "bg-blue-50 text-blue-700 border-blue-200",
    violet: "bg-violet-50 text-violet-700 border-violet-200",
    emerald: "bg-emerald-50 text-emerald-700 border-emerald-200",
    amber: "bg-amber-50 text-amber-700 border-amber-200",
  };
  const iconBg: Record<string, string> = {
    blue: "bg-blue-100 text-blue-600",
    violet: "bg-violet-100 text-violet-600",
    emerald: "bg-emerald-100 text-emerald-600",
    amber: "bg-amber-100 text-amber-600",
  };
  return (
    <div className="flex items-start gap-3">
      <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${iconBg[color]}`}>
        <Icon className="w-3.5 h-3.5" />
      </div>
      <div className="flex-1 min-w-0">
        <Badge variant="outline" className={`text-xs mb-1 ${colorMap[color]}`}>
          {label}
        </Badge>
        <p className="text-sm text-slate-700">{text}</p>
      </div>
    </div>
  );
}

function mapToMarkdown(data: ObjectionMapData): string {
  const lines: string[] = [];
  lines.push(`# Objection Map\n`);
  lines.push(`## Executive Summary\n\n${data.summary}\n`);

  if (data.objections?.length) {
    lines.push(`## Objection Map\n`);
    // Group by category
    const grouped: Record<string, typeof data.objections> = {};
    data.objections.forEach((o) => {
      if (!grouped[o.category]) grouped[o.category] = [];
      grouped[o.category].push(o);
    });
    for (const [category, items] of Object.entries(grouped)) {
      lines.push(`### ${category}\n`);
      items.forEach((o, i) => {
        lines.push(`#### ${i + 1}. ${o.objection} [${o.severity}]`);
        lines.push(`- **Acknowledge:** ${o.rebuttal.acknowledge}`);
        lines.push(`- **Reframe:** ${o.rebuttal.reframe}`);
        lines.push(`- **Evidence:** ${o.rebuttal.evidence}`);
        lines.push(`- **Ask:** ${o.rebuttal.ask}\n`);
      });
    }
  }

  if (data.personaAngles?.length) {
    lines.push(`## Persona-Specific Angles\n`);
    data.personaAngles.forEach((p) => {
      lines.push(`### ${p.persona}`);
      lines.push(`- **Top Concern:** ${p.topConcern}`);
      lines.push(`- **Winning Angle:** ${p.winningAngle}\n`);
    });
  }

  if (data.dealRiskSignals?.length) {
    lines.push(`## Deal Risk Signals\n`);
    data.dealRiskSignals.forEach((r, i) => {
      lines.push(`${i + 1}. **${r.signal}**`);
      lines.push(`   - Meaning: ${r.meaning}`);
      lines.push(`   - Recovery: ${r.recoveryMove}\n`);
    });
  }

  if (data.talkTrack?.length) {
    lines.push(`## Talk Track\n`);
    data.talkTrack.forEach((t, i) => {
      lines.push(`${i + 1}. ${t}`);
    });
  }

  return lines.join("\n");
}
