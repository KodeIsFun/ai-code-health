"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface RiskIndicatorProps {
  metrics: {
    avgComplexity: number;
    duplicationScore: number;
    commentDensity: number;
  };
}

export function RiskIndicator({ metrics }: RiskIndicatorProps) {
  const risks = [
    {
      name: "Code Duplication",
      score: metrics.duplicationScore,
      maxScore: 100,
      status: metrics.duplicationScore < 50 ? "good" : metrics.duplicationScore < 75 ? "warning" : "danger",
      description: metrics.duplicationScore < 50 
        ? "Low duplication detected" 
        : metrics.duplicationScore < 75 
        ? "Moderate duplication - review recommended"
        : "High duplication - action needed"
    },
    {
      name: "Average Complexity",
      score: metrics.avgComplexity,
      maxScore: 50,
      status: metrics.avgComplexity < 20 ? "good" : metrics.avgComplexity < 35 ? "warning" : "danger",
      description: metrics.avgComplexity < 20 
        ? "Code is well-structured" 
        : metrics.avgComplexity < 35 
        ? "Some complex areas need attention"
        : "High complexity - refactor recommended"
    },
    {
      name: "Comment Density",
      score: Math.round(metrics.commentDensity * 100),
      maxScore: 100,
      status: metrics.commentDensity < 0.3 ? "warning" : metrics.commentDensity < 0.6 ? "good" : "warning",
      description: metrics.commentDensity < 0.3 
        ? "Low documentation - add more comments" 
        : metrics.commentDensity < 0.6 
        ? "Good documentation coverage"
        : "High comment density - may indicate AI-generated code"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "good": return "bg-green-500";
      case "warning": return "bg-yellow-500";
      case "danger": return "bg-red-500";
      default: return "bg-slate-500";
    }
  };

  const getTextColor = (status: string) => {
    switch (status) {
      case "good": return "text-green-400";
      case "warning": return "text-yellow-400";
      case "danger": return "text-red-400";
      default: return "text-slate-400";
    }
  };

  return (
    <Card className="bg-slate-900 border-slate-700">
      <CardHeader>
        <CardTitle className="text-slate-200">Risk Indicators</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {risks.map((risk, index) => (
            <div key={index} className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-slate-300 font-medium">{risk.name}</span>
                <span className={`text-sm font-bold ${getTextColor(risk.status)}`}>
                  {risk.score}/{risk.maxScore}
                </span>
              </div>
              <div className="w-full bg-slate-700 rounded-full h-2">
                <div 
                  className={`h-2 rounded-full transition-all ${getStatusColor(risk.status)}`}
                  style={{ width: `${Math.min((risk.score / risk.maxScore) * 100, 100)}%` }}
                />
              </div>
              <p className="text-xs text-slate-500">{risk.description}</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
