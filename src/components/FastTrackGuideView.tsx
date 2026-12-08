import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Eraser,
  Eye,
  EyeOff,
  Flame,
  Layers,
  Mic,
  PenTool,
  Undo2,
  Volume2,
} from 'lucide-react';
import {
  FASTTRACK_UI_BY_LOCALE,
  RADICAL_SHORTCUTS,
  SPEAK_PATTERN_FRAMES,
  TONE_PAIR_DRILLS,
  WRITING_PAD_CHARS,
} from '../data/fastTrackContent';
import { useI18n } from '../hooks/useI18n';
import type { SpeechSpeed } from '../hooks/useSpeech';
import { SPEECH_SPEED_OPTIONS } from '../hooks/useSpeech';
import type { CourseId, Lesson } from '../types/hsk';
import { handleInkCardPointerMove } from '../utils/inkSpotlight';
import { HighlightedChineseText } from './HighlightedChineseText';

interface FastTrackGuideViewProps {
  course: CourseId;
  onChangeCourse: (course: CourseId) => void;
  lessons: Lesson[];
  speakingKey: string | null;
  speechProgress: number;
  speechRate: SpeechSpeed;
  onChangeSpeechRate: (rate: SpeechSpeed) => void;
  onSpeak: (text: string, key: string) => void;
  onOpenPreTestReview: () => void;
  onOpenMockTest: () => void;
  onBackToStudy: () => void;
}

type GuideTab = 'sprint' | 'speak' | 'write' | 'study';

const CHECKLIST_STORAGE_KEY = 'hsk_fasttrack_checklist_v1';

interface StrokePoint {
  x: number;
  y: number;
}

export const FastTrackGuideView: React.FC<FastTrackGuideViewProps> = ({
  course,
  onChangeCourse,
  lessons,
  speakingKey,
  speechProgress,
  speechRate,
  onChangeSpeechRate,
  onSpeak,
  onOpenPreTestReview,
  onOpenMockTest,
  onBackToStudy,
}) => {
  const { locale, localeConfig, localizeLesson, t } = useI18n();
  const ui = FASTTRACK_UI_BY_LOCALE[locale];

  const [activeTab, setActiveTab] = useState<GuideTab>('sprint');
  const [selectedPlanId, setSelectedPlanId] = useState<'7d' | '14d' | '30d'>('14d');
  const [checkedSteps, setCheckedSteps] = useState<Record<string, boolean>>(() => {
    try {
      const raw = localStorage.getItem(CHECKLIST_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as Record<string, boolean>) : {};
    } catch {
      return {};
    }
  });

  // Speaking shadowing state
  const [shadowIndex, setShadowIndex] = useState<number>(0);
  const [shadowStepDone, setShadowStepDone] = useState<[boolean, boolean, boolean]>([
    false,
    false,
    false,
  ]);

  // Writing Tianzige pad state
  const [selectedCharIndex, setSelectedCharIndex] = useState<number>(0);
  const [showGhostChar, setShowGhostChar] = useState<boolean>(true);
  const [strokes, setStrokes] = useState<StrokePoint[][]>([]);
  const isDrawingRef = useRef<boolean>(false);
  const currentStrokeRef = useRef<StrokePoint[]>([]);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(checkedSteps));
    } catch {
      // Ignore storage errors
    }
  }, [checkedSteps]);

  const activePlan = useMemo(
    () => ui.plans.find((p) => p.id === selectedPlanId) ?? ui.plans[0],
    [selectedPlanId, ui.plans]
  );

  const completedCount = activePlan.steps.filter(
    (_, idx) => checkedSteps[`${activePlan.id}_${idx}`]
  ).length;

  // Real speaking sentences drawn from the active course
  const shadowingPool = useMemo(() => {
    const items: { cn: string; py: string; en: string; lessonId: number }[] = [];
    for (const raw of lessons) {
      const loc = localizeLesson(raw);
      const firstLine = loc.texts[0]?.lines[0];
      if (firstLine) {
        items.push({
          cn: firstLine.cn,
          py: firstLine.py,
          en: firstLine.en,
          lessonId: loc.id,
        });
      }
      if (items.length >= 12) break;
    }
    return items;
  }, [lessons, localizeLesson]);

  const activeShadowSentence =
    shadowingPool[shadowIndex % Math.max(1, shadowingPool.length)] ?? {
      cn: '只要每天坚持练习，你的中文就会越说越好。',
      py: 'Zhǐyào měitiān jiānchí liànxí, nǐ de Zhōngwén jiù huì yuè shuō yuè hǎo.',
      en: 'As long as you practice every day, your Chinese will get better and better.',
      lessonId: 1,
    };

  const activePadChar = WRITING_PAD_CHARS[selectedCharIndex] ?? WRITING_PAD_CHARS[0];

  // Redraw Tianzige canvas whenever strokes or ghost setting change
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const size = canvas.width;
    ctx.clearRect(0, 0, size, size);

    // Subtle Tianzige dashed crosslines
    ctx.save();
    ctx.strokeStyle = 'rgba(180, 43, 30, 0.24)';
    ctx.lineWidth = 1.25;
    ctx.setLineDash([6, 5]);
    ctx.beginPath();
    ctx.moveTo(size / 2, 0);
    ctx.lineTo(size / 2, size);
    ctx.moveTo(0, size / 2);
    ctx.lineTo(size, size / 2);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(165, 120, 44, 0.16)';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(size, size);
    ctx.moveTo(size, 0);
    ctx.lineTo(0, size);
    ctx.stroke();
    ctx.restore();

    // User strokes
    ctx.save();
    ctx.strokeStyle = '#B42B1E';
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    for (const stroke of strokes) {
      if (stroke.length < 2) {
        if (stroke.length === 1) {
          ctx.beginPath();
          ctx.arc(stroke[0].x, stroke[0].y, 4, 0, Math.PI * 2);
          ctx.fillStyle = '#B42B1E';
          ctx.fill();
        }
        continue;
      }
      ctx.beginPath();
      ctx.moveTo(stroke[0].x, stroke[0].y);
      for (let i = 1; i < stroke.length; i++) {
        ctx.lineTo(stroke[i].x, stroke[i].y);
      }
      ctx.stroke();
    }
    ctx.restore();
  }, [strokes, activeTab]);

  const getCanvasPoint = (e: React.PointerEvent<HTMLCanvasElement>): StrokePoint => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / Math.max(1, rect.width);
    const scaleY = canvas.height / Math.max(1, rect.height);
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  };

  const handlePadPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    isDrawingRef.current = true;
    const pt = getCanvasPoint(e);
    currentStrokeRef.current = [pt];
    setStrokes((prev) => [...prev, [pt]]);
  };

  const handlePadPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    const pt = getCanvasPoint(e);
    currentStrokeRef.current = [...currentStrokeRef.current, pt];
    setStrokes((prev) => {
      if (prev.length === 0) return [[pt]];
      const copy = [...prev];
      copy[copy.length - 1] = currentStrokeRef.current;
      return copy;
    });
  };

  const handlePadPointerUp = () => {
    isDrawingRef.current = false;
    currentStrokeRef.current = [];
  };

  return (
    <div className="space-y-5">
      {/* Header Banner */}
      <section
        onPointerMove={handleInkCardPointerMove}
        className="ink-card bg-[#FCF8F0]/95 dark:bg-[#161B24]/95 rounded-2xl border border-[#DFD2BC] dark:border-[#2B3544] p-5 sm:p-6 shadow-xs backdrop-blur-xs space-y-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <button
            type="button"
            onClick={onBackToStudy}
            className="min-h-[38px] sm:min-h-0 px-3 py-1.5 rounded-xl border border-[#DFD2BC] dark:border-[#2B3544] bg-[#FFFDF9] dark:bg-[#1C2330] hover:bg-[#F0E6D2] dark:hover:bg-[#232D3D] text-xs font-semibold text-[#3A2D22] dark:text-slate-200 inline-flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5 rtl:rotate-180" />
            <span>{t.backToLessons}</span>
          </button>

          <button
            type="button"
            onClick={onOpenPreTestReview}
            className="min-h-[38px] sm:min-h-0 sm:ms-auto px-3 py-1.5 rounded-xl border border-[#DFD2BC] dark:border-[#2B3544] bg-[#F4EDE0] dark:bg-[#1C2330] hover:bg-[#EAE0CE] dark:hover:bg-[#242D3D] text-xs font-semibold text-[#3A2D22] dark:text-slate-200 inline-flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Layers className="w-3.5 h-3.5 text-crimson-600 dark:text-rose-300" />
            <span>{t.navPreTestReview}</span>
          </button>

          <motion.button
            whileTap={{ scale: 0.96 }}
            type="button"
            onClick={onOpenMockTest}
            className="w-full sm:w-auto min-h-[42px] sm:min-h-0 px-4 py-2 rounded-xl bg-crimson-600 hover:bg-crimson-700 text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 shadow-xs transition-colors cursor-pointer"
          >
            <ClipboardCheck className="w-4 h-4" />
            <span>{ui.ctaStartMock}</span>
          </motion.button>
        </div>

        <div className="space-y-2 max-w-3xl">
          <p className="text-xs font-semibold text-crimson-700 dark:text-rose-300 tracking-wide">
            {ui.badge}
          </p>
          <h1
            className="hanzi-serif text-2xl sm:text-3xl font-bold text-[#231A14] dark:text-slate-100 tracking-tight"
            dir={localeConfig.dir}
          >
            {ui.title}
          </h1>
          <p
            className="text-sm sm:text-base text-[#5E4E40] dark:text-slate-300 leading-relaxed"
            dir={localeConfig.dir}
          >
            {ui.subtitle}
          </p>
        </div>

        {/* Navigation Tabs + Course Switcher */}
        <div className="pt-4 border-t border-[#E8DEC9] dark:border-[#252E3D] flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex flex-wrap items-center gap-1 bg-[#EFE6D5] dark:bg-[#11161F] p-1 rounded-xl border border-[#E2D5BE] dark:border-[#2B3544]">
            {(
              [
                { id: 'sprint', label: ui.tabSprint, Icon: Flame },
                { id: 'speak', label: ui.tabSpeak, Icon: Mic },
                { id: 'write', label: ui.tabWrite, Icon: PenTool },
                { id: 'study', label: ui.tabStudy, Icon: BookOpen },
              ] as const
            ).map(({ id, label, Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => setActiveTab(id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                  activeTab === id
                    ? 'bg-crimson-600 text-white shadow-xs'
                    : 'text-[#5E4E40] dark:text-slate-300 hover:text-[#231A14] dark:hover:text-slate-100'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{label}</span>
              </button>
            ))}
          </div>

          <div className="inline-flex items-center gap-1 bg-[#EFE6D5] dark:bg-[#11161F] p-1 rounded-xl border border-[#E2D5BE] dark:border-[#2B3544]">
            <button
              type="button"
              onClick={() => onChangeCourse('hsk3')}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                course === 'hsk3'
                  ? 'bg-[#2C2118] dark:bg-crimson-600 text-[#FFFDF9] dark:text-white'
                  : 'text-[#6E5C4B] dark:text-slate-400'
              }`}
            >
              {t.courseHsk3Short}
            </button>
            <button
              type="button"
              onClick={() => onChangeCourse('hsk4')}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                course === 'hsk4'
                  ? 'bg-jade-600 text-white'
                  : 'text-[#6E5C4B] dark:text-slate-400'
              }`}
            >
              {t.courseHsk4Short}
            </button>
          </div>
        </div>
      </section>

      {/* MODULE 1: SPRINT PLANNER */}
      {activeTab === 'sprint' && (
        <section className="space-y-4">
          <div className="bg-[#FCF8F0]/95 dark:bg-[#161B24]/95 rounded-2xl border border-[#DFD2BC] dark:border-[#2B3544] p-5 sm:p-6 shadow-xs space-y-5">
            <div className="space-y-1.5">
              <h2 className="hanzi-serif text-xl font-bold text-[#231A14] dark:text-slate-100" dir={localeConfig.dir}>
                {ui.sprintTitle}
              </h2>
              <p className="text-sm text-[#5E4E40] dark:text-slate-300" dir={localeConfig.dir}>
                {ui.sprintDesc}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {ui.plans.map((plan) => {
                const selected = plan.id === activePlan.id;
                return (
                  <button
                    key={plan.id}
                    type="button"
                    onClick={() => setSelectedPlanId(plan.id)}
                    className={`rounded-xl border p-4 text-start space-y-1.5 transition-colors cursor-pointer ${
                      selected
                        ? 'bg-crimson-50/90 dark:bg-rose-950/45 border-crimson-500 dark:border-rose-400'
                        : 'bg-[#F4EDE0]/75 dark:bg-[#1C2330] border-[#E5D8C1] dark:border-[#2B3544] hover:border-bronze-400'
                    }`}
                  >
                    <p className="text-sm font-bold text-[#231A14] dark:text-slate-100" dir={localeConfig.dir}>
                      {plan.label}
                    </p>
                    <p className="text-xs font-semibold text-crimson-700 dark:text-rose-300" dir={localeConfig.dir}>
                      {plan.dailyTarget}
                    </p>
                    <p className="text-xs text-[#5E4E40] dark:text-slate-300 leading-relaxed" dir={localeConfig.dir}>
                      {plan.outcome}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Daily Checklist */}
            <div className="pt-4 border-t border-[#E8DEC9] dark:border-[#252E3D] space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-base font-bold text-[#231A14] dark:text-slate-100" dir={localeConfig.dir}>
                  {ui.dailyChecklistTitle}
                </h3>
                <div className="flex items-center gap-3 text-xs">
                  <span className="font-mono font-bold tabular-nums text-jade-700 dark:text-emerald-300">
                    {completedCount}/{activePlan.steps.length} {ui.checklistDoneLabel}
                  </span>
                  <button
                    type="button"
                    onClick={() => setCheckedSteps({})}
                    className="text-[#7A6856] dark:text-slate-400 hover:text-crimson-600 dark:hover:text-rose-300 font-semibold cursor-pointer"
                  >
                    {ui.resetChecklistBtn}
                  </button>
                </div>
              </div>

              <div className="h-2 rounded-full bg-[#E5D8C1] dark:bg-[#252F3F] overflow-hidden">
                <div
                  className="h-full bg-jade-600 dark:bg-emerald-400 transition-all duration-300"
                  style={{ width: `${(completedCount / activePlan.steps.length) * 100}%` }}
                />
              </div>

              <div className="space-y-2.5 pt-1">
                {activePlan.steps.map((stepText, idx) => {
                  const key = `${activePlan.id}_${idx}`;
                  const done = Boolean(checkedSteps[key]);
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() =>
                        setCheckedSteps((prev) => ({ ...prev, [key]: !prev[key] }))
                      }
                      className={`w-full p-3.5 rounded-xl border text-start flex items-center gap-3 transition-colors cursor-pointer ${
                        done
                          ? 'bg-jade-50/90 dark:bg-emerald-950/45 border-jade-500/60 dark:border-emerald-500/50 text-jade-800 dark:text-emerald-200'
                          : 'bg-[#FFFDF9] dark:bg-[#1C2330] border-[#DFD2BC] dark:border-[#2B3544] text-[#231A14] dark:text-slate-100 hover:bg-[#F4EDE0]/75'
                      }`}
                    >
                      <CheckCircle2
                        className={`w-5 h-5 shrink-0 ${
                          done ? 'text-jade-600 dark:text-emerald-400' : 'text-[#B5A48B] dark:text-slate-500'
                        }`}
                      />
                      <span className="text-sm font-medium leading-relaxed" dir={localeConfig.dir}>
                        {stepText}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* MODULE 2: SPEAK FLUENTLY */}
      {activeTab === 'speak' && (
        <section className="space-y-4">
          <div className="bg-[#FCF8F0]/95 dark:bg-[#161B24]/95 rounded-2xl border border-[#DFD2BC] dark:border-[#2B3544] p-5 sm:p-6 shadow-xs space-y-5">
            <div className="space-y-1.5">
              <h2 className="hanzi-serif text-xl font-bold text-[#231A14] dark:text-slate-100" dir={localeConfig.dir}>
                {ui.speakTitle}
              </h2>
              <p className="text-sm text-[#5E4E40] dark:text-slate-300" dir={localeConfig.dir}>
                {ui.speakDesc}
              </p>
            </div>

            {/* 1. Tone Pair Muscle Memory */}
            <div className="space-y-3 pt-2 border-t border-[#E8DEC9] dark:border-[#252E3D]">
              <h3 className="text-base font-bold text-[#231A14] dark:text-slate-100" dir={localeConfig.dir}>
                {ui.tonePairTitle}
              </h3>
              <p className="text-xs sm:text-sm text-[#5E4E40] dark:text-slate-300" dir={localeConfig.dir}>
                {ui.tonePairDesc}
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {TONE_PAIR_DRILLS.map((item) => {
                  const audioKey = `tone_pair_${item.cn}`;
                  const active = speakingKey === audioKey;
                  const meaning = locale === 'km' ? item.km : locale === 'zh' ? item.zh : item.en;
                  return (
                    <button
                      key={item.pair}
                      type="button"
                      onClick={() => onSpeak(item.cn, audioKey)}
                      className={`p-3 rounded-xl border text-start space-y-1 transition-colors cursor-pointer ${
                        active
                          ? 'bg-crimson-50 dark:bg-rose-950/50 border-crimson-500 dark:border-rose-400'
                          : 'bg-[#FFFDF9] dark:bg-[#1C2330] border-[#DFD2BC] dark:border-[#2B3544] hover:bg-[#F4EDE0]'
                      }`}
                    >
                      <div className="flex items-center justify-between text-[11px] font-mono text-crimson-700 dark:text-rose-300 font-bold">
                        <span>{item.pair}</span>
                        <Volume2 className="w-3.5 h-3.5" />
                      </div>
                      <p className="hanzi text-xl font-bold text-[#231A14] dark:text-slate-100">
                        <HighlightedChineseText text={item.cn} active={active} progress={speechProgress} />
                      </p>
                      <p className="text-xs text-[#7A6856] dark:text-slate-400">
                        {item.py} · {meaning}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Live 3-Step Shadowing Drill */}
            <div className="space-y-3 pt-4 border-t border-[#E8DEC9] dark:border-[#252E3D]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold text-[#231A14] dark:text-slate-100" dir={localeConfig.dir}>
                    {ui.shadowingTitle}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5E4E40] dark:text-slate-300" dir={localeConfig.dir}>
                    {ui.shadowingDesc}
                  </p>
                </div>

                <div className="inline-flex items-center gap-1 bg-[#EFE6D5] dark:bg-[#11161F] p-1 rounded-lg border border-[#E2D5BE] dark:border-[#2B3544]">
                  {SPEECH_SPEED_OPTIONS.map((rate) => (
                    <button
                      key={rate}
                      type="button"
                      onClick={() => onChangeSpeechRate(rate)}
                      className={`px-2 py-1 rounded-md font-mono text-[11px] font-bold cursor-pointer ${
                        speechRate === rate
                          ? 'bg-crimson-600 text-white'
                          : 'text-[#5E4E40] dark:text-slate-300'
                      }`}
                    >
                      {rate === 1.0 ? '1.0x' : `${rate}x`}
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-[#DFD2BC] dark:border-[#2B3544] bg-[#F4EDE0]/75 dark:bg-[#1C2330] p-4 sm:p-5 space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <span className="font-mono text-xs font-bold text-crimson-700 dark:text-rose-300">
                      {course.toUpperCase()} · L{activeShadowSentence.lessonId}
                    </span>
                    <p className="hanzi text-xl sm:text-2xl font-bold text-[#231A14] dark:text-slate-100 leading-relaxed">
                      <HighlightedChineseText
                        text={activeShadowSentence.cn}
                        active={speakingKey === `shadow_drill_${shadowIndex}`}
                        progress={speechProgress}
                      />
                    </p>
                    <p className="text-xs sm:text-sm text-[#7A6856] dark:text-slate-400" dir="ltr">
                      {activeShadowSentence.py}
                    </p>
                    <p className="text-sm text-[#4A3B2E] dark:text-slate-200" dir={localeConfig.dir}>
                      {activeShadowSentence.en}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSpeak(activeShadowSentence.cn, `shadow_drill_${shadowIndex}`)}
                    className="px-4 py-2.5 rounded-xl bg-crimson-600 hover:bg-crimson-700 text-white text-xs font-bold inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4" />
                    <span>{t.listen}</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {[ui.shadowStep1, ui.shadowStep2, ui.shadowStep3].map((stepLabel, idx) => (
                    <button
                      key={stepLabel}
                      type="button"
                      onClick={() => {
                        if (idx === 0) onChangeSpeechRate(0.75);
                        if (idx === 1) onChangeSpeechRate(0.9);
                        if (idx === 2) onChangeSpeechRate(1.0);
                        setShadowStepDone((prev) => {
                          const next: [boolean, boolean, boolean] = [...prev] as [
                            boolean,
                            boolean,
                            boolean,
                          ];
                          next[idx] = !next[idx];
                          return next;
                        });
                        onSpeak(activeShadowSentence.cn, `shadow_drill_${shadowIndex}`);
                      }}
                      className={`px-3 py-2 rounded-xl border text-xs font-semibold flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                        shadowStepDone[idx]
                          ? 'bg-jade-50 dark:bg-emerald-950/50 border-jade-500 text-jade-800 dark:text-emerald-200'
                          : 'bg-[#FFFDF9] dark:bg-[#161B24] border-[#DFD2BC] dark:border-[#2B3544] text-[#3A2D22] dark:text-slate-200'
                      }`}
                    >
                      <span>{stepLabel}</span>
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                    </button>
                  ))}
                </div>

                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      setShadowIndex((prev) => (prev + 1) % Math.max(1, shadowingPool.length));
                      setShadowStepDone([false, false, false]);
                    }}
                    className="px-3.5 py-1.5 rounded-xl border border-[#DFD2BC] dark:border-[#2B3544] bg-[#FFFDF9] dark:bg-[#161B24] hover:bg-[#EFE6D5] text-xs font-semibold text-[#3A2D22] dark:text-slate-200 inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>{t.nextLesson}</span>
                    <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                  </button>
                </div>
              </div>
            </div>

            {/* 3. Pattern Substitution Frames */}
            <div className="space-y-3 pt-4 border-t border-[#E8DEC9] dark:border-[#252E3D]">
              <h3 className="text-base font-bold text-[#231A14] dark:text-slate-100" dir={localeConfig.dir}>
                {ui.substitutionTitle}
              </h3>
              <p className="text-xs sm:text-sm text-[#5E4E40] dark:text-slate-300" dir={localeConfig.dir}>
                {ui.substitutionDesc}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {SPEAK_PATTERN_FRAMES.map((item, idx) => {
                  const audioKey = `speak_frame_${idx}`;
                  const active = speakingKey === audioKey;
                  const trans = locale === 'km' ? item.km : locale === 'zh' ? item.zh : item.en;
                  return (
                    <div
                      key={item.formula}
                      className="rounded-xl border border-[#E5D8C1] dark:border-[#2B3544] bg-[#F4EDE0]/65 dark:bg-[#1C2330] p-4 flex items-start justify-between gap-3"
                    >
                      <div className="space-y-1">
                        <p className="font-mono text-xs font-bold text-crimson-700 dark:text-rose-300">
                          {item.formula}
                        </p>
                        <p className="hanzi text-base font-bold text-[#231A14] dark:text-slate-100">
                          <HighlightedChineseText
                            text={item.exampleCn}
                            active={active}
                            progress={speechProgress}
                          />
                        </p>
                        <p className="text-xs text-[#7A6856] dark:text-slate-400">{item.examplePy}</p>
                        <p className="text-xs text-[#4A3B2E] dark:text-slate-300" dir={localeConfig.dir}>
                          {trans}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onSpeak(item.exampleCn, audioKey)}
                        className="w-9 h-9 rounded-xl bg-[#FFFDF9] dark:bg-[#242D3D] border border-[#DFD2BC] dark:border-[#364357] flex items-center justify-center shrink-0 cursor-pointer text-[#5E4E40] dark:text-slate-200 hover:bg-[#EFE6D5]"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* MODULE 3: WRITE HANZI FAST */}
      {activeTab === 'write' && (
        <section className="space-y-4">
          <div className="bg-[#FCF8F0]/95 dark:bg-[#161B24]/95 rounded-2xl border border-[#DFD2BC] dark:border-[#2B3544] p-5 sm:p-6 shadow-xs space-y-5">
            <div className="space-y-1.5">
              <h2 className="hanzi-serif text-xl font-bold text-[#231A14] dark:text-slate-100" dir={localeConfig.dir}>
                {ui.writeTitle}
              </h2>
              <p className="text-sm text-[#5E4E40] dark:text-slate-300" dir={localeConfig.dir}>
                {ui.writeDesc}
              </p>
            </div>

            {/* Interactive Tianzige Canvas + Char Selector */}
            <div className="grid grid-cols-1 xl:grid-cols-[300px_1fr] gap-6 items-start pt-2 border-t border-[#E8DEC9] dark:border-[#252E3D]">
              <div className="space-y-3 flex flex-col items-center">
                <div className="w-full flex items-center justify-between text-xs font-bold text-[#3A2D22] dark:text-slate-200">
                  <span>{ui.padTitle}</span>
                  <button
                    type="button"
                    onClick={() => onSpeak(activePadChar.char, `pad_char_${activePadChar.char}`)}
                    className="inline-flex items-center gap-1 text-crimson-700 dark:text-rose-300 cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>{ui.padListenBtn}</span>
                  </button>
                </div>

                {/* Tianzige Box */}
                <div className="relative w-64 h-64 rounded-2xl border-2 border-crimson-700/50 dark:border-rose-400/50 bg-[#FFFDF9] dark:bg-[#121720] overflow-hidden shadow-xs select-none">
                  {showGhostChar && (
                    <span
                      aria-hidden="true"
                      className="hanzi-serif absolute inset-0 flex items-center justify-center text-[150px] leading-none text-[#231A14]/12 dark:text-slate-100/12 pointer-events-none select-none"
                    >
                      {activePadChar.char}
                    </span>
                  )}
                  <canvas
                    ref={canvasRef}
                    width={256}
                    height={256}
                    onPointerDown={handlePadPointerDown}
                    onPointerMove={handlePadPointerMove}
                    onPointerUp={handlePadPointerUp}
                    onPointerCancel={handlePadPointerUp}
                    className="relative z-10 w-full h-full touch-none cursor-crosshair"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-center gap-2 w-full">
                  <button
                    type="button"
                    onClick={() => setStrokes((prev) => prev.slice(0, -1))}
                    disabled={strokes.length === 0}
                    className="px-3 py-1.5 rounded-xl border border-[#DFD2BC] dark:border-[#2B3544] bg-[#FFFDF9] dark:bg-[#1C2330] text-xs font-semibold text-[#3A2D22] dark:text-slate-200 inline-flex items-center gap-1 disabled:opacity-40 cursor-pointer"
                  >
                    <Undo2 className="w-3.5 h-3.5" />
                    <span>{ui.padUndo}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setStrokes([])}
                    className="px-3 py-1.5 rounded-xl border border-[#DFD2BC] dark:border-[#2B3544] bg-[#FFFDF9] dark:bg-[#1C2330] text-xs font-semibold text-[#3A2D22] dark:text-slate-200 inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Eraser className="w-3.5 h-3.5" />
                    <span>{ui.padClear}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowGhostChar((prev) => !prev)}
                    className={`px-3 py-1.5 rounded-xl border text-xs font-semibold inline-flex items-center gap-1 cursor-pointer ${
                      showGhostChar
                        ? 'bg-crimson-600 border-crimson-600 text-white'
                        : 'bg-[#FFFDF9] dark:bg-[#1C2330] border-[#DFD2BC] dark:border-[#2B3544] text-[#3A2D22] dark:text-slate-200'
                    }`}
                  >
                    {showGhostChar ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                    <span>{ui.padGhostToggle}</span>
                  </button>
                </div>
              </div>

              <div className="space-y-4">
                <p className="text-xs sm:text-sm text-[#5E4E40] dark:text-slate-300" dir={localeConfig.dir}>
                  {ui.padDesc}
                </p>

                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                  {WRITING_PAD_CHARS.map((item, idx) => {
                    const selected = idx === selectedCharIndex;
                    return (
                      <button
                        key={item.char}
                        type="button"
                        onClick={() => {
                          setSelectedCharIndex(idx);
                          setStrokes([]);
                          onSpeak(item.char, `pad_select_${item.char}`);
                        }}
                        className={`p-2.5 rounded-xl border text-center transition-colors cursor-pointer ${
                          selected
                            ? 'bg-crimson-600 border-crimson-600 text-white shadow-xs'
                            : 'bg-[#FFFDF9] dark:bg-[#1C2330] border-[#DFD2BC] dark:border-[#2B3544] text-[#231A14] dark:text-slate-100 hover:bg-[#F4EDE0]'
                        }`}
                      >
                        <span className="hanzi text-xl font-bold block">{item.char}</span>
                        <span
                          className={`text-[11px] block truncate ${
                            selected ? 'text-white/90' : 'text-[#7A6856] dark:text-slate-400'
                          }`}
                        >
                          {item.py} · {locale === 'km' ? item.km : item.en}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* 6 Stroke Order Rules */}
                <div className="rounded-xl bg-[#F4EDE0]/75 dark:bg-[#1C2330] border border-[#E5D8C1] dark:border-[#2B3544] p-4 space-y-2">
                  <h3 className="text-sm font-bold text-[#231A14] dark:text-slate-100" dir={localeConfig.dir}>
                    {ui.strokeRulesTitle}
                  </h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs sm:text-sm text-[#4A3B2E] dark:text-slate-300">
                    {ui.strokeRules.map((rule, i) => (
                      <li key={i} className="leading-relaxed" dir={localeConfig.dir}>
                        {i + 1}. {rule}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Top 8 Radical Shortcuts */}
            <div className="space-y-3 pt-4 border-t border-[#E8DEC9] dark:border-[#252E3D]">
              <h3 className="text-base font-bold text-[#231A14] dark:text-slate-100" dir={localeConfig.dir}>
                {ui.radicalsTitle}
              </h3>
              <p className="text-xs sm:text-sm text-[#5E4E40] dark:text-slate-300" dir={localeConfig.dir}>
                {ui.radicalsDesc}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {RADICAL_SHORTCUTS.map((rad) => {
                  const meaning = locale === 'km' ? rad.km : locale === 'zh' ? rad.zh : rad.en;
                  return (
                    <div
                      key={rad.radical}
                      className="rounded-xl border border-[#E5D8C1] dark:border-[#2B3544] bg-[#F4EDE0]/65 dark:bg-[#1C2330] p-3.5 space-y-2"
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="hanzi-serif text-2xl font-bold text-crimson-700 dark:text-rose-300">
                          {rad.radical}
                        </span>
                        <span className="text-xs font-mono text-[#7A6856] dark:text-slate-400">
                          {rad.namePy}
                        </span>
                      </div>
                      <p className="text-xs text-[#3A2D22] dark:text-slate-200 font-medium" dir={localeConfig.dir}>
                        {meaning}
                      </p>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {rad.samples.map((ch) => (
                          <button
                            key={ch}
                            type="button"
                            onClick={() => onSpeak(ch, `rad_sample_${ch}`)}
                            className="hanzi px-2 py-0.5 rounded-md bg-[#FFFDF9] dark:bg-[#242D3D] border border-[#DFD2BC] dark:border-[#364357] text-sm font-bold text-[#231A14] dark:text-slate-100 hover:border-crimson-500 cursor-pointer"
                          >
                            {ch}
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* MODULE 4: SMART STUDY METHODS */}
      {activeTab === 'study' && (
        <section className="space-y-4">
          <div className="bg-[#FCF8F0]/95 dark:bg-[#161B24]/95 rounded-2xl border border-[#DFD2BC] dark:border-[#2B3544] p-5 sm:p-6 shadow-xs space-y-5">
            <div className="space-y-1.5">
              <h2 className="hanzi-serif text-xl font-bold text-[#231A14] dark:text-slate-100" dir={localeConfig.dir}>
                {ui.studyTitle}
              </h2>
              <p className="text-sm text-[#5E4E40] dark:text-slate-300" dir={localeConfig.dir}>
                {ui.studyDesc}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {ui.studyMethods.map((method, idx) => (
                <article
                  key={idx}
                  className="rounded-xl border border-[#E5D8C1] dark:border-[#2B3544] bg-[#F4EDE0]/75 dark:bg-[#1C2330] p-4 flex flex-col justify-between gap-3"
                >
                  <div className="space-y-2">
                    <span className="font-mono text-xs font-bold text-crimson-700 dark:text-rose-300">
                      0{idx + 1}
                    </span>
                    <h3 className="text-base font-bold text-[#231A14] dark:text-slate-100" dir={localeConfig.dir}>
                      {method.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#4A3B2E] dark:text-slate-300 leading-relaxed" dir={localeConfig.dir}>
                      {method.summary}
                    </p>
                  </div>
                  <p
                    className="pt-2.5 border-t border-[#E2D5BE] dark:border-[#2B3544] text-xs font-semibold text-jade-700 dark:text-emerald-300"
                    dir={localeConfig.dir}
                  >
                    {method.actionTip}
                  </p>
                </article>
              ))}
            </div>

            <div className="pt-4 border-t border-[#E8DEC9] dark:border-[#252E3D] flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={onOpenPreTestReview}
                className="px-4 py-2.5 rounded-xl border border-[#DFD2BC] dark:border-[#2B3544] bg-[#FFFDF9] dark:bg-[#1C2330] hover:bg-[#EFE6D5] dark:hover:bg-[#232D3D] text-xs sm:text-sm font-bold text-[#231A14] dark:text-slate-100 inline-flex items-center gap-2 cursor-pointer"
              >
                <Layers className="w-4 h-4 text-crimson-600 dark:text-rose-300" />
                <span>{ui.ctaReviewAll}</span>
              </button>

              <button
                type="button"
                onClick={onOpenMockTest}
                className="px-4 py-2.5 rounded-xl bg-crimson-600 hover:bg-crimson-700 text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
              >
                <ClipboardCheck className="w-4 h-4" />
                <span>{ui.ctaStartMock}</span>
              </button>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
