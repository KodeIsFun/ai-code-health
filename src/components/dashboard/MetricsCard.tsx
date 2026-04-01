"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface MetricsCardProps {
  title: string;
  value: string | number;
  description?: string;
  icon?: React.ReactNode;
  trend?: {
    value: number;
    label: string;
  };
}

export function MetricsCard({ title, value, description, icon, trend }: MetricsCardProps) {
  return (
    <Card className="bg-slate-900 border-slate-700">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-slate-400 text-sm font-medium">
          {title}
        </CardTitle>
        {icon && <span className="text-slate-500">{icon}</span>}
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-bold text-slate-100">
          {value}
        </div>
        {(description || trend) && (
          <div className="mt-2 flex items-center gap-2">
            {trend && (
              <span className={`text-sm font-medium ${trend.value >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                {trend.value >= 0 ? '↑' : '↓'} {Math.abs(trend.value)}%
              </span>
            )}
            {description && (
              <span className="text-slate-500 text-sm">
                {description}
              </span>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
