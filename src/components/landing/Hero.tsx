"use client";

import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <div className="relative overflow-hidden">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 via-blue-500/10 to-transparent" />
      
      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600">
            <svg 
              className="w-8 h-8 text-white" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0110.9 4.344L12 3.5l-9.9 9.9a2 2 0 01-2.83 0l-1.5-1.5a2 2 0 010-2.83L12 3.5z" />
            </svg>
          </div>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400">
            AI Code Health
          </span>
          <br />
          <span className="text-slate-300">Monitor</span>
        </h1>
        
        <p className="text-xl text-slate-400 max-w-2xl mb-8">
          Detect AI-generated code patterns, visualize code health, and identify technical debt before it compounds. 
          Studies show <span className="text-cyan-400 font-semibold">45% of AI code</span> contains vulnerabilities.
        </p>

        <div className="flex flex-wrap gap-4 text-sm text-slate-500">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500" />
            <span>Privacy-first (local analysis)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-blue-500" />
            <span>No API keys required</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-purple-500" />
            <span>Open source</span>
          </div>
        </div>
      </div>
    </div>
  );
}
