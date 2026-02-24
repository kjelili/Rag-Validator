import React from 'react'
import { Shield, CheckCircle2, Zap, Lock, BarChart3, ArrowRight, Sparkles } from 'lucide-react'

export default function LandingPage({ setCurrentPage }) {
  return (
    <div className="min-h-screen bg-[#fafbfc]">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-primary-50/30 to-white">
        <div
          className="absolute inset-0 opacity-[0.07] bg-[length:24px_24px]"
          style={{
            backgroundImage: 'linear-gradient(to right, #0c4a6e 1px, transparent 1px), linear-gradient(to bottom, #0c4a6e 1px, transparent 1px)',
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 md:pt-28 pb-16 md:pb-24">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-primary-600/10 text-primary-800 border border-primary-200 px-4 py-2 rounded-full text-sm font-semibold mb-6 animate-fade-in">
              <Sparkles className="h-4 w-4 text-primary-600" aria-hidden />
              <span>AI Governance & Trust Platform</span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-gray-900 mb-5 text-balance tracking-tight animate-fade-in" style={{ animationDelay: '0.05s' }}>
              RAG Truth Validator™
            </h1>
            <p className="text-xl sm:text-2xl md:text-3xl text-gray-700 mb-6 font-medium animate-fade-in" style={{ animationDelay: '0.1s' }}>
              &ldquo;If it&apos;s not grounded, it&apos;s not allowed.&rdquo;
            </p>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed animate-fade-in" style={{ animationDelay: '0.15s' }}>
              Automated validation and observability for RAG systems. Transform AI from a black box into a glass box.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <button
                type="button"
                onClick={() => setCurrentPage('validator')}
                className="group bg-primary-600 text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-lg shadow-primary-500/25 hover:bg-primary-700 hover:shadow-xl hover:shadow-primary-500/30 focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 transform hover:-translate-y-0.5 transition-all duration-200 flex items-center gap-2 min-h-[48px] touch-manipulation"
              >
                <span>Get Started</span>
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" aria-hidden />
              </button>
              <button
                type="button"
                onClick={() => setCurrentPage('dashboard')}
                className="bg-white text-gray-800 border-2 border-gray-300 px-8 py-4 rounded-xl font-semibold text-lg hover:border-gray-400 hover:bg-gray-50 focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 transition-all duration-200 min-h-[48px] touch-manipulation"
              >
                View Dashboard
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              The Core Problem
            </h2>
            <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
              RAG systems appear reliable, but enterprises cannot prove what part of the answer came from which document.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
            {[
              {
                icon: Shield,
                title: 'Partial Grounding',
                description: 'LLMs may blend multiple documents incorrectly or inject prior training knowledge.',
                color: 'text-red-600',
              },
              {
                icon: Zap,
                title: 'Unverifiable Facts',
                description: 'Fabricated plausible but unverifiable facts that violate compliance or policy constraints.',
                color: 'text-amber-600',
              },
              {
                icon: Lock,
                title: 'Trust Gap',
                description: 'No way to prove whether every factual claim is supported by source documents.',
                color: 'text-primary-600',
              },
            ].map((item, index) => {
              const Icon = item.icon
              return (
                <div
                  key={index}
                  className="bg-gray-50 p-6 sm:p-8 rounded-2xl border border-gray-200 hover:shadow-lg hover:border-gray-300 transition-all duration-300 animate-slide-up opacity-0"
                  style={{ animationDelay: `${index * 0.08}s`, animationFillMode: 'both' }}
                >
                  <Icon className={`h-10 w-10 ${item.color} mb-4`} aria-hidden />
                  <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed text-sm sm:text-base">{item.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-16 sm:py-20 bg-gradient-to-br from-primary-50/50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              The Solution: Automated Semantic Forensics
            </h2>
            <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
              RAG Truth performs post-generation validation on every response before it reaches users.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { step: '01', title: 'Claim Decomposition', description: 'Break answers into atomic factual claims' },
              { step: '02', title: 'Grounding Verification', description: 'Verify each claim against source documents' },
              { step: '03', title: 'Risk Scoring', description: 'Compute grounding scores and classify risk levels' },
              { step: '04', title: 'Policy Enforcement', description: 'Block, warn, or annotate based on thresholds' },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl border border-gray-200 hover:border-primary-300 hover:shadow-lg transition-all duration-300"
              >
                <div className="text-primary-600 font-bold text-2xl mb-3">{item.step}</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Key Features
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                icon: CheckCircle2,
                title: 'Claim-Level Grounding',
                description: 'Each factual claim is independently verified against retrieved source chunks using semantic similarity and Natural Language Inference.',
                features: ['Atomic fact extraction', 'Semantic similarity matching', 'NLI-based verification'],
              },
              {
                icon: BarChart3,
                title: 'Grounding Score™',
                description: 'A normalized 0-100 score per answer, providing clear metrics for trust and compliance.',
                features: ['Weighted claim scoring', 'Risk level classification', 'Policy-based actions'],
              },
              {
                icon: Shield,
                title: 'Explainability Layer',
                description: 'Visual highlighting and citation confidence transforms AI from a black box into a glass box.',
                features: ['Color-coded claims', 'Evidence highlighting', 'One-click explanations'],
              },
              {
                icon: Lock,
                title: 'Policy & Guardrails',
                description: 'Configure rules to block, warn, or annotate responses based on grounding scores and claim types.',
                features: ['Customizable thresholds', 'Claim-type rules', 'Automated enforcement'],
              },
            ].map((item, index) => {
              const Icon = item.icon
              return (
                <div
                  key={index}
                  className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl border border-gray-200 hover:shadow-xl transition-shadow duration-300"
                >
                  <Icon className="h-8 w-8 text-primary-600 mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{item.title}</h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">{item.description}</p>
                  <ul className="space-y-2">
                    {item.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start space-x-2 text-sm text-gray-600">
                        <CheckCircle2 className="h-4 w-4 text-primary-600 mt-0.5 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-20 bg-gradient-to-r from-primary-600 to-primary-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6">
            Ready to build trust in your RAG systems?
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-primary-100 mb-6 sm:mb-8 max-w-2xl mx-auto">
            Start validating your AI responses today and ensure every claim is grounded in source documents.
          </p>
          <button
            type="button"
            onClick={() => setCurrentPage('validator')}
            className="bg-white text-primary-600 px-8 py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary-600 transform hover:-translate-y-0.5 transition-all duration-200 flex items-center gap-2 mx-auto min-h-[48px] touch-manipulation"
          >
            <span>Start Validating</span>
            <ArrowRight className="h-5 w-5" aria-hidden />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-10 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Shield className="h-6 w-6 text-primary-400" aria-hidden />
              <span className="text-xl font-bold text-white">RAG Truth Validator™</span>
            </div>
            <p className="text-sm mb-4">&ldquo;If it&apos;s not grounded, it&apos;s not allowed.&rdquo;</p>
            <p className="text-xs">© 2024 RAG Truth Validator. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
