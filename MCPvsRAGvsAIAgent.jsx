import React, { useState, useEffect } from ‘react’;

export default function LinkedInPost() {
const [activeTab, setActiveTab] = useState(0);
const [animateIn, setAnimateIn] = useState(true);

useEffect(() => {
const interval = setInterval(() => {
setAnimateIn(false);
setTimeout(() => {
setActiveTab((prev) => (prev + 1) % 3);
setAnimateIn(true);
}, 300);
}, 5000);
return () => clearInterval(interval);
}, []);

const concepts = [
{
title: “MCP”,
fullName: “Model Context Protocol”,
color: “from-blue-50 to-blue-100”,
accentColor: “#3B82F6”,
description: “The ‘Universal Adapter’”,
details: “Enables AI models to connect to external tools and services through standardized interfaces. Think of it as a translator between AI and the real world.”,
example: “AI ↔️ [Database, Calendar, Email, Custom APIs]”,
bestFor: [“Multi-tool Integration”, “API Orchestration”, “Real-time Data”],
insight: “MCP is the plumbing that lets AI talk to the world. It’s the universal adapter that connects intelligence to tools.”
},
{
title: “RAG”,
fullName: “Retrieval Augmented Generation”,
color: “from-purple-50 to-purple-100”,
accentColor: “#A855F7”,
description: “The ‘Knowledge Lookup’”,
details: “Retrieves relevant information from a knowledge base before generating responses. AI gets facts first, then creates better answers with current, accurate data.”,
example: “Query → Search Knowledge Base → Generate Answer”,
bestFor: [“Accuracy Critical”, “Current Data”, “Q&A Systems”],
insight: “RAG is about giving AI better information before it answers. Accurate data in = smarter answers out.”
},
{
title: “AI Agent”,
fullName: “Autonomous Agent”,
color: “from-green-50 to-green-100”,
accentColor: “#10B981”,
description: “The ‘Autonomous Problem-Solver’”,
details: “Self-directed system that perceives environment, makes decisions, and takes actions to achieve goals. Combines tools, reasoning, and iteration to solve complex tasks.”,
example: “Plan → Act → Observe → Reason → Repeat”,
bestFor: [“Complex Tasks”, “Multi-step Problems”, “Autonomous Execution”],
insight: “AI Agents are the complete package: they plan, act, observe, and reason—solving problems end-to-end without human micro-management.”
}
];

const current = concepts[activeTab];

return (
<div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 p-4 md:p-6 flex items-center justify-center font-sans">
<div className="max-w-2xl w-full">
{/* LinkedIn Post Container */}
<div className="bg-white rounded-lg shadow-2xl overflow-hidden">
{/* LinkedIn Header */}
<div className="bg-gradient-to-r from-slate-50 to-slate-100 p-6 border-b border-slate-200">
<div className="flex items-center gap-4 mb-4">
<div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
J
</div>
<div>
<p className="font-bold text-slate-900">Jamuna</p>
<p className="text-sm text-slate-600">.NET Developer | Leadership Growth | AI Enthusiast</p>
</div>
</div>
<p className="text-slate-700 text-sm">Now</p>
</div>

```
      {/* Post Content */}
      <div className="p-6 md:p-8">
        <div className="mb-8">
          <h2 className="text-xl md:text-2xl font-bold text-slate-900 mb-3">
            🧠 MCP vs RAG vs AI Agents: What's the Difference?
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4 text-sm md:text-base">
            Confused about these AI concepts? You're not alone! Let me break down three game-changing technologies that are reshaping how AI systems work:
          </p>
        </div>

        {/* Main Infographic Container */}
        <div className="bg-gradient-to-b from-slate-50 to-slate-100 rounded-2xl p-6 md:p-8 mb-8 border-2 border-slate-200">
          {/* Tab Indicators */}
          <div className="flex justify-center gap-2 md:gap-3 mb-8 flex-wrap">
            {concepts.map((concept, index) => (
              <button
                key={index}
                onClick={() => {
                  setAnimateIn(false);
                  setTimeout(() => {
                    setActiveTab(index);
                    setAnimateIn(true);
                  }, 300);
                }}
                className={`px-3 md:px-4 py-2 rounded-full font-semibold transition-all duration-300 text-sm md:text-base ${
                  activeTab === index
                    ? 'bg-white text-slate-900 shadow-lg scale-105'
                    : 'bg-slate-300 text-slate-700 hover:bg-slate-400'
                }`}
              >
                {concept.title}
              </button>
            ))}
          </div>

          {/* Animated Content Area */}
          <div
            className={`transition-all duration-300 ${
              animateIn ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
            }`}
          >
            {/* Doodle SVG Illustration */}
            <svg
              viewBox="0 0 300 280"
              className="w-full h-auto mb-6"
              style={{ filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.1))' }}
            >
              {/* Background doodle frame */}
              <rect
                x="10"
                y="10"
                width="280"
                height="260"
                fill="white"
                stroke={current.accentColor}
                strokeWidth="3"
                rx="20"
                opacity="0.5"
                strokeDasharray="10,5"
              />

              {activeTab === 0 && (
                <>
                  {/* MCP - Connector Illustration */}
                  <g>
                    {/* Left box - AI */}
                    <rect
                      x="20"
                      y="80"
                      width="60"
                      height="60"
                      fill={current.accentColor}
                      stroke={current.accentColor}
                      strokeWidth="2"
                      rx="8"
                      opacity="0.2"
                    />
                    <text
                      x="50"
                      y="115"
                      fontSize="32"
                      textAnchor="middle"
                      fill={current.accentColor}
                    >
                      🧠
                    </text>

                    {/* Plugin/Connector in middle */}
                    <circle
                      cx="150"
                      cy="110"
                      r="25"
                      fill={current.accentColor}
                      opacity="0.3"
                      stroke={current.accentColor}
                      strokeWidth="2"
                    />
                    <text
                      x="150"
                      y="120"
                      fontSize="20"
                      textAnchor="middle"
                      fill={current.accentColor}
                    >
                      🔌
                    </text>

                    {/* Right boxes - Services */}
                    <g>
                      <rect
                        x="220"
                        y="50"
                        width="50"
                        height="50"
                        fill={current.accentColor}
                        stroke={current.accentColor}
                        strokeWidth="2"
                        rx="6"
                        opacity="0.2"
                      />
                      <text x="245" y="82" fontSize="24" textAnchor="middle">
                        💾
                      </text>

                      <rect
                        x="220"
                        y="110"
                        width="50"
                        height="50"
                        fill={current.accentColor}
                        stroke={current.accentColor}
                        strokeWidth="2"
                        rx="6"
                        opacity="0.2"
                      />
                      <text x="245" y="142" fontSize="24" textAnchor="middle">
                        📧
                      </text>

                      <rect
                        x="220"
                        y="170"
                        width="50"
                        height="50"
                        fill={current.accentColor}
                        stroke={current.accentColor}
                        strokeWidth="2"
                        rx="6"
                        opacity="0.2"
                      />
                      <text x="245" y="202" fontSize="24" textAnchor="middle">
                        📅
                      </text>
                    </g>

                    {/* Arrows from connector to services */}
                    <line
                      x1="175"
                      y1="90"
                      x2="210"
                      y2="70"
                      stroke={current.accentColor}
                      strokeWidth="2"
                      strokeDasharray="5,5"
                      markerEnd={`url(#arrowhead-${activeTab})`}
                    />
                    <line
                      x1="175"
                      y1="110"
                      x2="210"
                      y2="135"
                      stroke={current.accentColor}
                      strokeWidth="2"
                      strokeDasharray="5,5"
                      markerEnd={`url(#arrowhead-${activeTab})`}
                    />
                    <line
                      x1="175"
                      y1="130"
                      x2="210"
                      y2="190"
                      stroke={current.accentColor}
                      strokeWidth="2"
                      strokeDasharray="5,5"
                      markerEnd={`url(#arrowhead-${activeTab})`}
                    />

                    {/* Arrow from AI to connector */}
                    <line
                      x1="80"
                      y1="110"
                      x2="120"
                      y2="110"
                      stroke={current.accentColor}
                      strokeWidth="2.5"
                      markerEnd={`url(#arrowhead-${activeTab})`}
                    />
                  </g>
                </>
              )}

              {activeTab === 1 && (
                <>
                  {/* RAG - Retrieval Illustration */}
                  <g>
                    {/* Query bubble */}
                    <rect
                      x="20"
                      y="50"
                      width="80"
                      height="40"
                      fill={current.accentColor}
                      stroke={current.accentColor}
                      strokeWidth="2"
                      rx="20"
                      opacity="0.2"
                    />
                    <text
                      x="60"
                      y="77"
                      fontSize="14"
                      textAnchor="middle"
                      fill={current.accentColor}
                      fontWeight="bold"
                    >
                      Query
                    </text>

                    {/* Knowledge base with books */}
                    <rect
                      x="140"
                      y="40"
                      width="90"
                      height="90"
                      fill={current.accentColor}
                      stroke={current.accentColor}
                      strokeWidth="2"
                      rx="8"
                      opacity="0.15"
                    />
                    <text x="185" y="65" fontSize="28" textAnchor="middle">
                      📚
                    </text>
                    <text
                      x="185"
                      y="100"
                      fontSize="12"
                      textAnchor="middle"
                      fill={current.accentColor}
                      fontWeight="bold"
                    >
                      Knowledge Base
                    </text>

                    {/* Search arrow */}
                    <line
                      x1="100"
                      y1="70"
                      x2="135"
                      y2="85"
                      stroke={current.accentColor}
                      strokeWidth="2.5"
                      markerEnd={`url(#arrowhead-${activeTab})`}
                    />
                    <text x="115" y="60" fontSize="11" fill={current.accentColor} fontWeight="bold">
                      Search
                    </text>

                    {/* Retrieved info coming out */}
                    <g>
                      <rect
                        x="20"
                        y="130"
                        width="210"
                        height="70"
                        fill={current.accentColor}
                        stroke={current.accentColor}
                        strokeWidth="2"
                        rx="10"
                        opacity="0.1"
                      />
                      <text
                        x="125"
                        y="155"
                        fontSize="12"
                        textAnchor="middle"
                        fill={current.accentColor}
                        fontWeight="bold"
                      >
                        Retrieved Information
                      </text>
                      <line
                        x1="40"
                        y1="165"
                        x2="210"
                        y2="165"
                        stroke={current.accentColor}
                        strokeWidth="1"
                        opacity="0.5"
                      />
                      <text
                        x="125"
                        y="180"
                        fontSize="11"
                        textAnchor="middle"
                        fill={current.accentColor}
                      >
                        Accurate • Current • Relevant
                      </text>
                    </g>

                    {/* Arrow down from knowledge base */}
                    <line
                      x1="185"
                      y1="130"
                      x2="125"
                      y2="130"
                      stroke={current.accentColor}
                      strokeWidth="2.5"
                      markerEnd={`url(#arrowhead-${activeTab})`}
                    />

                    {/* Final answer */}
                    <rect
                      x="20"
                      y="220"
                      width="210"
                      height="40"
                      fill={current.accentColor}
                      stroke={current.accentColor}
                      strokeWidth="2"
                      rx="20"
                      opacity="0.2"
                    />
                    <text
                      x="125"
                      y="245"
                      fontSize="14"
                      textAnchor="middle"
                      fill={current.accentColor}
                      fontWeight="bold"
                    >
                      ✨ Better Answer
                    </text>

                    {/* Arrow down to answer */}
                    <line
                      x1="125"
                      y1="200"
                      x2="125"
                      y2="215"
                      stroke={current.accentColor}
                      strokeWidth="2.5"
                      markerEnd={`url(#arrowhead-${activeTab})`}
                    />
                  </g>
                </>
              )}

              {activeTab === 2 && (
                <>
                  {/* AI Agent - Autonomous Loop Illustration */}
                  <g>
                    {/* Central agent */}
                    <circle
                      cx="150"
                      cy="140"
                      r="30"
                      fill={current.accentColor}
                      opacity="0.3"
                      stroke={current.accentColor}
                      strokeWidth="2"
                    />
                    <text x="150" y="150" fontSize="32" textAnchor="middle">
                      🤖
                    </text>

                    {/* Plan - Top */}
                    <circle
                      cx="150"
                      cy="60"
                      r="22"
                      fill={current.accentColor}
                      opacity="0.2"
                      stroke={current.accentColor}
                      strokeWidth="2"
                    />
                    <text x="150" y="68" fontSize="18" textAnchor="middle" fontWeight="bold">
                      📋
                    </text>
                    <text
                      x="150"
                      y="95"
                      fontSize="11"
                      textAnchor="middle"
                      fill={current.accentColor}
                      fontWeight="bold"
                    >
                      Plan
                    </text>

                    {/* Act - Right */}
                    <circle
                      cx="220"
                      cy="140"
                      r="22"
                      fill={current.accentColor}
                      opacity="0.2"
                      stroke={current.accentColor}
                      strokeWidth="2"
                    />
                    <text x="220" y="148" fontSize="18" textAnchor="middle">
                      ⚙️
                    </text>
                    <text
                      x="220"
                      y="170"
                      fontSize="11"
                      textAnchor="middle"
                      fill={current.accentColor}
                      fontWeight="bold"
                    >
                      Act
                    </text>

                    {/* Observe - Bottom */}
                    <circle
                      cx="150"
                      cy="220"
                      r="22"
                      fill={current.accentColor}
                      opacity="0.2"
                      stroke={current.accentColor}
                      strokeWidth="2"
                    />
                    <text x="150" y="228" fontSize="18" textAnchor="middle">
                      👁️
                    </text>
                    <text
                      x="150"
                      y="250"
                      fontSize="11"
                      textAnchor="middle"
                      fill={current.accentColor}
                      fontWeight="bold"
                    >
                      Observe
                    </text>

                    {/* Reason - Left */}
                    <circle
                      cx="80"
                      cy="140"
                      r="22"
                      fill={current.accentColor}
                      opacity="0.2"
                      stroke={current.accentColor}
                      strokeWidth="2"
                    />
                    <text x="80" y="148" fontSize="18" textAnchor="middle">
                      🧠
                    </text>
                    <text
                      x="80"
                      y="170"
                      fontSize="11"
                      textAnchor="middle"
                      fill={current.accentColor}
                      fontWeight="bold"
                    >
                      Reason
                    </text>

                    {/* Arrows forming cycle */}
                    <path
                      d="M 150 82 L 200 120"
                      fill="none"
                      stroke={current.accentColor}
                      strokeWidth="2.5"
                      markerEnd={`url(#arrowhead-${activeTab})`}
                    />
                    <path
                      d="M 200 160 L 165 210"
                      fill="none"
                      stroke={current.accentColor}
                      strokeWidth="2.5"
                      markerEnd={`url(#arrowhead-${activeTab})`}
                    />
                    <path
                      d="M 135 210 L 100 160"
                      fill="none"
                      stroke={current.accentColor}
                      strokeWidth="2.5"
                      markerEnd={`url(#arrowhead-${activeTab})`}
                    />
                    <path
                      d="M 100 120 L 130 90"
                      fill="none"
                      stroke={current.accentColor}
                      strokeWidth="2.5"
                      markerEnd={`url(#arrowhead-${activeTab})`}
                    />

                    {/* Goal in center */}
                    <text
                      x="150"
                      y="147"
                      fontSize="11"
                      textAnchor="middle"
                      fill={current.accentColor}
                      fontWeight="bold"
                      opacity="0.8"
                    >
                      Goal
                    </text>
                  </g>
                </>
              )}

              {/* Arrow marker definition */}
              <defs>
                <marker
                  id={`arrowhead-${activeTab}`}
                  markerWidth="10"
                  markerHeight="10"
                  refX="8"
                  refY="3"
                  orient="auto"
                >
                  <polygon points="0 0, 10 3, 0 6" fill={current.accentColor} />
                </marker>
              </defs>
            </svg>

            {/* Title and Description */}
            <div className="text-center mb-6">
              <h3 className="text-xl md:text-2xl font-bold text-slate-900 mb-2">
                {current.title}
              </h3>
              <p className="text-xs md:text-sm text-slate-600 mb-3 font-semibold italic">
                {current.fullName} - {current.description}
              </p>
            </div>

            {/* Details Card */}
            <div className={`bg-gradient-to-r ${current.color} p-4 md:p-5 rounded-xl border-2 border-slate-200 mb-4`}>
              <p className="text-slate-800 font-semibold mb-2 text-sm md:text-base">What it does:</p>
              <p className="text-slate-700 leading-relaxed mb-3 text-xs md:text-sm">
                {current.details}
              </p>
              <p className="text-slate-800 font-semibold mb-2 text-sm md:text-base">Example:</p>
              <p className="text-slate-700 text-xs md:text-sm font-mono bg-white bg-opacity-60 p-2 md:p-3 rounded">
                {current.example}
              </p>
            </div>
          </div>

          {/* Use Cases */}
          <div className="mt-6 pt-6 border-t-2 border-slate-300">
            <p className="text-slate-800 font-bold text-xs md:text-sm mb-3">Best For:</p>
            <div className="flex flex-wrap gap-2">
              {current.bestFor.map((useCase, index) => (
                <span
                  key={index}
                  className={`${
                    activeTab === 0
                      ? 'bg-blue-500'
                      : activeTab === 1
                      ? 'bg-purple-500'
                      : 'bg-green-500'
                  } text-white px-2 md:px-3 py-1 rounded-full text-xs font-semibold`}
                >
                  {useCase}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Key Insight */}
        <div className="bg-gradient-to-r from-amber-50 to-orange-50 border-l-4 border-orange-500 p-4 md:p-5 rounded-lg mb-6">
          <p className="text-slate-800 font-semibold mb-2 text-sm md:text-base">💡 The Key Insight:</p>
          <p className="text-slate-700 leading-relaxed text-xs md:text-sm">
            {current.insight}
          </p>
        </div>

        {/* CTA */}
        <p className="text-slate-700 text-center mb-4 leading-relaxed text-xs md:text-base">
          Which one excites you the most? Drop your thoughts in the comments! 👇
        </p>

        {/* Hashtags */}
        <p className="text-blue-600 text-xs md:text-sm text-center font-semibold">
          #AI #MachineLearning #RAG #MCP #AIAgents #TechExplained #NLP #ArtificialIntelligence
        </p>
      </div>

      {/* LinkedIn Footer */}
      <div className="bg-slate-50 p-4 md:p-5 border-t border-slate-200 flex justify-between text-slate-600 text-xs md:text-sm">
        <button className="hover:text-slate-900 font-semibold transition">👍 Like</button>
        <button className="hover:text-slate-900 font-semibold transition">💬 Comment</button>
        <button className="hover:text-slate-900 font-semibold transition">↗️ Share</button>
      </div>
    </div>

    {/* Instructions */}
    <div className="mt-6 md:mt-8 bg-slate-800 text-slate-200 p-4 md:p-5 rounded-lg text-xs md:text-sm text-center">
      <p className="mb-2 font-semibold">✨ Animated Demo - Click tabs or wait for auto-rotation (5 seconds)</p>
      <p className="text-slate-400">Click the MCP/RAG/Agent buttons to explore each concept</p>
    </div>
  </div>
</div>
```

);
}
