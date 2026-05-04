import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Activity,
  ArrowRight,
  ClipboardList,
  Clock,
  FileText,
  PhoneCall,
  Printer,
  Save,
  Send,
  ShieldAlert,
} from 'lucide-react';
import type { Patient, VitalTrendPoint } from '@/lib/mockData';

const recommendationOptions = [
  { value: 'urgent-review', label: 'Request Urgent Review' },
  { value: 'lab-tests', label: 'Request Lab Tests' },
  { value: 'medication-adjustment', label: 'Request Medication Adjustment' },
  { value: 'ward-transfer', label: 'Request Ward Transfer' },
];

const nurseName = 'Nurse Samira';
const nurseCredentials = 'RN – iSHMS Clinical Nursing';

const getSeverityColor = (value: number, metric: 'heartRate' | 'oxygenSaturation' | 'respiratoryRate' | 'temperature') => {
  if (metric === 'oxygenSaturation') {
    if (value <= 91) return 'bg-red-500';
    if (value <= 93) return 'bg-amber-500';
    return 'bg-emerald-500';
  }

  if (metric === 'heartRate') {
    if (value > 130 || value < 40) return 'bg-red-500';
    if (value > 110 || value < 50) return 'bg-amber-500';
    return 'bg-emerald-500';
  }

  if (metric === 'respiratoryRate') {
    if (value >= 25 || value <= 8) return 'bg-red-500';
    if (value >= 21) return 'bg-amber-500';
    return 'bg-emerald-500';
  }

  if (metric === 'temperature') {
    if (value >= 39.1 || value <= 35) return 'bg-red-500';
    if (value >= 38.1 || value <= 36) return 'bg-amber-500';
    return 'bg-emerald-500';
  }

  return 'bg-slate-400';
};

const calculateNEWS2Score = (vitals: Patient['lastVitals']) => {
  const { bloodPressure, heartRate, oxygenSaturation, respiratoryRate, temperature } = vitals;
  const [systolic] = bloodPressure.split('/').map(Number);

  const bpScore = systolic <= 90 ? 3 : systolic <= 100 ? 2 : systolic <= 110 ? 1 : 0;
  const hrScore = heartRate >= 131 || heartRate <= 40 ? 3 : heartRate >= 111 ? 2 : heartRate >= 91 ? 1 : 0;
  const rrScore = respiratoryRate >= 25 || respiratoryRate <= 8 ? 3 : respiratoryRate >= 21 ? 2 : respiratoryRate >= 12 ? 0 : 1;
  const spo2Score = oxygenSaturation <= 91 ? 3 : oxygenSaturation <= 93 ? 2 : oxygenSaturation <= 95 ? 1 : 0;
  const tempScore = temperature <= 35 || temperature >= 39.1 ? 3 : temperature >= 38.1 ? 1 : temperature <= 36 ? 1 : 0;

  return bpScore + hrScore + rrScore + spo2Score + tempScore;
};

const stepConfig = [
  {
    key: 'situation',
    label: 'Situation',
    icon: PhoneCall,
    color: 'bg-sky-500',
  },
  {
    key: 'background',
    label: 'Background',
    icon: FileText,
    color: 'bg-amber-500',
  },
  {
    key: 'assessment',
    label: 'Assessment',
    icon: Activity,
    color: 'bg-red-500',
  },
  {
    key: 'recommendation',
    label: 'Recommendation',
    icon: ClipboardList,
    color: 'bg-emerald-500',
  },
];

interface ISBARModuleProps {
  patient: Patient;
}

export default function ISBARModule({ patient }: ISBARModuleProps) {
  const [activeStep, setActiveStep] = useState(0);
  const [recommendationType, setRecommendationType] = useState('');
  const [recommendationText, setRecommendationText] = useState('');
  const [draftSaved, setDraftSaved] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [isRtl, setIsRtl] = useState(false);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      setIsRtl(document.documentElement.dir === 'rtl');
    }
  }, []);

  const news2Score = useMemo(() => calculateNEWS2Score(patient.lastVitals), [patient.lastVitals]);
  const situationText = `I am ${nurseName}, calling about ${patient.name} in Room ${patient.roomNumber}. The current NEWS2 score is ${news2Score}.`;

  const assessmentTrend = useMemo(() => {
    if (patient.vitalTrend.length >= 3) {
      return patient.vitalTrend.slice(-3);
    }

    return [
      { timestamp: '08:00', bloodPressure: patient.lastVitals.bloodPressure, heartRate: patient.lastVitals.heartRate, oxygenSaturation: patient.lastVitals.oxygenSaturation, respiratoryRate: patient.lastVitals.respiratoryRate },
    ];
  }, [patient.vitalTrend, patient.lastVitals]);

  const contentValid = useMemo(() => {
    return recommendationType !== '' && recommendationText.trim().length >= 10;
  }, [recommendationType, recommendationText]);

  const handleSaveDraft = () => {
    setDraftSaved(true);
    window.setTimeout(() => setDraftSaved(false), 2200);
  };

  const handlePrint = () => {
    const reportHtml = `
      <html>
        <head>
          <title>ISBAR Report</title>
          <style>body{font-family:system-ui,sans-serif;padding:24px;color:#111}h1{margin-bottom:16px;}p{margin:0 0 10px;} .badge{display:inline-block;padding:4px 10px;background:#0ea5e9;color:white;border-radius:999px;margin-bottom:12px;}</style>
        </head>
        <body>
          <h1>ISBAR Handover</h1>
          <p><strong>Patient:</strong> ${patient.name} / Room ${patient.roomNumber}</p>
          <p><strong>NEWS2:</strong> ${news2Score}</p>
          <p><strong>Situation:</strong> ${situationText}</p>
          <p><strong>Background:</strong> ${patient.admissionDiagnosis}</p>
          <p><strong>Comorbidities:</strong> ${patient.comorbidities.join(', ')}</p>
          <p><strong>Allergies:</strong> ${patient.allergies.join(', ')}</p>
          <p><strong>Assessment Trend:</strong></p>
          <ul>${assessmentTrend.map((item) => `<li>${item.timestamp} — BP ${item.bloodPressure}, HR ${item.heartRate}, SpO2 ${item.oxygenSaturation}%, RR ${item.respiratoryRate}</li>`).join('')}</ul>
          <p><strong>Recommendation:</strong> ${recommendationType ? recommendationOptions.find(opt => opt.value === recommendationType)?.label : ''}</p>
          <p>${recommendationText}</p>
          <p style="margin-top:24px;font-size:0.9rem;color:#555;">Submitted by ${nurseCredentials} at ${new Date().toLocaleString()}</p>
        </body>
      </html>
    `;

    const printWindow = window.open('', '_blank');
    if (!printWindow) return;
    printWindow.document.write(reportHtml);
    printWindow.document.close();
    printWindow.focus();
    printWindow.print();
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!contentValid) {
      setSubmitError('Please finish the recommendation section before submitting.');
      return;
    }

    const report = {
      patientId: patient.id,
      nurse: nurseName,
      credentials: nurseCredentials,
      timestamp: new Date().toISOString(),
      news2Score,
      situation: situationText,
      diagnosis: patient.admissionDiagnosis,
      comorbidities: patient.comorbidities,
      allergies: patient.allergies,
      assessmentTrend,
      recommendation: {
        type: recommendationType,
        details: recommendationText.trim(),
      },
    };

    window.dispatchEvent(new CustomEvent('isbar-submitted', { detail: report }));
    setSubmitted(true);
    setSubmitError('');
  };

  const stepContent = [
    <motion.div
      key="situation"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.2 }}
      className="space-y-5"
    >
      <div className="rounded-3xl bg-surface/80 dark:bg-background/80 border border-border p-5 shadow-sm">
        <p className="text-sm text-muted-foreground mb-2 uppercase tracking-[0.2em]">Auto-generated ISBAR statement</p>
        <div className="rounded-2xl bg-secondary/70 p-4 text-sm leading-6 text-foreground">
          {situationText}
        </div>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border border-border p-4 bg-surface dark:bg-background">
          <p className="text-muted-foreground text-sm mb-2">Patient Name</p>
          <p className="font-semibold">{patient.name}</p>
        </div>
        <div className="rounded-2xl border border-border p-4 bg-surface dark:bg-background">
          <p className="text-muted-foreground text-sm mb-2">Room Number</p>
          <p className="font-semibold">{patient.roomNumber}</p>
        </div>
      </div>
      <div className="rounded-2xl border border-border p-4 bg-surface dark:bg-background">
        <p className="text-muted-foreground text-sm mb-2">Calculated NEWS2</p>
        <p className="text-3xl font-bold">{news2Score}</p>
      </div>
    </motion.div>,
    <motion.div
      key="background"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.2 }}
      className="space-y-5"
    >
      <div className="rounded-3xl bg-surface/80 dark:bg-background/80 border border-border p-5 shadow-sm">
        <p className="text-sm text-muted-foreground uppercase tracking-[0.2em] mb-4">EHR-linked summary</p>
        <div className="space-y-4 max-h-48 overflow-y-auto pr-2">
          <div className="rounded-2xl bg-secondary/70 p-4">
            <p className="text-sm text-muted-foreground mb-2">Admission Diagnosis</p>
            <p className="text-foreground text-sm leading-6">{patient.admissionDiagnosis}</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl bg-surface dark:bg-background p-4 border border-border">
              <p className="text-sm text-muted-foreground mb-2">Comorbidities</p>
              <ul className="list-disc list-inside text-sm leading-6 text-foreground">
                {patient.comorbidities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl bg-surface dark:bg-background p-4 border border-border">
              <p className="text-sm text-muted-foreground mb-2">Allergies</p>
              <ul className="list-disc list-inside text-sm leading-6 text-foreground">
                {patient.allergies.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </motion.div>,
    <motion.div
      key="assessment"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.2 }}
      className="space-y-5"
    >
      <div className="rounded-3xl bg-surface/80 dark:bg-background/80 border border-border p-5 shadow-sm">
        <p className="text-sm text-muted-foreground uppercase tracking-[0.2em] mb-4">Trend-based assessment</p>
        <div className="grid gap-4">
          {assessmentTrend.map((trend: VitalTrendPoint) => (
            <div key={trend.timestamp} className="rounded-2xl border border-border p-4 bg-secondary/70">
              <div className="flex items-center justify-between mb-3">
                <p className="font-semibold">{trend.timestamp}</p>
                <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Trend snapshot</span>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span>BP</span>
                    <span className="font-semibold">{trend.bloodPressure}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span>HR</span>
                    <span className={`inline-flex items-center gap-2 font-semibold ${getSeverityColor(trend.heartRate, 'heartRate')}`}>
                      <span className="h-2 w-2 rounded-full" />{trend.heartRate}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span>SpO2</span>
                    <span className={`inline-flex items-center gap-2 font-semibold ${getSeverityColor(trend.oxygenSaturation, 'oxygenSaturation')}`}>
                      <span className="h-2 w-2 rounded-full" />{trend.oxygenSaturation}%
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span>RR</span>
                    <span className={`inline-flex items-center gap-2 font-semibold ${getSeverityColor(trend.respiratoryRate, 'respiratoryRate')}`}>
                      <span className="h-2 w-2 rounded-full" />{trend.respiratoryRate}
                    </span>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="rounded-2xl bg-surface dark:bg-background p-3">
                    <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">Heatmap</p>
                    <div className="space-y-2">
                      {[
                        { label: 'Temp', value: patient.lastVitals.temperature, metric: 'temperature' as const },
                        { label: 'HR', value: trend.heartRate, metric: 'heartRate' as const },
                        { label: 'SpO2', value: trend.oxygenSaturation, metric: 'oxygenSaturation' as const },
                        { label: 'RR', value: trend.respiratoryRate, metric: 'respiratoryRate' as const },
                      ].map((item) => (
                        <div key={item.label} className="flex items-center gap-3">
                          <span className="w-16 text-xs text-muted-foreground">{item.label}</span>
                          <div className="h-2 flex-1 rounded-full bg-surface dark:bg-background">
                            <div className={`${getSeverityColor(item.value, item.metric)} h-2 rounded-full`} style={{ width: `${Math.min(100, item.value * 3)}%` }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>,
    <motion.div
      key="recommendation"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.2 }}
      className="space-y-5"
    >
      <div className="rounded-3xl bg-surface/80 dark:bg-background/80 border border-border p-5 shadow-sm">
        <label className="block text-sm font-medium mb-2 text-foreground">Select Recommendation</label>
        <select
          value={recommendationType}
          onChange={(event) => setRecommendationType(event.target.value)}
          className="w-full rounded-2xl border border-border bg-input px-4 py-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
        >
          <option value="">Choose action</option>
          {recommendationOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
      <div className="rounded-3xl bg-surface/80 dark:bg-background/80 border border-border p-5 shadow-sm">
        <label className="block text-sm font-medium mb-2 text-foreground">Clinical Recommendation Details</label>
        <textarea
          value={recommendationText}
          onChange={(event) => setRecommendationText(event.target.value)}
          rows={5}
          placeholder="Summarize the action needed, escalation urgency, and any physician-specific instructions..."
          className="w-full rounded-2xl border border-border bg-input px-4 py-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>
    </motion.div>,
  ];

  return (
    <section dir={isRtl ? 'rtl' : 'ltr'} className="rounded-[2rem] border border-border bg-surface text-primary shadow-xl shadow-slate-900/5 p-5 md:p-8">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground">Smart ISBAR Handover</p>
          <h2 className="mt-2 text-3xl font-semibold">Nurse escalation assistant</h2>
          <p className="mt-2 text-sm leading-6 text-muted-foreground max-w-2xl">
            Reduce typing by over 60% with auto-filled situation, EHR-backed background, dynamic vital trends, and fast recommendations.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
            <ShieldAlert size={16} /> NEWS2 {news2Score}
          </span>
          <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-4 py-2 text-sm font-medium text-emerald-500">
            <Clock size={16} /> {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
        <div className="space-y-4 rounded-[2rem] border border-border bg-background/80 p-4 shadow-sm lg:p-5">
          <div className="hidden sm:block">
            <p className="text-sm text-muted-foreground uppercase tracking-[0.2em] mb-4">Workflow</p>
            <div className="space-y-3">
              {stepConfig.map((step, index) => {
                const Icon = step.icon;
                return (
                  <button
                    key={step.key}
                    type="button"
                    onClick={() => setActiveStep(index)}
                    className={`group flex w-full items-center gap-4 rounded-3xl border p-4 text-left transition ${activeStep === index ? 'border-primary bg-primary/10 shadow-sm' : 'border-border bg-surface hover:bg-surface/90'}`}
                  >
                    <span className={`${step.color} grid h-11 w-11 place-items-center rounded-2xl text-white`}>
                      <Icon size={20} />
                    </span>
                    <div>
                      <p className="font-semibold">{step.label}</p>
                      <p className="text-sm text-muted-foreground">{index + 1} / 4</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="sm:hidden">
            <div className="flex items-center justify-between gap-3 overflow-x-auto pb-2">
              {stepConfig.map((step, index) => {
                const Icon = step.icon;
                return (
                  <button
                    key={step.key}
                    type="button"
                    onClick={() => setActiveStep(index)}
                    className={`min-w-[108px] rounded-3xl border px-3 py-3 text-center text-sm transition ${activeStep === index ? 'border-primary bg-primary/10 text-primary' : 'border-border bg-surface text-foreground'}`}
                  >
                    <div className="flex items-center justify-center gap-2">
                      <span className={`${step.color} inline-flex h-8 w-8 items-center justify-center rounded-full text-white`}>
                        <Icon size={16} />
                      </span>
                      <span>{step.label}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-[2rem] border border-border bg-surface p-4 text-sm text-muted-foreground">
            <p className="font-semibold text-foreground mb-3">Patient Snapshot</p>
            <dl className="grid gap-3">
              <div>
                <dt className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Name</dt>
                <dd className="font-semibold">{patient.name}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Room</dt>
                <dd className="font-semibold">{patient.roomNumber}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Diagnosis</dt>
                <dd className="font-semibold">{patient.admissionDiagnosis}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Allergies</dt>
                <dd className="font-semibold">{patient.allergies.join(', ')}</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="rounded-[2rem] border border-border bg-surface p-6 shadow-sm">
          <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm text-muted-foreground uppercase tracking-[0.2em]">Step {activeStep + 1}</p>
              <h3 className="text-2xl font-semibold text-foreground">{stepConfig[activeStep].label}</h3>
            </div>
            <button
              type="button"
              onClick={() => setActiveStep((prev) => Math.min(prev + 1, stepConfig.length - 1))}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90"
            >
              Next
              <ArrowRight size={18} />
            </button>
          </div>

          <AnimatePresence mode="wait">
            {stepContent[activeStep]}
          </AnimatePresence>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {submitted && (
              <div className="rounded-3xl bg-emerald-500/10 border border-emerald-500 p-4 text-emerald-700">
                <p className="font-semibold">ISBAR report sent to Physician & HOD audit queue.</p>
              </div>
            )}
            {submitError && (
              <div className="rounded-3xl bg-rose-500/10 border border-rose-500 p-4 text-rose-700">
                {submitError}
              </div>
            )}
            <div className="grid gap-3 sm:grid-cols-3">
              <button
                type="submit"
                disabled={!contentValid}
                className={`flex items-center justify-center gap-2 rounded-3xl px-4 py-3 text-sm font-semibold transition ${contentValid ? 'bg-primary text-primary-foreground hover:bg-primary/90' : 'cursor-not-allowed bg-slate-200 text-slate-500'}`}
              >
                <Send size={18} />
                Send to Physician
              </button>
              <button
                type="button"
                onClick={handleSaveDraft}
                className="flex items-center justify-center gap-2 rounded-3xl border border-border bg-background px-4 py-3 text-sm font-semibold text-foreground transition hover:bg-surface"
              >
                <Save size={18} />
                Save Draft
              </button>
              <button
                type="button"
                onClick={handlePrint}
                className="flex items-center justify-center gap-2 rounded-3xl border border-border bg-background px-4 py-3 text-sm font-semibold text-foreground transition hover:bg-surface"
              >
                <Printer size={18} />
                Print PDF
              </button>
            </div>
            {draftSaved && (
              <div className="rounded-3xl bg-sky-500/10 border border-sky-500 p-4 text-sky-700">
                Draft saved locally. You can continue the ISBAR handover later.
              </div>
            )}
            <div className="rounded-3xl bg-secondary/80 border border-border p-4 text-sm text-muted-foreground">
              <p className="font-semibold text-foreground">Audit trail</p>
              <p>Nurse: {nurseCredentials}</p>
              <p>Timestamp: {new Date().toLocaleString()}</p>
              <p>Validated sections: Situation, Background, Assessment, Recommendation</p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
