import React, { useState } from 'react';
import { PROFILE } from '../data/portfolioData.js';

const HEATMAP_ROWS = ['Auth', 'API', 'Cache', 'Queue', 'Worker', 'DB'];
const HEATMAP_COLS = ['01', '02', '03', '04', '05', '06', '07', '08'];
const HEATMAP_DATA = [
  [0.12, 0.18, 0.24, 0.15, 0.32, 0.28, 0.14, 0.11],
  [0.21, 0.45, 0.62, 0.38, 0.29, 0.54, 0.41, 0.19],
  [0.14, 0.28, 0.78, 0.91, 0.66, 0.39, 0.25, 0.16],
  [0.22, 0.36, 0.58, 0.84, 0.95, 0.72, 0.31, 0.20],
  [0.18, 0.26, 0.41, 0.63, 0.79, 0.88, 0.52, 0.27],
  [0.09, 0.15, 0.22, 0.34, 0.48, 0.61, 0.35, 0.13],
];

function heatColor(val) {
  if (val > 0.82) return '#4a90e2';
  if (val > 0.62) return '#3165a8';
  if (val > 0.42) return '#224576';
  if (val > 0.24) return '#182e52';
  return '#122038';
}

export function InteractiveHeatmap() {
  const [selected, setSelected] = useState({ r: 3, c: 4 });
  const score = HEATMAP_DATA[selected.r][selected.c];
  const label = score > 0.75 ? 'High' : score > 0.45 ? 'Elevated' : 'Nominal';

  return (
    <div className="hm-card">
      <div className="hm-card-head">
        <div>
          <span className="hm-eyebrow">CAUSAL MATRIX · 256 ROLLOUTS</span>
          <div className="hm-title">Scenario Probability Grid</div>
        </div>
        <span className={`hm-pill hm-pill-${label.toLowerCase()}`}>
          {label} · {(score * 100).toFixed(0)}%
        </span>
      </div>
      <div className="hm-grid-wrap">
        <div className="hm-grid">
          {HEATMAP_ROWS.map((rowLabel, r) => (
            <React.Fragment key={rowLabel}>
              <span className="hm-row-label">{rowLabel}</span>
              {HEATMAP_COLS.map((colLabel, c) => {
                const v = HEATMAP_DATA[r][c];
                const isActive = selected.r === r && selected.c === c;
                return (
                  <button
                    key={`${r}-${c}`}
                    type="button"
                    className={`hm-cell ${isActive ? 'is-active' : ''}`}
                    style={{ background: heatColor(v) }}
                    onMouseEnter={() => setSelected({ r, c })}
                    onFocus={() => setSelected({ r, c })}
                    onClick={() => setSelected({ r, c })}
                    aria-label={`${rowLabel} node T+${colLabel}: ${(v * 100).toFixed(0)}% probability`}
                  />
                );
              })}
            </React.Fragment>
          ))}
        </div>
      </div>
      <div className="hm-foot">
        <div>
          <span className="hm-foot-label">SELECTED NODE</span>
          <strong className="hm-foot-val">
            {HEATMAP_ROWS[selected.r]} → T+{HEATMAP_COLS[selected.c]}
          </strong>
        </div>
        <div className="hm-legend">
          <span>Low</span>
          <i style={{ background: '#122038' }} />
          <i style={{ background: '#182e52' }} />
          <i style={{ background: '#224576' }} />
          <i style={{ background: '#3165a8' }} />
          <i style={{ background: '#4a90e2' }} />
          <span>High</span>
        </div>
      </div>
    </div>
  );
}

export function BrowserFrame({ url, children, compact = false }) {
  return (
    <div className={`browser-frame ${compact ? 'is-compact' : ''}`}>
      <div className="browser-bar">
        <div className="browser-dots">
          <span />
          <span />
          <span />
        </div>
        <span className="browser-url">{url}</span>
      </div>
      <div className="browser-body">{children}</div>
    </div>
  );
}

export function ProjectVisual({ type, image, alt, compact = false }) {
  if (image) {
    return (
      <BrowserFrame url={alt ? `${alt.toLowerCase().replace(/\s+/g, '-')}.app` : 'project.preview'} compact={compact}>
        <div className="mock mock-photo mock-project-photo">
          <img src={image} alt={alt || 'Project screenshot'} loading="lazy" />
        </div>
      </BrowserFrame>
    );
  }

  switch (type) {
    case 'clozzy':
      return (
        <BrowserFrame url="clozzy.app · smart-wardrobe" compact={compact}>
          <div className="mock mock-clozzy">
            <div className="mock-clozzy-side">
              <div className="mock-brand-pill">CLOZZY</div>
              <div className="mock-kpi">
                <strong>96%</strong>
                <span>Qdrant Match</span>
              </div>
              <div className="mock-mini-list">
                <span className="active">Daily Wear</span>
                <span>Formal</span>
                <span>Semi-Formal</span>
                <span>Color Match</span>
              </div>
            </div>
            <div className="mock-clozzy-main">
              <div className="mock-clozzy-head">
                <div>
                  <small>AI OUTFIT ENGINE · SU HACKATHON #1</small>
                  <h4>Curated Outfit Vectors</h4>
                </div>
                <span className="mock-chip blue">Vector DB Ready</span>
              </div>
              <div className="mock-outfit-grid">
                <div className="mock-swatch s1">
                  <span>Blazer · Navy</span>
                  <small>0.97 cosine</small>
                </div>
                <div className="mock-swatch s2">
                  <span>Knit · Ivory</span>
                  <small>0.94 cosine</small>
                </div>
                <div className="mock-swatch s3">
                  <span>Trouser · Slate</span>
                  <small>0.91 cosine</small>
                </div>
                <div className="mock-swatch s4">
                  <span>Loafer · Onyx</span>
                  <small>0.89 cosine</small>
                </div>
              </div>
            </div>
          </div>
        </BrowserFrame>
      );

    case 'orions':
      return (
        <BrowserFrame url="orions.ai · incident-rca" compact={compact}>
          <div className="mock mock-orions">
            <div className="mock-orions-left">
              <div className="mock-live-dot">
                <span /> SSE LIVE STREAM
              </div>
              <h4>Root-Cause Diagnosis</h4>
              <div className="mock-timeline">
                <div className="mock-tl-item done">
                  <small>01 · ISSUE FRAME</small>
                  <span>Latency spike · API Gateway p99</span>
                </div>
                <div className="mock-tl-item done">
                  <small>02 · HYPOTHESIS A</small>
                  <span>Connection pool saturation (84%)</span>
                </div>
                <div className="mock-tl-item active">
                  <small>03 · MCP EVIDENCE</small>
                  <span>PR #194 query missing index</span>
                </div>
              </div>
            </div>
            <div className="mock-orions-right">
              <div className="mock-bar-label">
                <span>Hypothesis Confidence</span>
                <strong>84%</strong>
              </div>
              <div className="mock-bars">
                <i style={{ width: '84%' }} />
                <i style={{ width: '52%' }} className="dim" />
                <i style={{ width: '31%' }} className="dim" />
              </div>
              <div className="mock-code-chip">
                <code>orions-mcp :: trace_pull()</code>
                <span>✓ verified</span>
              </div>
            </div>
          </div>
        </BrowserFrame>
      );

    case 'bhudrishti':
      return (
        <BrowserFrame url="bhu-drishti · lora-telemetry" compact={compact}>
          <div className="mock mock-photo">
            <img
              src={PROFILE.bhuDrishtiPhoto}
              alt="Bhu-Drishti working prototype with MPU6050 sensor nodes, LoRa gateway and monitoring dashboard"
              loading="lazy"
            />
            <div className="mock-photo-overlay">
              <span className="mock-chip warn">2nd Place · TCS MP Hackathon</span>
              <small>MPU6050 · LoRa Gateway · Live Warning Dashboard</small>
            </div>
          </div>
        </BrowserFrame>
      );

    case 'eduquest':
      return (
        <BrowserFrame url="eduquest.app · ai-quests" compact={compact}>
          <div className="mock mock-edu">
            <div className="mock-edu-top">
              <div>
                <small>GAMIFIED AI LEARNING</small>
                <h4>Quest Progression Path</h4>
              </div>
              <span className="mock-chip light">Gemini AI</span>
            </div>
            <div className="mock-quest-row">
              <div className="mock-quest done">
                <span>01</span>
                <strong>Core Concepts</strong>
                <small>100% XP</small>
              </div>
              <div className="mock-quest active">
                <span>02</span>
                <strong>Adaptive Quiz</strong>
                <small>Active</small>
              </div>
              <div className="mock-quest">
                <span>03</span>
                <strong>Mastery Boss</strong>
                <small>Locked</small>
              </div>
            </div>
          </div>
        </BrowserFrame>
      );

    case 'heatmap':
      return (
        <BrowserFrame url="reality-engine.api · monte-carlo" compact={compact}>
          <div className="mock mock-hm-wrap">
            <div className="mock-hm-head">
              <small>BAYESIAN CAUSAL GRAPH</small>
              <h4>Risk Propagation Heatmap</h4>
            </div>
            <div className="mock-hm-mini">
              {HEATMAP_DATA.slice(0, 4).map((row, r) => (
                <div className="mock-hm-row" key={r}>
                  {row.map((val, c) => (
                    <span key={c} style={{ background: heatColor(val) }} />
                  ))}
                </div>
              ))}
            </div>
            <div className="mock-hm-meta">
              <span>FastAPI · NetworkX</span>
              <span>NumPy · Pandas</span>
            </div>
          </div>
        </BrowserFrame>
      );

    case 'crewai':
      return (
        <BrowserFrame url="crewai · dual-orchestrator" compact={compact}>
          <div className="mock mock-agents">
            <div className="mock-orch a">
              <small>ORCHESTRATOR A · WRITING</small>
              <span>Rewriter · Summarizer · Reviewer</span>
            </div>
            <div className="mock-orch-center">Master Router</div>
            <div className="mock-orch b">
              <small>ORCHESTRATOR B · ANALYSIS</small>
              <span>Analyst · Researcher · Fact Checker</span>
            </div>
          </div>
        </BrowserFrame>
      );

    case 'rag':
      return (
        <BrowserFrame url="rag-chatbot · faiss" compact={compact}>
          <div className="mock mock-simple">
            <small>LANGCHAIN · FAISS · OPENAI</small>
            <h4>PDF Semantic Q&amp;A</h4>
            <div className="mock-flow">
              <span>PDF</span>
              <b>→</b>
              <span>Chunks</span>
              <b>→</b>
              <span>FAISS</span>
              <b>→</b>
              <span className="hi">Answer</span>
            </div>
          </div>
        </BrowserFrame>
      );

    case 'textagent':
      return (
        <BrowserFrame url="ai-text-agent · chromadb" compact={compact}>
          <div className="mock mock-simple">
            <small>CHROMADB · PYPDF · STREAMLIT</small>
            <h4>AI Document Agent</h4>
            <div className="mock-flow">
              <span>TXT/PDF</span>
              <b>→</b>
              <span>Summary</span>
              <b>→</b>
              <span className="hi">Chroma Q&amp;A</span>
            </div>
          </div>
        </BrowserFrame>
      );

    case 'gridguard':
      return (
        <BrowserFrame url="gridguard.ai · outreach" compact={compact}>
          <div className="mock mock-simple">
            <small>FLASK · GROQ · HUNTER.IO</small>
            <h4>B2B Outreach Pipeline</h4>
            <div className="mock-flow">
              <span>Brief</span>
              <b>→</b>
              <span>Leads</span>
              <b>→</b>
              <span className="hi">Groq Draft</span>
            </div>
          </div>
        </BrowserFrame>
      );

    case 'logicquest':
      return (
        <BrowserFrame url="logicquest · realtime" compact={compact}>
          <div className="mock mock-simple">
            <small>REACT · WEBSOCKETS · SUPABASE</small>
            <h4>LogicQuest Arena</h4>
            <div className="mock-flow">
              <span>Client</span>
              <b>⇄</b>
              <span>WS API</span>
              <b>→</b>
              <span className="hi">Postgres</span>
            </div>
          </div>
        </BrowserFrame>
      );

    case 'lms':
      return (
        <BrowserFrame url="lms-platform · microservices" compact={compact}>
          <div className="mock mock-simple">
            <small>SPRING BOOT · DOCKER · IAM</small>
            <h4>Enterprise LMS</h4>
            <div className="mock-flow">
              <span>Gateway</span>
              <b>→</b>
              <span>Eureka</span>
              <b>→</b>
              <span className="hi">IAM</span>
            </div>
          </div>
        </BrowserFrame>
      );

    case 'edumarket':
      return (
        <BrowserFrame url="edumarket.vercel.app" compact={compact}>
          <div className="mock mock-simple light-bg">
            <small>REACT · SUPABASE · VERCEL</small>
            <h4>EduMarket Platform</h4>
            <div className="mock-flow dark-text">
              <span>Students</span>
              <b>·</b>
              <span>RBAC</span>
              <b>·</b>
              <span className="hi">Live</span>
            </div>
          </div>
        </BrowserFrame>
      );

    default:
      return (
        <BrowserFrame url="smart-parking · dsa" compact={compact}>
          <div className="mock mock-simple">
            <small>PYTHON · OOP · ALGORITHMS</small>
            <h4>Smart Parking Engine</h4>
            <div className="mock-flow">
              <span>Entry</span>
              <b>→</b>
              <span>Slot Map</span>
              <b>→</b>
              <span className="hi">Exit</span>
            </div>
          </div>
        </BrowserFrame>
      );
  }
}

export function HeroMarqueeCard({ item }) {
  return (
    <div className={`hero-mcard hero-mcard-${item.tone}`}>
      <div className="hero-mcard-top">
        <span>{item.eyebrow}</span>
        <i>{item.badge}</i>
      </div>
      <div className="hero-mcard-title">{item.title}</div>
      <div className="hero-mcard-sub">{item.sub}</div>
      {item.img && (
        <img src={item.img} alt="" className="hero-mcard-img" aria-hidden="true" />
      )}
    </div>
  );
}
