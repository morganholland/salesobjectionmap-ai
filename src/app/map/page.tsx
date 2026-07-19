"use client";

import { useState, useCallback } from "react";
import { Zap, Sparkles, Loader2, Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import ObjectionMapResult, { ObjectionMapData } from "@/components/ObjectionMapResult";

const PERSONAS = [
  "CFO",
  "CTO",
  "VP Engineering",
  "PM",
  "CEO",
  "Operations",
  "Custom",
] as const;

const INDUSTRIES = ["SaaS", "Enterprise", "SMB", "Consumer", "Consulting"] as const;

export default function MapPage() {
  const [pitch, setPitch] = useState("");
  const [personas, setPersonas] = useState<string[]>([]);
  const [industry, setIndustry] = useState<string>("");
  const [pricingContext, setPricingContext] = useState("");
  const [result, setResult] = useState<ObjectionMapData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const togglePersona = useCallback((persona: string) => {
    setPersonas((prev) =>
      prev.includes(persona)
        ? prev.filter((p) => p !== persona)
        : [...prev, persona]
    );
  }, []);

  const handleGenerate = async () => {
    if (!pitch.trim()) return;
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch("/api/map", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pitch,
          personas,
          industry,
          pricingContext,
        }),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || `HTTP ${res.status}`);
      }

      const data: ObjectionMapData = await res.json();
      setResult(data);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Generation failed";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Header */}
      <header className="hero-gradient text-white">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 hover:opacity-90 transition-opacity">
            <Zap className="w-6 h-6" />
            <span className="text-lg font-bold tracking-tight">SalesObjectionMap AI</span>
          </Link>
          <a
            href="https://watsonbuilds.ai"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-white/80 hover:text-white transition-colors"
          >
            WatsonBuilds
          </a>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-10">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">
            Build Your Objection Map
          </h1>
          <p className="text-muted-foreground">
            Paste your pitch, pick your buyers, and get a battle-ready objection map in seconds.
          </p>
        </div>

        <div className="space-y-6">
          {/* Pitch */}
          <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-4">
            <div className="space-y-2">
              <Label htmlFor="pitch" className="text-base font-semibold">
                Product Pitch / Value Proposition <span className="text-destructive">*</span>
              </Label>
              <Textarea
                id="pitch"
                placeholder="e.g. We help B2B SaaS companies reduce churn by 40% in 90 days using AI-powered customer health scoring. Our platform integrates with your existing CRM and support tools in minutes..."
                className="min-h-32 text-base"
                value={pitch}
                onChange={(e) => setPitch(e.target.value)}
                disabled={loading}
              />
            </div>
          </div>

          {/* Personas */}
          <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-3">
            <Label className="text-base font-semibold">Buyer Personas</Label>
            <p className="text-sm text-muted-foreground -mt-1">Select all the personas you sell to.</p>
            <div className="flex flex-wrap gap-2">
              {PERSONAS.map((persona) => {
                const selected = personas.includes(persona);
                return (
                  <button
                    key={persona}
                    type="button"
                    onClick={() => togglePersona(persona)}
                    disabled={loading}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-sm font-medium transition-all ${
                      selected
                        ? "border-orange-500 bg-orange-50 text-orange-700"
                        : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50"
                    } disabled:opacity-50 disabled:cursor-not-allowed`}
                  >
                    {selected && <Check className="w-3.5 h-3.5" />}
                    {persona}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Industry + Pricing */}
          <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-4">
            <div className="space-y-2">
              <Label className="text-base font-semibold">Industry</Label>
              <Select
                value={industry}
                onValueChange={(val) => setIndustry(val as string)}
                disabled={loading}
              >
                <SelectTrigger className="w-full" size="default">
                  <SelectValue placeholder="Select an industry" />
                </SelectTrigger>
                <SelectContent>
                  {INDUSTRIES.map((ind) => (
                    <SelectItem key={ind} value={ind}>
                      {ind}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="pricing" className="text-base font-semibold">
                Pricing Context / Known Objections <span className="text-muted-foreground font-normal">(optional)</span>
              </Label>
              <Textarea
                id="pricing"
                placeholder="e.g. We charge $5K/month, prospects say it's too expensive. Known objection: 'We already have a CRM.'"
                className="min-h-20"
                value={pricingContext}
                onChange={(e) => setPricingContext(e.target.value)}
                disabled={loading}
              />
            </div>
          </div>

          {/* Generate button */}
          <div className="flex justify-center">
            <Button
              size="lg"
              className="gap-2 px-8 bg-orange-600 hover:bg-orange-700 text-white shadow-lg"
              disabled={!pitch.trim() || loading}
              onClick={handleGenerate}
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Mapping Objections...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  Generate Objection Map
                </>
              )}
            </Button>
          </div>

          {/* Error */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-red-700 text-sm flex items-start gap-2">
              <X className="w-4 h-4 mt-0.5 shrink-0" />
              <div>
                <strong>Error:</strong> {error}
              </div>
            </div>
          )}

          {/* Loading skeleton */}
          {loading && (
            <div className="space-y-4">
              <Skeleton className="h-12 w-full rounded-xl" />
              <Skeleton className="h-40 w-full rounded-xl" />
              <Skeleton className="h-32 w-full rounded-xl" />
              <Skeleton className="h-48 w-full rounded-xl" />
            </div>
          )}

          {/* Results */}
          {result && !loading && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-slate-900">Objection Map</h2>
                <Badge variant="secondary" className="text-sm">
                  {result.objections?.length ?? 0} objections
                </Badge>
              </div>
              <ObjectionMapResult data={result} />
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-slate-200 py-8 mt-12">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4" />
            <span>SalesObjectionMap AI</span>
          </div>
          <div className="flex items-center gap-4">
            <p>Built with Next.js, Tailwind CSS, and Gemini AI.</p>
            <a href="https://watsonbuilds.ai" target="_blank" rel="noopener noreferrer" className="font-medium text-orange-600 hover:text-orange-700 transition-colors">
              WatsonBuilds
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
