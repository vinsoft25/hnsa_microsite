'use client';

import { useState } from 'react';
import { PATHWAY_STAGES } from '@/lib/constants';
import { ChevronDown } from '@/components/Icons';

interface PathwayTabsProps {
  activeStage: string;
  onStageChange: (stage: string) => void;
}

export default function PathwayTabs({ activeStage, onStageChange }: PathwayTabsProps) {
  return (
    <div className="flex flex-wrap gap-1 mb-6">
      {PATHWAY_STAGES.map((stage) => (
        <button
          key={stage.id}
          onClick={() => onStageChange(stage.id)}
          className={`flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded transition-colors ${
            activeStage === stage.id
              ? 'bg-[#C41E3A] text-white'
              : 'bg-white border border-[#E5E0D8] text-gray-600 hover:border-[#C41E3A] hover:text-[#C41E3A]'
          }`}
        >
          <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold ${
            activeStage === stage.id ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-500'
          }`}>
            {stage.number}
          </span>
          {stage.label}
        </button>
      ))}
    </div>
  );
}
