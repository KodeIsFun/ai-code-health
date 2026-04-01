"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { HealthMetrics } from "@/lib/mock-data";
import { getHealthColor } from "@/lib/mock-data";

interface HealthScoreCardProps {
  metrics: HealthMetrics;
}

export function HealthScoreCard({ metrics }: HealthScoreCardProps) {
  const healthColor = getHealthColor(metrics.overallScore);
  
  return (
    <Card className="bg-gradient-to-br from-slate-900 to-slate-800 border-slate-700">
      <CardHeader className="pb-2">
        <CardTitle className="text-slate-200 text-sm font-medium">Overall Health Score</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-4">
          <div 
            className="text-5xl font-bold"
            style={{ color: healthColor }}
          >
            {metrics.overallScore}
          </div>
          <div className="text-slate-400 text-sm">
            <div>/100</div>
            <div className="text-xs mt-1">
              {metrics.overallScore >= 80 ? "Excellent" : metrics.overallScore >= 60 ? "Needs Attention" : "Critical"}
            </div>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
          <div>
            <div className="text-slate-500">Files Scanned</div>
            <div className="text-slate-200 font-medium">{metrics.totalFiles}</div>
          </div>
          <div>
            <div className="text-slate-500">Total Lines</div>
            <div className="text-slate-200 font-medium">{metrics.totalLines.toLocaleString()}</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
