'use client';

import { Scenario } from '@/lib/types';
import { Card } from '@/components/ui/Card';
import { Badge, RiskBadge, ESGBadge, EPCBadge } from '@/components/ui/Badge';
import { formatCurrency, formatPercentage } from '@/lib/calculations';
import { TrendingUp, Clock, AlertTriangle } from 'lucide-react';

interface Props {
  scenario: Scenario;
  isRecommended?: boolean;
}

export function ScenarioCard({ scenario, isRecommended = false }: Props) {
  return (
    <Card
      variant={isRecommended ? 'gold' : 'elevated'}
      padding="lg"
      className={`relative ${isRecommended ? 'ring-2 ring-[#c9a66b] shadow-gold-strong' : ''}`}
    >
      {isRecommended && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <Badge variant="gold" size="md">
            Recommended
          </Badge>
        </div>
      )}

      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <span className="w-10 h-10 rounded-full bg-[#c9a66b]/10 flex items-center justify-center text-[#c9a66b] font-light text-lg">
            {scenario.id}
          </span>
          <div>
            <h3 className="text-lg font-light text-[#fafafa]">
              {scenario.name}
            </h3>
          </div>
        </div>
        <p className="text-sm text-[#888] mt-2">
          {scenario.description}
        </p>
      </div>

      {/* Key Metrics */}
      <div className="space-y-4 mb-6">
        <div className="flex justify-between items-center py-2 border-b border-[#1a1a1a]">
          <span className="text-[#888]">Capital Required</span>
          <span className="text-[#fafafa] font-light">
            {formatCurrency(scenario.capitalRequired)}
          </span>
        </div>
        <div className="flex justify-between items-center py-2 border-b border-[#1a1a1a]">
          <span className="text-[#888]">Annual Income</span>
          <span className="text-[#fafafa] font-light">
            {formatCurrency(scenario.projectedAnnualIncome)}
          </span>
        </div>
        <div className="flex justify-between items-center py-2 border-b border-[#1a1a1a]">
          <span className="text-[#888]">Net Yield</span>
          <span className="text-success font-light">
            {formatPercentage(scenario.netYield)}
          </span>
        </div>
        <div className="flex justify-between items-center py-2 border-b border-[#1a1a1a]">
          <span className="text-[#888] flex items-center gap-1">
            <TrendingUp className="w-4 h-4" />
            IRR (10-year)
          </span>
          <span className="text-[#c9a66b] font-light text-lg">
            {formatPercentage(scenario.irr)}
          </span>
        </div>
      </div>

      {/* Badges */}
      <div className="flex flex-wrap gap-2 mb-6">
        <ESGBadge grade={scenario.esgScore} />
        <EPCBadge rating={scenario.epcRatingAchieved} />
        <RiskBadge level={scenario.riskRating} />
      </div>

      {/* Timeline & Complexity */}
      <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[#1a1a1a]">
        <div>
          <div className="flex items-center gap-1 text-[#555] text-xs mb-1">
            <Clock className="w-3 h-3" />
            Timeline
          </div>
          <span className="text-[#fafafa] font-medium">
            {scenario.timeline} months
          </span>
        </div>
        <div>
          <div className="flex items-center gap-1 text-[#555] text-xs mb-1">
            <AlertTriangle className="w-3 h-3" />
            Complexity
          </div>
          <span className="text-[#fafafa] font-medium">
            {scenario.complexityRating}
          </span>
        </div>
      </div>

      {/* Payback */}
      <div className="mt-4 pt-4 border-t border-[#1a1a1a]">
        <div className="flex justify-between items-center">
          <span className="text-[#888] text-sm">Payback Period</span>
          <span className="text-[#fafafa] font-medium">
            {scenario.paybackPeriod.toFixed(1)} years
          </span>
        </div>
      </div>

      {/* MEES Compliance */}
      <div className="mt-4">
        <div className="flex items-center gap-2">
          <span
            className={`w-2 h-2 rounded-full ${
              scenario.meesCompliant ? 'bg-success' : 'bg-danger'
            }`}
          />
          <span className="text-sm text-[#888]">
            {scenario.meesCompliant ? 'MEES Compliant' : 'MEES Non-Compliant'}
          </span>
        </div>
      </div>
    </Card>
  );
}

export default ScenarioCard;
