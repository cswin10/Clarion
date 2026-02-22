'use client';

import { useEffect, useState, useRef } from 'react';
import Link from 'next/link';
import {
  Building2,
  ArrowUpRight,
  ArrowDown,
  Clock,
  Users,
  FileX,
  Leaf,
  AlertTriangle,
  Target,
  BarChart3,
  Shield,
  FileText,
  CheckCircle,
  ChevronRight,
  Mail,
} from 'lucide-react';

function useInView(options = {}) {
  const ref = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsInView(true);
      }
    }, { threshold: 0.1, ...options });

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [options]);

  return { ref, isInView };
}

export default function PitchDeckPage() {
  const [mounted, setMounted] = useState(false);

  const problem = useInView();
  const market = useInView();
  const gap = useInView();
  const product = useInView();
  const howItWorks = useInView();
  const output = useInView();
  const metrics = useInView();
  const positioning = useInView();
  const audience = useInView();
  const traction = useInView();
  const roadmap = useInView();
  const business = useInView();
  const ask = useInView();
  const contact = useInView();

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#fafafa] overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-white/5">
        <div className="flex justify-between items-center px-6 md:px-12 py-5">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded bg-[#c9a66b]/10 flex items-center justify-center">
              <Building2 className="w-4 h-4 text-[#c9a66b]" />
            </div>
            <span className="text-lg tracking-[0.15em] font-light">CLARION</span>
          </div>
          <div className="flex items-center gap-8">
            <Link
              href="/"
              className="hidden md:block text-sm text-[#888] hover:text-white transition-colors"
            >
              Home
            </Link>
            <Link
              href="/login"
              className="text-sm px-5 py-2 rounded-full border border-[#333] hover:border-[#c9a66b] hover:text-[#c9a66b] transition-all"
            >
              Sign In
            </Link>
          </div>
        </div>
      </nav>

      {/* SLIDE 1: Title */}
      <section className="relative min-h-screen flex flex-col justify-center pt-20 pb-24 px-6 md:px-12">
        <div className="absolute top-24 right-12 md:right-24 w-px h-[30vh] bg-gradient-to-b from-[#c9a66b]/30 to-transparent" />
        <div className="absolute bottom-32 left-12 md:left-24 w-[15vw] h-px bg-gradient-to-r from-[#c9a66b]/30 to-transparent" />

        <div className="max-w-5xl">
          <div className={`mb-8 transition-all duration-700 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <span className="text-sm text-[#c9a66b] tracking-wider">INVESTOR DECK</span>
          </div>

          <h1 className={`text-[11vw] md:text-[7vw] leading-[0.9] font-extralight tracking-tight mb-8 transition-all duration-1000 delay-100 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            CLARION
          </h1>

          <p className={`text-2xl md:text-3xl font-extralight text-[#888] mb-4 transition-all duration-1000 delay-300 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            Feasibility Analysis <span className="italic font-normal text-[#c9a66b]">in Hours, Not Weeks</span>
          </p>

          <p className={`text-lg text-[#666] font-light max-w-xl leading-relaxed mb-12 transition-all duration-1000 delay-500 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            AI-powered scenario modelling for commercial real estate
          </p>

          <div className={`transition-all duration-1000 delay-700 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <Link
              href="#problem"
              className="group inline-flex items-center gap-3 px-8 py-4 border border-[#333] text-white rounded-full hover:border-[#c9a66b] hover:text-[#c9a66b] transition-all"
            >
              View Deck
              <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
            </Link>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#444]">
          <span className="text-xs tracking-wider">SCROLL</span>
          <ArrowDown className="w-4 h-4 animate-bounce" />
        </div>
      </section>

      {/* SLIDE 2: The Problem */}
      <section id="problem" ref={problem.ref} className="py-32 px-6 md:px-12 border-t border-[#1a1a1a]">
        <div className={`max-w-5xl transition-all duration-1000 ${problem.isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          <span className="text-sm text-[#666] tracking-wider">THE PROBLEM</span>
          <h2 className="text-3xl md:text-5xl font-extralight mt-4 mb-16 leading-tight">
            Feasibility analysis is <span className="text-[#c9a66b]">the bottleneck.</span>
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Clock, text: '6-10 weeks for a complete study' },
              { icon: Users, text: '5+ consultants working in silos, producing separate reports' },
              { icon: FileX, text: 'No comparability between scenarios or buildings' },
              { icon: Leaf, text: 'ESG bolted on late, causing expensive redesigns' },
              { icon: AlertTriangle, text: 'Outputs require interpretation before ICs can act' },
              { icon: Target, text: 'MEES deadlines approaching with no clear compliance pathway' },
            ].map((item, i) => (
              <div
                key={i}
                className={`p-6 rounded-2xl border border-[#1a1a1a] bg-[#0f0f0f]/50 transition-all duration-700`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <item.icon className="w-6 h-6 text-[#c9a66b] mb-4" />
                <p className="text-[#888] font-light leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 p-8 rounded-2xl border border-[#c9a66b]/20 bg-[#c9a66b]/5">
            <p className="text-xl font-light text-[#fafafa] leading-relaxed">
              Every week of delay is a missed opportunity or a competitor closing first.
            </p>
          </div>
        </div>
      </section>

      {/* SLIDE 3: Market Opportunity */}
      <section ref={market.ref} className="py-32 px-6 md:px-12 border-t border-[#1a1a1a]">
        <div className={`max-w-5xl transition-all duration-1000 ${market.isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          <span className="text-sm text-[#666] tracking-wider">THE MARKET OPPORTUNITY</span>
          <h2 className="text-3xl md:text-5xl font-extralight mt-4 mb-16 leading-tight">
            <span className="text-[#c9a66b]">&euro;3.2 trillion</span> of European CRE needs repositioning.
          </h2>

          <div className="grid md:grid-cols-2 gap-12">
            {[
              { stat: '85%', desc: 'of buildings that will exist in 2050 are already built' },
              { stat: 'EPC B/C', desc: 'required by MEES regulations by 2027-2030' },
              { stat: 'Direct', desc: 'ESG compliance impact on financing terms and exit values' },
              { stat: 'Faster', desc: 'Institutional investors demanding more defensible underwriting' },
            ].map((item, i) => (
              <div
                key={i}
                className="border-l border-[#222] pl-6"
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <span className="text-3xl font-extralight text-[#c9a66b]">{item.stat}</span>
                <p className="mt-2 text-[#888] font-light">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 flex items-center gap-8">
            <div className="w-24 h-px bg-[#333]" />
            <p className="text-[#666] font-light">
              The tools haven&apos;t kept up. Feasibility is still done with spreadsheets, PDFs, and guesswork.
            </p>
          </div>
        </div>
      </section>

      {/* SLIDE 4: Existing Solutions */}
      <section ref={gap.ref} className="py-32 px-6 md:px-12 border-t border-[#1a1a1a]">
        <div className={`max-w-5xl transition-all duration-1000 ${gap.isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          <span className="text-sm text-[#666] tracking-wider">COMPETITIVE LANDSCAPE</span>
          <h2 className="text-3xl md:text-4xl font-extralight mt-4 mb-16">
            Existing solutions <span className="text-[#c9a66b]">fall short.</span>
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px]">
              <thead>
                <tr className="border-b border-[#222]">
                  <th className="py-4 pr-6 text-left text-sm font-light text-[#888]">Category</th>
                  <th className="py-4 pr-6 text-left text-sm font-light text-[#888]">Players</th>
                  <th className="py-4 text-left text-sm font-light text-[#888]">The Gap</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { category: 'Financial Modelling', players: 'Argus, EstateMaster', gap: 'No ESG, no recommendations, just calculators' },
                  { category: 'ESG / Retrofit', players: 'BuildingMinds, Optiml', gap: 'No financial integration, stops at "measures"' },
                  { category: 'Deal Underwriting', players: 'Cambio', gap: 'New builds focused, limited existing asset depth' },
                ].map((row, i) => (
                  <tr key={i} className="border-b border-[#1a1a1a]">
                    <td className="py-4 pr-6 text-[#fafafa] font-light">{row.category}</td>
                    <td className="py-4 pr-6 text-[#888] font-light">{row.players}</td>
                    <td className="py-4 text-[#666] font-light">{row.gap}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-16 p-8 rounded-2xl border border-[#c9a66b]/20 bg-[#c9a66b]/5">
            <p className="text-lg font-light text-[#fafafa] mb-2">The intersection is unowned:</p>
            <p className="text-[#c9a66b] font-light">
              Existing-building repositioning + institutional-grade evidence + execution-ready outputs
            </p>
          </div>
        </div>
      </section>

      {/* SLIDE 5: Introducing Clarion */}
      <section ref={product.ref} className="py-32 px-6 md:px-12 border-t border-[#1a1a1a] relative">
        <div className="absolute top-32 right-12 text-[18vw] font-extralight text-[#0f0f0f] select-none pointer-events-none">
          05
        </div>

        <div className={`max-w-5xl transition-all duration-1000 ${product.isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          <span className="text-sm text-[#666] tracking-wider">THE PRODUCT</span>
          <h2 className="text-3xl md:text-5xl font-extralight mt-4 mb-6 leading-tight">
            Introducing <span className="italic font-normal text-[#c9a66b]">Clarion</span>
          </h2>
          <p className="text-xl text-[#888] font-light mb-16 max-w-2xl">
            One platform. Structured inputs. Intelligent analysis. Clear recommendations.
          </p>

          <p className="text-lg text-[#666] font-light mb-12">
            From building assessment to board-ready documentation in <span className="text-[#c9a66b]">24 hours</span>.
          </p>

          <div className="grid md:grid-cols-5 gap-6">
            {[
              { icon: Building2, label: '5 structured input forms' },
              { icon: BarChart3, label: '3 scenarios generated automatically' },
              { icon: Target, label: 'Full financial modelling (IRR, NPV, Yield, Payback)' },
              { icon: Shield, label: 'MEES compliance pathway analysis' },
              { icon: FileText, label: 'IC-ready PDF export' },
            ].map((item, i) => (
              <div
                key={i}
                className="p-6 rounded-2xl border border-[#1a1a1a] bg-[#0f0f0f]/50 text-center"
              >
                <div className="w-12 h-12 rounded-xl bg-[#c9a66b]/10 flex items-center justify-center mb-4 mx-auto">
                  <item.icon className="w-6 h-6 text-[#c9a66b]" />
                </div>
                <p className="text-sm text-[#888] font-light">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SLIDE 6: How It Works */}
      <section ref={howItWorks.ref} className="py-32 px-6 md:px-12 border-t border-[#1a1a1a]">
        <div className={`max-w-5xl transition-all duration-1000 ${howItWorks.isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          <span className="text-sm text-[#666] tracking-wider">THE PROCESS</span>
          <h2 className="text-3xl md:text-4xl font-extralight mt-4 mb-16">How it works</h2>

          <div className="space-y-12">
            {[
              { stage: 'Assess', desc: 'Complete five structured forms: Building Condition, Planning Context, MEP Systems, Financial Parameters, ESG Compliance.' },
              { stage: 'Generate', desc: 'AI analyses inputs and generates three complete scenarios with financial projections, risk assessments, and narrative explanations.' },
              { stage: 'Compare', desc: 'Review scenarios side-by-side. Understand IRR/yield trade-offs. See exactly why each option scores the way it does.' },
              { stage: 'Present', desc: 'Export professional PDF documentation ready for investment committees, board papers, or stakeholder presentations.' },
            ].map((step, i) => (
              <div
                key={i}
                className={`flex gap-6 group transition-all duration-700 ${
                  howItWorks.isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${i * 150}ms` }}
              >
                <div className="w-16 h-16 rounded-full border border-[#333] flex items-center justify-center text-lg text-[#666] group-hover:border-[#c9a66b] group-hover:text-[#c9a66b] transition-colors shrink-0">
                  {String(i + 1).padStart(2, '0')}
                </div>
                <div className="pt-2">
                  <h4 className="font-light text-xl mb-3 group-hover:text-[#c9a66b] transition-colors uppercase tracking-wider">{step.stage}</h4>
                  <p className="text-[#777] font-light leading-relaxed max-w-xl">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SLIDE 7: The Output */}
      <section ref={output.ref} className="py-32 px-6 md:px-12 border-t border-[#1a1a1a]">
        <div className={`max-w-5xl transition-all duration-1000 ${output.isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          <span className="text-sm text-[#666] tracking-wider">THE OUTPUT</span>
          <h2 className="text-3xl md:text-4xl font-extralight mt-4 mb-16">
            Three scenarios, <span className="text-[#c9a66b]">fully modelled</span>
          </h2>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {[
              { name: 'Hold & Maintain', desc: 'Minimal intervention, current use, compliance-only works' },
              { name: 'Refurbishment', desc: 'Moderate investment, repositioning, target modern standards' },
              { name: 'Redevelopment', desc: 'Significant investment, change of use, maximum value extraction' },
            ].map((scenario, i) => (
              <div key={i} className="p-8 rounded-2xl border border-[#1a1a1a] bg-[#0f0f0f]/50">
                <h3 className="text-lg font-light text-[#c9a66b] mb-4">{scenario.name}</h3>
                <p className="text-[#888] font-light leading-relaxed">{scenario.desc}</p>
              </div>
            ))}
          </div>

          <div className="p-8 rounded-2xl border border-[#1a1a1a] bg-[#0f0f0f]/50">
            <h3 className="font-light text-[#fafafa] mb-6">Each scenario includes:</h3>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                'Capital expenditure breakdown',
                'Projected income and yields',
                'IRR over 5/10 year horizons',
                'Risk rating (planning, execution, market, ESG)',
                'MEES compliance pathway',
                'AI-generated narrative explaining the trade-offs',
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle className="w-4 h-4 text-[#c9a66b] shrink-0" />
                  <span className="text-[#888] font-light">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SLIDE 8: Key Metrics */}
      <section ref={metrics.ref} className="py-32 px-6 md:px-12 border-t border-[#1a1a1a]">
        <div className={`max-w-5xl transition-all duration-1000 ${metrics.isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          <span className="text-sm text-[#666] tracking-wider">KEY METRICS</span>
          <h2 className="text-3xl md:text-4xl font-extralight mt-4 mb-16">By the numbers</h2>

          <div className="grid md:grid-cols-4 gap-12 md:gap-8">
            {[
              { value: '80%', label: 'Time reduction', sublabel: 'vs traditional feasibility' },
              { value: '5', label: 'Structured assessments', sublabel: 'Input forms' },
              { value: '3', label: 'Scenarios generated', sublabel: 'Per property' },
              { value: '24hr', label: 'To IC-ready docs', sublabel: 'From first input to PDF export' },
            ].map((stat, i) => (
              <div
                key={i}
                className={`border-l border-[#222] pl-6 transition-all duration-700 ${
                  metrics.isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <span className="text-4xl md:text-5xl font-extralight text-[#c9a66b]">{stat.value}</span>
                <p className="mt-3 text-white font-light">{stat.label}</p>
                <p className="mt-1 text-sm text-[#555]">{stat.sublabel}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SLIDE 9: Competitive Positioning */}
      <section ref={positioning.ref} className="py-32 px-6 md:px-12 border-t border-[#1a1a1a]">
        <div className={`max-w-5xl transition-all duration-1000 ${positioning.isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          <span className="text-sm text-[#666] tracking-wider">COMPETITIVE POSITIONING</span>
          <h2 className="text-3xl md:text-4xl font-extralight mt-4 mb-16">
            Clarion owns <span className="text-[#c9a66b]">the intersection.</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-12 mb-16">
            <div>
              <p className="text-[#888] font-light leading-relaxed mb-8">
                Traditional feasibility tools are calculators. ESG platforms stop at recommendations. Nobody delivers:
              </p>
              <div className="space-y-4">
                {[
                  'Institutional-grade financial modelling',
                  'Integrated ESG and compliance analysis',
                  'AI-powered scenario generation',
                  'Board-ready documentation output',
                  'Built for existing buildings, not just new developments',
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle className="w-4 h-4 text-[#c9a66b] shrink-0" />
                    <span className="text-[#fafafa] font-light">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="p-8 rounded-2xl border border-[#c9a66b]/20 bg-[#c9a66b]/5 flex items-center">
              <p className="text-xl font-light leading-relaxed">
                We&apos;re not competing with Argus. We&apos;re <span className="text-[#c9a66b]">replacing the 6-week consultant process.</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SLIDE 10: Who It's For */}
      <section ref={audience.ref} className="py-32 px-6 md:px-12 border-t border-[#1a1a1a]">
        <div className={`max-w-5xl transition-all duration-1000 ${audience.isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          <span className="text-sm text-[#666] tracking-wider">TARGET AUDIENCE</span>
          <h2 className="text-3xl md:text-4xl font-extralight mt-4 mb-16">Who it&apos;s for</h2>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              { title: 'Institutional Investors & Asset Managers', desc: 'IC-ready packs, full audit trails, defensible outputs, portfolio-level analysis' },
              { title: 'Private Equity (REPE)', desc: 'Base/downside/upside cases, exit positioning, execution gating' },
              { title: 'Family Offices', desc: 'Simplified intake, values alignment, principal briefings' },
              { title: 'Private Landlords', desc: 'Compliance-first dashboard, simple ROI, contractor-ready outputs' },
            ].map((item, i) => (
              <div
                key={i}
                className="p-8 rounded-2xl border border-[#1a1a1a] hover:border-[#2a2a2a] bg-[#0f0f0f]/50 transition-all"
              >
                <h3 className="text-lg font-light text-[#c9a66b] mb-4">{item.title}</h3>
                <p className="text-[#888] font-light leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex items-center gap-8">
            <div className="w-24 h-px bg-[#333]" />
            <span className="text-[#666] font-light tracking-wider">Same engine. Tailored experience.</span>
          </div>
        </div>
      </section>

      {/* SLIDE 11: Traction */}
      <section ref={traction.ref} className="py-32 px-6 md:px-12 border-t border-[#1a1a1a]">
        <div className={`max-w-5xl transition-all duration-1000 ${traction.isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          <span className="text-sm text-[#666] tracking-wider">TRACTION & VALIDATION</span>
          <h2 className="text-3xl md:text-4xl font-extralight mt-4 mb-16">Where we are today</h2>

          <div className="space-y-6">
            {[
              'Working platform built and deployed',
              'Landing page live at clarion.app',
              'Detailed product roadmap developed with institutional input',
              'Multiple feature requests from prospective institutional users',
              'Ready for pilot deployments',
            ].map((item, i) => (
              <div
                key={i}
                className={`flex items-center gap-4 transition-all duration-700 ${
                  traction.isInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
                }`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div className="w-3 h-3 rounded-full bg-[#c9a66b]" />
                <span className="text-lg text-[#fafafa] font-light">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SLIDE 12: Roadmap */}
      <section ref={roadmap.ref} className="py-32 px-6 md:px-12 border-t border-[#1a1a1a]">
        <div className={`max-w-5xl transition-all duration-1000 ${roadmap.isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          <span className="text-sm text-[#666] tracking-wider">PRODUCT ROADMAP</span>
          <h2 className="text-3xl md:text-4xl font-extralight mt-4 mb-16">What&apos;s ahead</h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                phase: 'Now',
                label: 'Core Platform',
                items: ['Structured intake and scenario generation', 'Financial modelling and risk scoring', 'MEES compliance analysis', 'IC-ready PDF exports'],
              },
              {
                phase: 'Next',
                label: 'Q2-Q3 2026',
                items: ['Document-to-model AI extraction', 'Sensitivity analysis and stress testing', 'Capital stack and financing optimizer', 'Portfolio batch mode'],
              },
              {
                phase: 'Future',
                label: 'Q4 2026+',
                items: ['BIM/Digital Twin integration', 'Market data feeds', 'Multi-language (German, French)', 'White-label deployments'],
              },
            ].map((col, i) => (
              <div key={i} className="p-8 rounded-2xl border border-[#1a1a1a] bg-[#0f0f0f]/50">
                <div className="mb-6">
                  <span className="text-[#c9a66b] text-sm tracking-wider uppercase">{col.phase}</span>
                  <p className="text-[#888] font-light text-sm mt-1">{col.label}</p>
                </div>
                <div className="space-y-3">
                  {col.items.map((item, j) => (
                    <div key={j} className="flex items-start gap-3">
                      <ChevronRight className="w-4 h-4 text-[#c9a66b] shrink-0 mt-0.5" />
                      <span className="text-[#888] font-light text-sm">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SLIDE 13: Business Model */}
      <section ref={business.ref} className="py-32 px-6 md:px-12 border-t border-[#1a1a1a]">
        <div className={`max-w-5xl transition-all duration-1000 ${business.isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          <span className="text-sm text-[#666] tracking-wider">BUSINESS MODEL</span>
          <h2 className="text-3xl md:text-4xl font-extralight mt-4 mb-16">Revenue streams</h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'SaaS Subscription',
                lines: ['Per-seat licensing for asset managers and investment teams', 'Tiered by portfolio size and feature access'],
              },
              {
                title: 'Per-Analysis Fees',
                lines: ['Pay-per-use model for occasional users', 'White-label for consultancies to resell'],
              },
              {
                title: 'Enterprise Licensing',
                lines: ['Custom deployments for large institutions', 'API access for integration with existing systems'],
              },
            ].map((stream, i) => (
              <div key={i} className="p-8 rounded-2xl border border-[#1a1a1a] bg-[#0f0f0f]/50">
                <span className="text-[#c9a66b] text-2xl font-extralight">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="text-lg font-light text-[#fafafa] mt-4 mb-4">{stream.title}</h3>
                <div className="space-y-2">
                  {stream.lines.map((line, j) => (
                    <p key={j} className="text-sm text-[#888] font-light">{line}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SLIDE 14: The Ask */}
      <section ref={ask.ref} className="py-32 px-6 md:px-12 border-t border-[#1a1a1a]">
        <div className={`max-w-5xl transition-all duration-1000 ${ask.isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          <span className="text-sm text-[#666] tracking-wider">THE ASK</span>
          <h2 className="text-3xl md:text-5xl font-extralight mt-4 mb-6 leading-tight">
            We&apos;re seeking a partner to bring <span className="text-[#c9a66b]">Clarion to market.</span>
          </h2>

          <div className="overflow-x-auto mt-16">
            <table className="w-full min-w-[500px]">
              <thead>
                <tr className="border-b border-[#222]">
                  <th className="py-4 pr-6 text-left text-sm font-light text-[#888]">Structure</th>
                  <th className="py-4 pr-6 text-left text-sm font-light text-[#888]">What You Bring</th>
                  <th className="py-4 text-left text-sm font-light text-[#888]">What We Bring</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { structure: 'Investment', you: 'Capital for go-to-market', we: 'Platform, development, AI' },
                  { structure: 'Licensing', you: 'Clients, distribution', we: 'Technology, support' },
                  { structure: 'Partnership', you: 'Industry credibility, network', we: 'Product, ongoing development' },
                ].map((row, i) => (
                  <tr key={i} className="border-b border-[#1a1a1a]">
                    <td className="py-4 pr-6 text-[#c9a66b] font-light">{row.structure}</td>
                    <td className="py-4 pr-6 text-[#fafafa] font-light">{row.you}</td>
                    <td className="py-4 text-[#888] font-light">{row.we}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-16 p-8 rounded-2xl border border-[#c9a66b]/20 bg-[#c9a66b]/5">
            <p className="text-xl font-light text-[#fafafa]">
              We have the product. <span className="text-[#c9a66b]">We need the clients.</span>
            </p>
          </div>
        </div>
      </section>

      {/* SLIDE 15: Contact */}
      <section ref={contact.ref} className="py-32 md:py-48 px-6 md:px-12 text-center relative border-t border-[#1a1a1a]">
        <div className="absolute top-16 left-12 w-12 h-px bg-[#c9a66b]/30" />
        <div className="absolute top-16 left-12 w-px h-12 bg-[#c9a66b]/30" />
        <div className="absolute bottom-16 right-12 w-12 h-px bg-[#c9a66b]/30" />
        <div className="absolute bottom-16 right-12 w-px h-12 bg-[#c9a66b]/30" />

        <div className={`transition-all duration-1000 ${contact.isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          <div className="flex items-center justify-center gap-3 mb-8">
            <div className="w-10 h-10 rounded bg-[#c9a66b]/10 flex items-center justify-center">
              <Building2 className="w-5 h-5 text-[#c9a66b]" />
            </div>
            <span className="text-2xl tracking-[0.15em] font-light">CLARION</span>
          </div>

          <p className="text-[#888] font-light mb-12">
            Feasibility Analysis in Hours, Not Weeks
          </p>

          <div className="space-y-2 mb-12">
            <p className="text-[#fafafa] font-light text-lg">Charlie Swinhoe</p>
            <p className="text-[#888] font-light">Dizzy Otter Ltd</p>
            <a
              href="mailto:studio@dizzyotter.com"
              className="inline-flex items-center gap-2 text-[#c9a66b] hover:text-[#d4b67a] transition-colors font-light"
            >
              <Mail className="w-4 h-4" />
              studio@dizzyotter.com
            </a>
          </div>

          <Link
            href="/login"
            className="group inline-flex items-center gap-4 px-10 py-5 bg-[#c9a66b] text-[#0a0a0a] font-medium rounded-full hover:bg-[#d4b67a] transition-all"
          >
            <span>Request a Demo</span>
            <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 md:px-12 border-t border-[#1a1a1a]">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 rounded bg-[#c9a66b]/10 flex items-center justify-center">
              <Building2 className="w-3 h-3 text-[#c9a66b]" />
            </div>
            <span className="text-sm tracking-[0.15em] font-light">CLARION</span>
          </div>
          <div className="flex gap-8 text-xs text-[#666]">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <Link href="/login" className="hover:text-white transition-colors">Sign In</Link>
          </div>
          <span className="text-xs text-[#444]">&copy; {new Date().getFullYear()} Clarion. All rights reserved.</span>
        </div>
      </footer>
    </div>
  );
}
