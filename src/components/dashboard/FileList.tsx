"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FileAnalysis, getRiskLevel } from "@/lib/mock-data";

interface FileListProps {
  files: FileAnalysis[];
}

export function FileList({ files }: FileListProps) {
  const sortedFiles = [...files].sort((a, b) => b.aiProbability - a.aiProbability);
  
  const getBadgeVariant = (risk: string) => {
    switch (risk) {
      case "high": return "destructive";
      case "medium": return "default";
      default: return "secondary";
    }
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "high": return "text-red-400";
      case "medium": return "text-yellow-400";
      default: return "text-green-400";
    }
  };

  return (
    <Card className="bg-slate-900 border-slate-700">
      <CardHeader>
        <CardTitle className="text-slate-200">Problematic Files</CardTitle>
        <p className="text-slate-400 text-sm mt-1">
          Files with high AI-generated code probability
        </p>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {sortedFiles.slice(0, 8).map((file, index) => {
            const risk = getRiskLevel(file.aiProbability);
            return (
              <div 
                key={index}
                className="flex items-center justify-between p-3 rounded-lg bg-slate-800/50 hover:bg-slate-800 transition-colors"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-slate-200 font-medium truncate">
                      {file.name}
                    </span>
                    <Badge variant={getBadgeVariant(risk)} className="text-xs">
                      {risk.toUpperCase()}
                    </Badge>
                  </div>
                  <div className="text-slate-500 text-xs mt-1 truncate">
                    {file.path}
                  </div>
                  {file.issues.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-2">
                      {file.issues.slice(0, 2).map((issue, i) => (
                        <span 
                          key={i}
                          className="text-xs px-2 py-0.5 rounded bg-slate-700 text-slate-400"
                        >
                          {issue}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-4 ml-4">
                  <div className="text-right">
                    <div className={`text-lg font-bold ${getRiskColor(risk)}`}>
                      {Math.round(file.aiProbability * 100)}%
                    </div>
                    <div className="text-slate-500 text-xs">AI Prob</div>
                  </div>
                  <div className="text-right">
                    <div className="text-slate-300 font-medium">
                      {file.complexity}
                    </div>
                    <div className="text-slate-500 text-xs">Complex</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
