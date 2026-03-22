import { useState, useEffect, useRef } from "react";
import { Play, RotateCcw, ChevronLeft, Clock, CheckCircle2, Circle, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { WorkflowSimulatorData } from "@/lib/workflowSimulatorData";

interface Props {
  data: WorkflowSimulatorData;
}

interface LogEntry {
  time: string;
  message: string;
  stepIndex: number;
}

export default function WorkflowSimulator({ data }: Props) {
  const [currentStep, setCurrentStep] = useState(-1); // -1 = not started
  const [executing, setExecuting] = useState(false);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [log, setLog] = useState<LogEntry[]>([]);
  const [changedFields, setChangedFields] = useState<Set<string>>(new Set());
  const [startTime] = useState(() => Date.now());
  const logRef = useRef<HTMLDivElement>(null);

  const totalSteps = data.steps.length;
  const isComplete = completedSteps.length === totalSteps;
  const hasStarted = currentStep >= 0;

  function getElapsed() {
    const ms = Date.now() - startTime;
    const s = Math.floor(ms / 1000);
    const m = Math.floor(s / 60);
    if (m > 0) return `${m}m ${s % 60}s`;
    return `${s}s`;
  }

  function addLog(stepIndex: number, message: string) {
    const now = new Date();
    const time = now.toTimeString().slice(0, 8);
    setLog((prev) => [...prev, { time, message, stepIndex }]);
  }

  useEffect(() => {
    if (logRef.current) {
      logRef.current.scrollTop = logRef.current.scrollHeight;
    }
  }, [log]);

  async function executeStep() {
    if (executing || isComplete) return;
    const nextStep = currentStep + 1;
    if (nextStep >= totalSteps) return;

    setExecuting(true);
    setCurrentStep(nextStep);

    // Highlight changed state fields
    const step = data.steps[nextStep];
    const highlighted = new Set(
      step.systemState.filter((f) => f.highlight).map((f) => f.label)
    );
    setChangedFields(highlighted);

    // Add to log
    addLog(nextStep, `[STEP ${nextStep + 1}/${totalSteps}] ${step.logEntry} — ${step.duration}`);

    await new Promise((r) => setTimeout(r, 700));

    setCompletedSteps((prev) => [...prev, nextStep]);
    setExecuting(false);

    // Clear highlights after 2s
    setTimeout(() => setChangedFields(new Set()), 2000);
  }

  function resetSimulator() {
    setCurrentStep(-1);
    setCompletedSteps([]);
    setLog([]);
    setChangedFields(new Set());
    setExecuting(false);
  }

  const activeStep = currentStep >= 0 ? data.steps[currentStep] : null;

  return (
    <div className="space-y-6">
      {/* Step Progress Bar */}
      <div className="brand-card p-5">
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider font-sans">
            Workflow Progress
          </span>
          <span className="text-xs text-muted-foreground font-sans font-mono">
            {completedSteps.length} / {totalSteps} steps
          </span>
        </div>
        <div className="flex items-center gap-1.5 flex-wrap">
          {data.steps.map((step, i) => {
            const isDone = completedSteps.includes(i);
            const isActive = currentStep === i;
            return (
              <div key={i} className="flex items-center gap-1.5">
                <div className="flex flex-col items-center gap-1">
                  <div
                    className={`
                      w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold font-sans transition-all duration-500
                      ${isDone
                        ? "bg-emerald-500 text-white shadow-[0_0_12px_rgba(16,185,129,0.4)]"
                        : isActive
                        ? "bg-primary text-white shadow-[0_0_16px_rgba(204,51,51,0.5)] ring-2 ring-primary/30 animate-pulse"
                        : "bg-muted text-muted-foreground"
                      }
                    `}
                  >
                    {isDone ? <CheckCircle2 className="w-4 h-4" /> : i + 1}
                  </div>
                  <span className={`text-[9px] font-sans text-center leading-tight max-w-[52px] ${isActive ? "text-primary font-semibold" : isDone ? "text-emerald-600" : "text-muted-foreground"}`}>
                    {step.shortTitle}
                  </span>
                </div>
                {i < totalSteps - 1 && (
                  <div className={`w-6 h-px mb-4 transition-all duration-500 ${completedSteps.includes(i) ? "bg-emerald-400" : "bg-border"}`} />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Simulator Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        {/* Left: Step Content (3 cols) */}
        <div className="lg:col-span-3 space-y-4">
          {/* Step Card */}
          <div className="brand-card p-6 min-h-[280px] relative overflow-hidden">
            {/* Subtle active glow */}
            {executing && (
              <div className="absolute inset-0 bg-primary/3 animate-pulse pointer-events-none" />
            )}

            {!hasStarted ? (
              <div className="flex flex-col items-center justify-center h-full py-8 text-center">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <Play className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2 font-sans">{data.title}</h3>
                <p className="text-sm text-muted-foreground max-w-xs font-sans leading-relaxed">{data.overview}</p>
                <div className="flex items-center gap-2 mt-4 text-xs text-muted-foreground font-sans">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{totalSteps} steps</span>
                </div>
              </div>
            ) : activeStep ? (
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-semibold text-primary font-sans uppercase tracking-wider">
                        Step {currentStep + 1} of {totalSteps}
                      </span>
                      {executing && (
                        <span className="flex items-center gap-1 text-xs text-amber-500 font-sans">
                          <Zap className="w-3 h-3 animate-pulse" /> Executing...
                        </span>
                      )}
                    </div>
                    <h3 className="text-xl font-bold text-foreground font-sans">{activeStep.title}</h3>
                  </div>
                  <span className="text-xs font-mono bg-muted px-2 py-1 rounded text-muted-foreground shrink-0">
                    {activeStep.duration}
                  </span>
                </div>

                <p className="text-sm text-muted-foreground leading-relaxed font-sans">{activeStep.description}</p>

                {/* Details */}
                <ul className="space-y-1.5">
                  {activeStep.details.map((d, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-muted-foreground font-sans">
                      <CheckCircle2 className="w-3.5 h-3.5 text-primary mt-0.5 shrink-0" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>

                {/* Data Fields (monospace) */}
                {activeStep.dataFields && activeStep.dataFields.length > 0 && (
                  <div className="bg-slate-950 rounded-lg p-4 space-y-1.5 border border-slate-800">
                    {activeStep.dataFields.map((f, i) => (
                      <div key={i} className="flex items-start gap-3 text-xs font-mono">
                        <span className="text-slate-500 shrink-0 w-36">{f.label}</span>
                        <span className="text-cyan-300">{f.value}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Credentials Consumed */}
                {activeStep.credentials.length > 0 && (
                  <div>
                    <span className="text-xs text-muted-foreground font-sans font-semibold uppercase tracking-wider">Credentials Active</span>
                    <div className="flex flex-wrap gap-1.5 mt-1.5">
                      {activeStep.credentials.map((c, i) => (
                        <span key={i} className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20 font-sans font-medium">
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Participants */}
                {activeStep.participants.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {activeStep.participants.map((p, i) => (
                      <span key={i} className="text-xs px-2.5 py-0.5 rounded-full border border-[#CC3333]/30 text-[#CC3333] bg-[#CC3333]/5 font-sans">
                        {p}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ) : null}
          </div>

          {/* Controls */}
          <div className="flex items-center gap-3">
            {!isComplete ? (
              <Button
                onClick={executeStep}
                disabled={executing}
                className="gap-2 font-sans bg-primary hover:bg-primary/90 text-white px-6"
              >
                {executing ? (
                  <>
                    <Zap className="w-4 h-4 animate-pulse" />
                    Executing...
                  </>
                ) : !hasStarted ? (
                  <>
                    <Play className="w-4 h-4" />
                    Start Simulation
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" />
                    Execute Step {currentStep + 2}
                  </>
                )}
              </Button>
            ) : (
              <div className="flex items-center gap-2 text-sm text-emerald-600 font-sans font-semibold">
                <CheckCircle2 className="w-5 h-5" />
                Workflow Complete
              </div>
            )}

            {hasStarted && (
              <Button variant="ghost" onClick={resetSimulator} className="gap-2 text-sm font-sans text-muted-foreground">
                <RotateCcw className="w-3.5 h-3.5" />
                Reset
              </Button>
            )}

            {hasStarted && (
              <div className="flex items-center gap-1.5 ml-auto text-xs text-muted-foreground font-sans">
                <Clock className="w-3.5 h-3.5" />
                <span>Elapsed: {getElapsed()}</span>
              </div>
            )}
          </div>
        </div>

        {/* Right: System State + Log (2 cols) */}
        <div className="lg:col-span-2 space-y-4">
          {/* System State Panel */}
          <div className="brand-card p-4">
            <div className="flex items-center gap-2 mb-3">
              <div className={`w-2 h-2 rounded-full ${hasStarted ? "bg-emerald-400 animate-pulse" : "bg-muted-foreground"}`} />
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider font-sans">System State</span>
            </div>
            <div className="space-y-2">
              {!hasStarted ? (
                <p className="text-xs text-muted-foreground font-sans italic">Awaiting simulation start...</p>
              ) : activeStep ? (
                activeStep.systemState.map((field, i) => (
                  <div
                    key={i}
                    className={`
                      flex items-start justify-between gap-2 p-2 rounded text-xs transition-all duration-500
                      ${changedFields.has(field.label)
                        ? "bg-primary/10 border border-primary/20 shadow-[0_0_8px_rgba(204,51,51,0.15)]"
                        : "bg-muted/40"
                      }
                    `}
                  >
                    <span className="text-muted-foreground font-sans shrink-0">{field.label}</span>
                    <span className={`font-mono font-semibold text-right ${changedFields.has(field.label) ? "text-primary" : "text-foreground"}`}>
                      {field.value}
                    </span>
                  </div>
                ))
              ) : null}
            </div>
          </div>

          {/* Execution Log */}
          <div className="brand-card p-4">
            <div className="flex items-center gap-2 mb-3">
              <div className={`w-2 h-2 rounded-full ${log.length > 0 ? "bg-cyan-400" : "bg-muted-foreground"}`} />
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider font-sans">Execution Log</span>
            </div>
            <div
              ref={logRef}
              className="bg-slate-950 rounded-lg p-3 h-48 overflow-y-auto space-y-1.5 border border-slate-800"
            >
              {log.length === 0 ? (
                <p className="text-xs text-slate-600 font-mono italic">$ awaiting execution...</p>
              ) : (
                log.map((entry, i) => (
                  <div key={i} className="flex gap-2 text-xs font-mono">
                    <span className="text-slate-600 shrink-0">{entry.time}</span>
                    <span className="text-cyan-300 leading-relaxed">{entry.message}</span>
                  </div>
                ))
              )}
              {executing && (
                <div className="flex gap-2 text-xs font-mono">
                  <span className="text-slate-600">...</span>
                  <span className="text-amber-400 animate-pulse">processing...</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Outcome Panel (shown when complete) */}
      {isComplete && (
        <div className="brand-card p-6 border-l-4 border-l-emerald-500 bg-emerald-50/30 dark:bg-emerald-950/20">
          <div className="flex items-center gap-2 mb-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-500" />
            <h3 className="text-base font-semibold text-foreground font-sans">Workflow Outcome</h3>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed font-sans mb-5">{data.outcome}</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {data.outcomeMetrics.map((m, i) => (
              <div key={i} className="bg-background rounded-lg p-3 text-center border border-border">
                <div className="text-xl font-bold text-primary font-sans">{m.value}</div>
                <div className="text-xs font-semibold text-foreground font-sans mt-0.5">{m.label}</div>
                {m.sub && <div className="text-xs text-muted-foreground font-sans">{m.sub}</div>}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
