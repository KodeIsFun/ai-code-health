"use client";

import { Suspense, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CodeCompositionChart } from "@/components/dashboard/CodeCompositionChart";
import { ComplexityTrendChart } from "@/components/dashboard/ComplexityTrendChart";
import { FileList } from "@/components/dashboard/FileList";
import { RiskIndicator } from "@/components/dashboard/RiskIndicator";
import { 
  mockFiles, 
  mockHealthMetrics, 
  mockTrendData,
  mockCodeComposition,
  simulateScan,
  type HealthMetrics,
  type TrendData,
  type CodeComposition,
  type FileAnalysis
} from "@/lib/mock-data";

function DashboardContent() {
  const searchParams = useSearchParams();
  const repoUrl = searchParams.get("repo");
  const isDemo = searchParams.get("demo");

  const [isLoading, setIsLoading] = useState(true);
  const [files, setFiles] = useState<FileAnalysis[]>([]);
  const [metrics, setMetrics] = useState<HealthMetrics | null>(null);
  const [trends, setTrends] = useState<TrendData[]>([]);
  const [composition, setComposition] = useState<CodeComposition[]>([]);

  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      
      if (isDemo) {
        setFiles(mockFiles);
        setMetrics(mockHealthMetrics);
        setTrends(mockTrendData);
        setComposition(mockCodeComposition);
        setIsLoading(false);
      } else if (repoUrl) {
        const result = await simulateScan(repoUrl);
        setFiles(result.files);
        setMetrics(result.metrics);
        setTrends(result.trends);
        setComposition(result.composition);
        setIsLoading(false);
      }
    };

    loadData();
  }, [repoUrl, isDemo]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-slate-950">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-cyan-500 border-t-transparent mx-auto mb-4"></div>
          <p className="text-slate-400">Analyzing repository...</p>
        </div>
      </div>
    );
  }

  if (!metrics) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-slate-950">
        <div className="text-center">
          <p className="text-slate-400">No data available. <Link href="/" className="text-cyan-400 hover:underline">Try again</Link></p>
        </div>
      </div>
    );
  }

  const healthColor = metrics.overallScore >= 80 ? "#22c55e" : metrics.overallScore >= 60 ? "#f59e0b" : "#ef4444";

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/" className="text-slate-400 hover:text-slate-200">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 19l-7-7m0 0l7-7m8 14l-7-7 0 0l7-7" />
              </svg>
            </Link>
            <div>
              <h1 className="text-lg font-semibold text-slate-200">AI Code Health</h1>
              {repoUrl && !isDemo && (
                <p className="text-xs text-slate-500 truncate max-w-md">{repoUrl}</p>
              )}
              {isDemo && (
                <p className="text-xs text-slate-500">Demo Mode</p>
              )}
            </div>
          </div>
          <Link href="/">
            <Button 
              variant="outline" 
              size="sm"
              className="border-slate-600 text-slate-300 hover:bg-slate-800"
            >
              New Scan
            </Button>
          </Link>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card className="bg-slate-900 border-slate-700">
            <CardHeader className="pb-2">
              <CardTitle className="text-slate-400 text-sm font-medium">Health Score</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold" style={{ color: healthColor }}>
                {metrics.overallScore}
              </div>
              <p className="text-slate-500 text-sm">/100</p>
            </CardContent>
          </Card>
          
          <Card className="bg-slate-900 border-slate-700">
            <CardHeader className="pb-2">
              <CardTitle className="text-slate-400 text-sm font-medium">AI Code Ratio</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-cyan-400">
                {Math.round(metrics.aiCodeRatio * 100)}%
              </div>
              <p className="text-slate-500 text-sm">of codebase</p>
            </CardContent>
          </Card>
          
          <Card className="bg-slate-900 border-slate-700">
            <CardHeader className="pb-2">
              <CardTitle className="text-slate-400 text-sm font-medium">Avg Complexity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-slate-200">
                {metrics.avgComplexity}
              </div>
              <p className="text-slate-500 text-sm">Cyclomatic</p>
            </CardContent>
          </Card>
          
          <Card className="bg-slate-900 border-slate-700">
            <CardHeader className="pb-2">
              <CardTitle className="text-slate-400 text-sm font-medium">Files Scanned</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-slate-200">
                {metrics.totalFiles}
              </div>
              <p className="text-slate-500 text-sm">{metrics.totalLines.toLocaleString()} lines</p>
            </CardContent>
          </Card>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Code Composition */}
          <div className="bg-slate-900 border border-slate-700 rounded-xl p-6">
            <h2 className="text-lg font-semibold text-slate-200 mb-4">
              Code Composition
            </h2>
            <p className="text-slate-500 text-sm mb-4">
              Estimated AI vs human-written code distribution
            </p>
            <CodeCompositionChart data={composition} />
          </div>

          {/* Risk Indicators */}
          <RiskIndicator metrics={metrics} />
        </div>

        {/* Trend Chart */}
        <div className="bg-slate-900 border border-slate-700 rounded-xl p-6 mb-8">
          <h2 className="text-lg font-semibold text-slate-200 mb-4">
            Health Trends Over Time
          </h2>
          <p className="text-slate-500 text-sm mb-4">
            Track code quality metrics over recent months
          </p>
          <ComplexityTrendChart data={trends} />
        </div>

        {/* File List */}
        <FileList files={files} />
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-6 mt-8">
        <div className="max-w-7xl mx-auto px-4 text-center text-slate-500 text-sm">
          <p>Analysis based on patterns from 2026 AI coding research</p>
        </div>
      </footer>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <Suspense fallback={
      <div className="flex items-center justify-center min-h-screen bg-slate-950">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-cyan-500 border-t-transparent mx-auto mb-4"></div>
          <p className="text-slate-400">Loading...</p>
        </div>
      </div>
    }>
      <DashboardContent />
    </Suspense>
  );
}
