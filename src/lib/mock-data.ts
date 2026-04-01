// Mock data for AI Code Health Monitor demo

export interface FileAnalysis {
  name: string;
  path: string;
  aiProbability: number;
  complexity: number;
  linesOfCode: number;
  issues: string[];
  lastModified: string;
}

export interface HealthMetrics {
  overallScore: number;
  aiCodeRatio: number;
  totalFiles: number;
  totalLines: number;
  avgComplexity: number;
  duplicationScore: number;
  commentDensity: number;
}

export interface TrendData {
  date: string;
  healthScore: number;
  aiRatio: number;
  complexity: number;
}

export interface CodeComposition {
  name: string;
  value: number;
  color: string;
}

// Generate mock file analysis data
export const mockFiles: FileAnalysis[] = [
  {
    name: "UserService.ts",
    path: "src/services/UserService.ts",
    aiProbability: 0.89,
    complexity: 42,
    linesOfCode: 287,
    issues: ["Over-abstracted service layer", "Excessive inline comments", "Generic variable names"],
    lastModified: "2026-03-28"
  },
  {
    name: "AuthMiddleware.ts",
    path: "src/middleware/AuthMiddleware.ts",
    aiProbability: 0.76,
    complexity: 35,
    linesOfCode: 156,
    issues: ["Duplicated validation logic"],
    lastModified: "2026-03-27"
  },
  {
    name: "DataTransformer.ts",
    path: "src/utils/DataTransformer.ts",
    aiProbability: 0.92,
    complexity: 58,
    linesOfCode: 423,
    issues: ["Excessive inline comments", "Over-abstracted", "Generic variable names", "Long functions"],
    lastModified: "2026-03-29"
  },
  {
    name: "ApiClient.ts",
    path: "src/api/ApiClient.ts",
    aiProbability: 0.45,
    complexity: 22,
    linesOfCode: 189,
    issues: [],
    lastModified: "2026-03-25"
  },
  {
    name: "FormValidator.ts",
    path: "src/validators/FormValidator.ts",
    aiProbability: 0.83,
    complexity: 31,
    linesOfCode: 134,
    issues: ["Duplicated validation logic"],
    lastModified: "2026-03-26"
  },
  {
    name: "CacheManager.ts",
    path: "src/cache/CacheManager.ts",
    aiProbability: 0.21,
    complexity: 18,
    linesOfCode: 98,
    issues: [],
    lastModified: "2026-03-24"
  },
  {
    name: "Logger.ts",
    path: "src/utils/Logger.ts",
    aiProbability: 0.67,
    complexity: 15,
    linesOfCode: 76,
    issues: ["Excessive inline comments"],
    lastModified: "2026-03-23"
  },
  {
    name: "ConfigLoader.ts",
    path: "src/config/ConfigLoader.ts",
    aiProbability: 0.34,
    complexity: 12,
    linesOfCode: 65,
    issues: [],
    lastModified: "2026-03-22"
  },
  {
    name: "EventHandler.ts",
    path: "src/events/EventHandler.ts",
    aiProbability: 0.78,
    complexity: 44,
    linesOfCode: 312,
    issues: ["Over-abstracted", "Generic variable names"],
    lastModified: "2026-03-21"
  },
  {
    name: "QueryBuilder.ts",
    path: "src/database/QueryBuilder.ts",
    aiProbability: 0.56,
    complexity: 28,
    linesOfCode: 198,
    issues: ["Long functions"],
    lastModified: "2026-03-20"
  }
];

// Overall health metrics
export const mockHealthMetrics: HealthMetrics = {
  overallScore: 72,
  aiCodeRatio: 0.34,
  totalFiles: 47,
  totalLines: 12847,
  avgComplexity: 28,
  duplicationScore: 65,
  commentDensity: 0.42
};

// Trend data for charts
export const mockTrendData: TrendData[] = [
  { date: "Jan 1", healthScore: 85, aiRatio: 12, complexity: 22 },
  { date: "Jan 15", healthScore: 82, aiRatio: 18, complexity: 24 },
  { date: "Feb 1", healthScore: 78, aiRatio: 24, complexity: 26 },
  { date: "Feb 15", healthScore: 75, aiRatio: 28, complexity: 27 },
  { date: "Mar 1", healthScore: 73, aiRatio: 32, complexity: 28 },
  { date: "Mar 15", healthScore: 72, aiRatio: 34, complexity: 28 }
];

// Code composition for pie chart
export const mockCodeComposition: CodeComposition[] = [
  { name: "AI Generated", value: 34, color: "#06b6d4" },
  { name: "Human Written", value: 52, color: "#22c55e" },
  { name: "Mixed/Modified", value: 14, color: "#f59e0b" }
];

// Simulate scanning a repository
export async function simulateScan(repoUrl: string): Promise<{
  files: FileAnalysis[];
  metrics: HealthMetrics;
  trends: TrendData[];
  composition: CodeComposition[];
}> {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  // Slightly vary the mock data based on repo URL
  const variance = (repoUrl.length % 20) / 100 - 0.1;
  
  return {
    files: mockFiles,
    metrics: {
      overallScore: Math.round(mockHealthMetrics.overallScore * (1 + variance)),
      aiCodeRatio: Math.min(1, mockHealthMetrics.aiCodeRatio * (1 + variance * 2)),
      totalFiles: mockHealthMetrics.totalFiles,
      totalLines: mockHealthMetrics.totalLines,
      avgComplexity: mockHealthMetrics.avgComplexity,
      duplicationScore: mockHealthMetrics.duplicationScore,
      commentDensity: mockHealthMetrics.commentDensity
    },
    trends: mockTrendData,
    composition: mockCodeComposition
  };
}

// Get risk level based on AI probability
export function getRiskLevel(aiProbability: number): "low" | "medium" | "high" {
  if (aiProbability < 0.4) return "low";
  if (aiProbability < 0.7) return "medium";
  return "high";
}

// Get health score color
export function getHealthColor(score: number): string {
  if (score >= 80) return "#22c55e";
  if (score >= 60) return "#f59e0b";
  return "#ef4444";
}
