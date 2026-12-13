import React, { useState } from 'react';
import {
  X,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Printer,
  Sliders,
  Terminal,
  FileText,
  ArrowUp,
  ArrowDown,
  ShieldCheck,
  RefreshCw,
} from 'lucide-react';
import {
  PROFILE_DATA,
  ProjectItem,
  SKILL_CATEGORIES,
  PROJECTS_DATA,
  EXPERIENCE_DATA,
  EDUCATION_DATA,
  CERTIFICATIONS_DATA,
} from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

const STREAM_POINTS = [
  { t: '00:00', val: 42, baseline: 40 },
  { t: '02:00', val: 45, baseline: 41 },
  { t: '04:00', val: 39, baseline: 40 },
  { t: '06:00', val: 44, baseline: 42 },
  { t: '08:00', val: 89, baseline: 43 },
  { t: '10:00', val: 68, baseline: 42 },
  { t: '12:00', val: 43, baseline: 41 },
  { t: '14:00', val: 41, baseline: 40 },
  { t: '16:00', val: 76, baseline: 42 },
  { t: '18:00', val: 44, baseline: 41 },
];

const SQL_PRESETS = [
  {
    id: 'q1',
    prompt: 'Show top 3 product categories by 30-day revenue growth and anomaly rate',
    sql: `SELECT 
  category_name,
  ROUND(SUM(net_revenue_usd), 2) AS total_rev,
  ROUND((SUM(net_revenue_usd) - LAG(SUM(net_revenue_usd)) OVER (ORDER BY month_bucket)) 
        / NULLIF(LAG(SUM(net_revenue_usd)) OVER (ORDER BY month_bucket), 0) * 100, 1) AS mom_growth_pct,
  AVG(CASE WHEN z_score > 2.5 THEN 1.0 ELSE 0.0 END) * 100 AS anomaly_rate_pct
FROM duckdb_parquet('s3://streampulse/telemetry_2026.parquet')
GROUP BY category_name, month_bucket
ORDER BY mom_growth_pct DESC
LIMIT 3;`,
    astStatus: 'AST Verified: Read-Only SELECT · 0 Destructive Tokens · Validated in 4ms',
    selfHealLog:
      'Initial LLM draft referenced `revenue_usd`. DuckDB BinderException caught -> Agent inspected schema catalog -> Repaired column to `net_revenue_usd` automatically.',
    rows: [
      { category: 'Enterprise AI API', revenue: '$148,920', growth: '+34.8%', anomalyRate: '1.2%' },
      { category: 'Real-Time ETL Connectors', revenue: '$94,310', growth: '+22.4%', anomalyRate: '0.8%' },
      { category: 'Edge Vision Sensors', revenue: '$62,150', growth: '+18.1%', anomalyRate: '3.4%' },
    ],
  },
  {
    id: 'q2',
    prompt: 'Identify regional cohorts where feature drift KS-statistic exceeded 0.18 this week',
    sql: `SELECT 
  region_code,
  feature_name,
  MAX(ks_statistic) AS peak_ks_drift,
  COUNT(*) FILTER (WHERE ks_statistic > 0.18) AS drift_windows
FROM feature_monitoring_log
WHERE recorded_at >= CURRENT_DATE - INTERVAL 7 DAY
GROUP BY region_code, feature_name
HAVING MAX(ks_statistic) > 0.18
ORDER BY peak_ks_drift DESC;`,
    astStatus: 'AST Verified: Read-Only SELECT · Temporal Window Bound · Validated in 3ms',
    selfHealLog:
      'Zero syntax errors on pass 1. AST guardrail confirmed `INTERVAL 7 DAY` syntax compatibility with DuckDB v1.1.',
    rows: [
      { category: 'APAC-South (Mumbai)', revenue: 'latency_p99_ms', growth: 'KS = 0.274', anomalyRate: '14 windows' },
      { category: 'EU-Central (Frankfurt)', revenue: 'token_throughput', growth: 'KS = 0.219', anomalyRate: '8 windows' },
      { category: 'US-East (Virginia)', revenue: 'cache_miss_ratio', growth: 'KS = 0.192', anomalyRate: '5 windows' },
    ],
  },
];

export const ProjectInteractiveModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const [zThreshold, setZThreshold] = useState<number>(2.0);
  const [selectedSqlIndex, setSelectedSqlIndex] = useState<number>(0);
  const [showHealTrace, setShowHealTrace] = useState<boolean>(true);
  const [resumeSections, setResumeSections] = useState<string[]>([
    'Experience — Ethara AI (LLM Model Trainee Intern)',
    'Projects — Infesights AI & StreamPulse Text2SQL',
    'Technical Skills — Python, SQL, C++, DuckDB, Plotly',
    'Education — B.Tech Electronics @ MITS (7.96 CGPA)',
  ]);

  if (!project) return null;

  const moveSection = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= resumeSections.length) return;
    const updated = [...resumeSections];
    const temp = updated[index];
    updated[index] = updated[target];
    updated[target] = temp;
    setResumeSections(updated);
  };

  const cutoffValue = 41 + zThreshold * 14;
  const detectedAnomalies = STREAM_POINTS.filter((p) => p.val >= cutoffValue);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
    >
      <div className="relative w-full max-w-4xl bg-white border border-zinc-200 rounded-2xl p-6 md:p-8 shadow-2xl my-8 text-[#111111]">
        {/* Top Header */}
        <div className="flex items-start justify-between gap-4 pb-6 border-b border-zinc-200">
          <div>
            <div className="text-xs font-mono-tabular text-zinc-500 mb-1">
              PROJECT {project.index} · {project.category}
            </div>
            <h2 id="modal-project-title" className="text-2xl md:text-3xl font-bold tracking-tight text-[#111111]">
              {project.title}
            </h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="px-3.5 py-2 bg-[#111111] text-white font-semibold rounded-full hover:bg-zinc-800 transition-colors flex items-center gap-1.5 text-xs whitespace-nowrap shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
            <span>Close</span>
          </button>
        </div>

        {/* Summary Box */}
        <div className="mt-6 bg-zinc-50 rounded-xl p-5 border border-zinc-200">
          <div className="text-[11px] font-mono-tabular uppercase tracking-wider text-zinc-500 mb-1 font-semibold">
            Project Overview
          </div>
          <p className="text-sm md:text-base font-medium leading-relaxed text-[#111111]">
            {project.importantHighlight}
          </p>
        </div>

        {/* Interactive Simulation Sandbox */}
        <div className="mt-6 bg-white border border-zinc-200 rounded-xl p-5">
          {project.interactiveType === 'anomaly' && (
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                <div className="flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-[#111111]" />
                  <span className="text-sm font-semibold text-[#111111]">
                    Statistical Baseline Simulator (Z-Score Sensitivity)
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  {[1.5, 2.0, 2.5, 3.0].map((sigma) => (
                    <button
                      key={sigma}
                      onClick={() => setZThreshold(sigma)}
                      className={`px-3 py-1.5 rounded-full text-xs font-mono-tabular font-semibold transition-colors cursor-pointer ${
                        zThreshold === sigma
                          ? 'bg-[#111111] text-white'
                          : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
                      }`}
                    >
                      {sigma.toFixed(1)}σ
                    </button>
                  ))}
                </div>
              </div>

              {/* Time-Series Bar Visualization */}
              <div className="grid grid-cols-10 gap-2 items-end h-36 pt-6 pb-2 px-3 bg-zinc-50 rounded-lg border border-zinc-200">
                {STREAM_POINTS.map((pt) => {
                  const isAnomalous = pt.val >= cutoffValue;
                  return (
                    <div key={pt.t} className="flex flex-col items-center gap-1.5 h-full justify-end">
                      <span
                        className={`text-[10px] font-mono-tabular ${
                          isAnomalous ? 'text-[#111111] font-bold' : 'text-zinc-400'
                        }`}
                      >
                        {pt.val}
                      </span>
                      <div
                        className={`w-full rounded-t transition-all duration-150 ${
                          isAnomalous ? 'bg-[#111111]' : 'bg-zinc-300'
                        }`}
                        style={{ height: `${Math.min(100, pt.val)}%` }}
                      />
                      <span className="text-[10px] font-mono-tabular text-zinc-500">{pt.t}</span>
                    </div>
                  );
                })}
              </div>

              <div className="mt-4 bg-zinc-50 border border-zinc-200 rounded-lg p-4">
                <div className="flex items-center justify-between text-xs font-mono-tabular text-zinc-500 mb-1">
                  <span>AUTOMATED ROOT-CAUSE DIAGNOSTICS</span>
                  <span className="font-bold text-[#111111]">
                    {detectedAnomalies.length} Anomaly Window(s) Flagged at {zThreshold.toFixed(1)}σ
                  </span>
                </div>
                <p className="text-xs md:text-sm text-zinc-800 leading-relaxed">
                  {detectedAnomalies.length > 0
                    ? `Detected ${detectedAnomalies.length} statistically significant spike(s) at [${detectedAnomalies
                        .map((d) => `${d.t} (val=${d.val})`)
                        .join(', ')}] exceeding rolling threshold (${cutoffValue.toFixed(
                        0
                      )}). Feature drift correlation points to upstream batch ingestion burst.`
                    : `No data points exceed the strict ${zThreshold.toFixed(
                        1
                      )}σ threshold (${cutoffValue.toFixed(0)}). Lower sensitivity to 2.0σ to inspect moderate drift spikes.`}
                </p>
              </div>
            </div>
          )}

          {project.interactiveType === 'text2sql' && (
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-[#111111]" />
                  <span className="text-sm font-semibold text-[#111111]">
                    StreamPulse Groq + DuckDB Query Sandbox
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  {SQL_PRESETS.map((preset, idx) => (
                    <button
                      key={preset.id}
                      onClick={() => setSelectedSqlIndex(idx)}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                        selectedSqlIndex === idx
                          ? 'bg-[#111111] text-white'
                          : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
                      }`}
                    >
                      Sample Query 0{idx + 1}
                    </button>
                  ))}
                  <button
                    onClick={() => setShowHealTrace((prev) => !prev)}
                    className="px-3 py-1.5 rounded-full text-xs font-semibold bg-white text-zinc-800 border border-zinc-300 hover:border-black transition-colors flex items-center gap-1 cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>{showHealTrace ? 'Hide Self-Heal Log' : 'Show Self-Heal Log'}</span>
                  </button>
                </div>
              </div>

              <div className="bg-zinc-50 border border-zinc-200 rounded-lg p-3.5 mb-3">
                <div className="text-[11px] font-mono-tabular text-zinc-500 uppercase font-semibold">
                  Natural Language Input Prompt
                </div>
                <div className="text-sm font-bold text-[#111111] mt-0.5">
                  "{SQL_PRESETS[selectedSqlIndex].prompt}"
                </div>
              </div>

              <pre className="bg-zinc-900 text-zinc-100 rounded-lg p-3.5 text-xs font-mono-tabular overflow-x-auto leading-relaxed">
                {SQL_PRESETS[selectedSqlIndex].sql}
              </pre>

              {showHealTrace && (
                <div className="mt-3 flex items-start gap-2.5 bg-zinc-50 border border-zinc-200 rounded-lg p-3 text-xs text-zinc-700">
                  <ShieldCheck className="w-4 h-4 text-[#111111] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-mono-tabular font-semibold text-[#111111]">
                      {SQL_PRESETS[selectedSqlIndex].astStatus}
                    </div>
                    <div className="text-zinc-600 mt-0.5">{SQL_PRESETS[selectedSqlIndex].selfHealLog}</div>
                  </div>
                </div>
              )}

              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs font-mono-tabular">
                  <thead>
                    <tr className="border-b border-zinc-200 text-zinc-500">
                      <th className="py-2 pr-4">Cohort / Category</th>
                      <th className="py-2 pr-4">Metric / Feature</th>
                      <th className="py-2 pr-4">Delta / Drift</th>
                      <th className="py-2">Flag Rate</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-200 text-zinc-800">
                    {SQL_PRESETS[selectedSqlIndex].rows.map((r, i) => (
                      <tr key={i}>
                        <td className="py-2 pr-4 font-semibold text-[#111111]">{r.category}</td>
                        <td className="py-2 pr-4">{r.revenue}</td>
                        <td className="py-2 pr-4 font-semibold">{r.growth}</td>
                        <td className="py-2">{r.anomalyRate}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {project.interactiveType === 'resume' && (
            <div>
              <div className="flex items-center justify-between gap-4 mb-4">
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-[#111111]" />
                  <span className="text-sm font-semibold text-[#111111]">
                    Interactive Section Ordering & Live Preview
                  </span>
                </div>
                <span className="text-xs text-zinc-500">Click arrows to reorder sections</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  {resumeSections.map((sec, idx) => (
                    <div
                      key={sec}
                      className="flex items-center justify-between gap-2 bg-zinc-50 border border-zinc-200 rounded-lg px-3.5 py-2.5"
                    >
                      <span className="text-xs font-medium text-zinc-800 truncate">
                        0{idx + 1}. {sec}
                      </span>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          onClick={() => moveSection(idx, -1)}
                          disabled={idx === 0}
                          aria-label="Move section up"
                          className="p-1.5 rounded bg-white border border-zinc-300 text-black disabled:opacity-30 hover:bg-zinc-100 transition-colors cursor-pointer"
                        >
                          <ArrowUp className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => moveSection(idx, 1)}
                          disabled={idx === resumeSections.length - 1}
                          aria-label="Move section down"
                          className="p-1.5 rounded bg-white border border-zinc-300 text-black disabled:opacity-30 hover:bg-zinc-100 transition-colors cursor-pointer"
                        >
                          <ArrowDown className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="bg-zinc-50 text-[#111111] rounded-lg p-4 border border-zinc-200">
                  <div className="border-b border-zinc-200 pb-2 mb-2.5 flex items-baseline justify-between">
                    <span className="font-bold text-sm tracking-tight">PRERNA PANDEY</span>
                    <span className="text-[10px] font-mono-tabular text-zinc-500">LIVE PREVIEW</span>
                  </div>
                  <div className="space-y-2">
                    {resumeSections.map((sec, idx) => (
                      <div key={sec} className="p-2 rounded bg-white border border-zinc-200 text-xs">
                        <span className="font-mono-tabular font-bold text-zinc-400 mr-1.5">
                          §0{idx + 1}
                        </span>
                        <span className="font-semibold text-zinc-900">{sec}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Action Bar */}
        <div className="mt-8 pt-5 border-t border-zinc-200 flex flex-wrap items-center justify-between gap-4">
          <div className="text-xs text-zinc-500 font-mono-tabular">
            {project.techStack.join(' · ')}
          </div>
          <div className="flex items-center gap-3">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-full bg-[#111111] hover:bg-zinc-800 text-white font-semibold text-xs flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
            >
              <span>GitHub Repo</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-full border border-zinc-300 hover:border-black text-[#111111] font-semibold text-xs flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
              >
                <span>{project.liveLabel || 'Live Demo'}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumePreviewModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const [downloaded, setDownloaded] = useState(false);

  if (!isOpen) return null;

  const handleDownloadTextResume = () => {
    const resumeContent = `PRERNA PANDEY
Data Analyst | Gwalior, India
Email: ${PROFILE_DATA.email} | GitHub: ${PROFILE_DATA.github} | LinkedIn: ${PROFILE_DATA.linkedin}

ABOUT ME
${PROFILE_DATA.aboutMeSummary}

EXPERIENCE
${EXPERIENCE_DATA.company} | ${EXPERIENCE_DATA.role} (${EXPERIENCE_DATA.duration})
- Evaluated 500+ AI outputs against defined benchmarks, enhancing model precision via structured prompt engineering.
- Provided iterative feedback loops to optimize model response accuracy, relevancy, and safety alignment.

PROJECTS
1. Infesights AI — Real-Time Anomaly Intelligence System (Python, Streamlit, Plotly, Pandas, NumPy, Statistical Baselining)
   ${PROJECTS_DATA[0].importantHighlight}
2. StreamPulse Text2SQL Agent (Python, DuckDB, Groq LLM, LangChain, Streamlit, AST)
   ${PROJECTS_DATA[1].importantHighlight}
3. Online Resume Builder (React, TypeScript, Tailwind CSS, PostgreSQL)
   ${PROJECTS_DATA[2].importantHighlight}

EDUCATION
- Madhav Institute of Technology & Science (B.Tech in Electronics Engineering, CGPA: 7.96 | 2023–2027)
- ECS Bagless School (12th Grade: 72.8%)
- Carmel Convent Senior Secondary School (10th Grade: 82.4%)

TECHNICAL SKILLS
${SKILL_CATEGORIES.map((c) => `- ${c.title}: ${c.skills.join(', ')}`).join('\n')}

CERTIFICATIONS
${CERTIFICATIONS_DATA.map((cert) => `- ${cert.title} (${cert.issuer})`).join('\n')}
`;

    const blob = new Blob([resumeContent], { type: 'text/plain;charset-utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Prerna_Pandey_Resume_Data_Analyst.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2500);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
    >
      <div className="relative w-full max-w-4xl bg-white border border-zinc-200 rounded-2xl p-6 md:p-8 shadow-2xl my-8 text-[#111111]">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-zinc-200">
          <div>
            <span className="text-xs font-mono-tabular text-zinc-500">CURRICULUM VITAE</span>
            <h2 id="resume-modal-title" className="text-2xl font-bold text-[#111111]">
              Prerna Pandey — Resume
            </h2>
          </div>
          <div className="flex items-center gap-2.5">
            <button
              onClick={handleDownloadTextResume}
              className="px-4 py-2 rounded-full bg-[#111111] hover:bg-zinc-800 text-white font-semibold text-xs flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {downloaded ? <Check className="w-4 h-4" /> : <Download className="w-4 h-4" />}
              <span>{downloaded ? 'Resume Downloaded' : 'Download Resume (.txt)'}</span>
            </button>
            <button
              onClick={() => window.print()}
              className="px-4 py-2 rounded-full border border-zinc-300 hover:border-black text-[#111111] font-semibold text-xs flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Printer className="w-4 h-4" />
              <span>Print / Save PDF</span>
            </button>
            <button
              onClick={onClose}
              aria-label="Close resume preview"
              className="p-2 rounded-full border border-zinc-200 text-zinc-600 hover:text-black cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="mt-6 bg-zinc-50 border border-zinc-200 rounded-xl p-6 md:p-8 space-y-6">
          <div className="border-b border-zinc-200 pb-4 flex flex-col md:flex-row md:items-end justify-between gap-2">
            <div>
              <h3 className="text-2xl font-black tracking-tight text-[#111111]">PRERNA PANDEY</h3>
              <p className="text-sm font-medium text-zinc-600">
                Data Analyst · Gwalior, India
              </p>
            </div>
            <div className="text-xs font-mono-tabular text-zinc-600 space-y-0.5 md:text-right">
              <div>{PROFILE_DATA.email}</div>
              <div>github.com/prernapandey20 · linkedin.com/in/prerna-pandey-839983330</div>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-mono-tabular uppercase tracking-wider text-zinc-500 font-bold mb-1.5">
              Summary
            </h4>
            <p className="text-sm text-zinc-800 leading-relaxed">
              {PROFILE_DATA.aboutMeSummary}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-mono-tabular uppercase tracking-wider text-zinc-500 font-bold mb-2">
              Experience
            </h4>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="font-bold text-sm text-[#111111]">
                {EXPERIENCE_DATA.company} | {EXPERIENCE_DATA.role}
              </span>
              <span className="text-xs font-mono-tabular text-zinc-500">{EXPERIENCE_DATA.duration}</span>
            </div>
            <ul className="mt-1.5 space-y-1 text-xs md:text-sm text-zinc-700 list-disc list-inside">
              {EXPERIENCE_DATA.achievements.map((ach) => (
                <li key={ach.index}>{ach.description}</li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-mono-tabular uppercase tracking-wider text-zinc-500 font-bold mb-2">
              Projects
            </h4>
            <div className="space-y-3">
              {PROJECTS_DATA.map((proj) => (
                <div key={proj.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-bold text-sm text-[#111111]">{proj.title}</span>
                    <span className="text-xs font-mono-tabular text-zinc-500">
                      {proj.techStack.join(' · ')}
                    </span>
                  </div>
                  <p className="text-xs md:text-sm text-zinc-700 mt-0.5">{proj.importantHighlight}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-zinc-200">
            <div>
              <h4 className="text-xs font-mono-tabular uppercase tracking-wider text-zinc-500 font-bold mb-2">
                Education
              </h4>
              <div className="space-y-2 text-xs md:text-sm text-zinc-800">
                {EDUCATION_DATA.map((ed) => (
                  <div key={ed.id}>{ed.importantNote}</div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-xs font-mono-tabular uppercase tracking-wider text-zinc-500 font-bold mb-2">
                Certifications
              </h4>
              <div className="space-y-1.5 text-xs md:text-sm text-zinc-800">
                {CERTIFICATIONS_DATA.map((c) => (
                  <div key={c.id}>
                    • {c.title} ({c.issuer})
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);
  const [subject, setSubject] = useState('Data Analyst Inquiry — Prerna Pandey');
  const [message, setMessage] = useState(
    'Hi Prerna, I came across your Data Analyst portfolio and would love to connect.'
  );

  if (!isOpen) return null;

  const copyEmail = () => {
    navigator.clipboard.writeText(PROFILE_DATA.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const mailtoHref = `mailto:${PROFILE_DATA.email}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(message)}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
    >
      <div className="relative w-full max-w-lg bg-white border border-zinc-200 rounded-2xl p-6 md:p-8 shadow-2xl text-[#111111]">
        <div className="flex items-center justify-between pb-4 border-b border-zinc-200">
          <div>
            <span className="text-xs font-mono-tabular text-zinc-500">CONTACT</span>
            <h2 id="contact-modal-title" className="text-xl font-bold text-[#111111]">
              Get in Touch with Prerna
            </h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Close contact modal"
            className="p-2 rounded-full border border-zinc-200 text-zinc-600 hover:text-black cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-5 bg-zinc-50 border border-zinc-200 rounded-xl p-4 flex items-center justify-between gap-3">
          <div>
            <div className="text-[11px] font-mono-tabular uppercase text-zinc-500 font-semibold">
              Direct Email
            </div>
            <div className="text-sm md:text-base font-bold font-mono-tabular text-[#111111]">
              {PROFILE_DATA.email}
            </div>
          </div>
          <button
            onClick={copyEmail}
            className="px-3.5 py-2 rounded-full bg-[#111111] hover:bg-zinc-800 text-white font-semibold text-xs flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Copied' : 'Copy Email'}</span>
          </button>
        </div>

        <div className="mt-5 space-y-3">
          <div>
            <label className="block text-xs font-medium text-zinc-600 mb-1">Subject</label>
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full bg-white border border-zinc-300 rounded-lg px-3.5 py-2.5 text-sm text-[#111111] focus:outline-none focus:border-black"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-zinc-600 mb-1">Message</label>
            <textarea
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full bg-white border border-zinc-300 rounded-lg px-3.5 py-2.5 text-sm text-[#111111] focus:outline-none focus:border-black"
            />
          </div>
        </div>

        <div className="mt-6">
          <a
            href={mailtoHref}
            className="w-full justify-center px-5 py-3 rounded-full bg-[#111111] hover:bg-zinc-800 text-white font-semibold text-sm flex items-center gap-2 transition-colors"
          >
            <span>Open Email Client</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
};
