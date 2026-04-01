"use client";

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { TrendData } from "@/lib/mock-data";

interface ComplexityTrendChartProps {
  data: TrendData[];
}

export function ComplexityTrendChart({ data }: ComplexityTrendChartProps) {
  return (
    <div className="h-[300px]">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
          <XAxis 
            dataKey="date" 
            stroke="#94a3b8"
            tick={{ fill: '#94a3b8' }}
          />
          <YAxis 
            stroke="#94a3b8"
            tick={{ fill: '#94a3b8' }}
          />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: '#1e293b', 
              border: '1px solid #334155',
              borderRadius: '8px',
              color: '#e2e8f0'
            }}
          />
          <Legend 
            formatter={(value) => <span className="text-slate-300">{value}</span>}
          />
          <Line 
            type="monotone" 
            dataKey="healthScore" 
            stroke="#22c55e" 
            strokeWidth={2}
            name="Health Score"
            dot={{ fill: '#22c55e' }}
          />
          <Line 
            type="monotone" 
            dataKey="aiRatio" 
            stroke="#f59e0b" 
            strokeWidth={2}
            name="AI Code %"
            dot={{ fill: '#f59e0b' }}
          />
          <Line 
            type="monotone" 
            dataKey="complexity" 
            stroke="#3b82f6" 
            strokeWidth={2}
            name="Complexity"
            dot={{ fill: '#3b82f6' }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
