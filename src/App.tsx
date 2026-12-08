import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { AncientBackdrop } from './components/AncientBackdrop';
import { ConfirmResetModal } from './components/ConfirmResetModal';
import { CreatorFooterCard } from './components/CreatorCredit';
import { ErrorBoundary } from './components/ErrorBoundary';
import { FastTrackGuideView } from './components/FastTrackGuideView';
import { GrammarSection } from './components/GrammarSection';
import { Header } from './components/Header';
import { LessonHeader } from './components/LessonHeader';
import { LessonSidebar } from './components/LessonSidebar';
import { MobileLessonStrip } from './components/MobileLessonStrip';
import { MockTestSection } from './components/MockTestSection';
import { PracticeSection } from './components/PracticeSection';
import { PreTestSummaryView } from './components/PreTestSummaryView';
import { GlobalSearchView, StarredBankView } from './components/SpecialViews';
import { StudyCompanion } from './components/StudyCompanion';
import { TextsSection } from './components/TextsSection';
import { ToastContainer } from './components/ToastContainer';
import { TopCourtyardBanner } from './components/TopCourtyardBanner';
import { TouchObjectBurstOverlay } from './components/TouchObjectBurst';
import { VocabSection } from './components/VocabSection';
import { WelcomeCourtyardModal } from './components/WelcomeCourtyardModal';
import { WorkbookView } from './components/WorkbookView';
import { HSK3_LESSONS } from './data/hsk3Lessons';
import { HSK4_LESSONS } from './data/hsk4Lessons';
import { useChineseBgm } from './hooks/useChineseBgm';
import { I18nProvider, useI18n } from './hooks/useI18n';
import { useSpeech } from './hooks/useSpeech';
import { useStudyProgress } from './hooks/useStudyProgress';
import { ThemeProvider } from './hooks/useTheme';
import { getLessonLocalizedMeta } from './i18n/locales';
import { formatTemplate } from './i18n/translations';
import type { CourseId, StudyTab, ToastItem, ToastTone } from './types/hsk';
import { ChineseSealStamp } from './components/TempleMotifs';

const COURSE_STORAGE_KEY = 'hsk_active_course_v1';

function loadSavedCourse(): CourseId {
  try {
    const saved = localStorage.getItem(COURSE_STORAGE_KEY);
    return saved === 'hsk4' ? 'hsk4' : 'hsk3';
  } catch {
    return 'hsk3';
  }
}

const StudyHubWorkspace: React.FC = () => {
  const { locale, localizeLesson, t } = useI18n();
  const [course, setCourse] = useState<CourseId>(() => loadSavedCourse());
  const [welcomeOpen, setWelcomeOpen] = useState<boolean>(true);
  const [currentLessonId, setCurrentLessonId] = useState<number>(1);
  const [activeTab, setActiveTab] = useState<StudyTab>('vocab');
  const [showPinyin, setShowPinyin] = useState<boolean>(true);
  const [showMeaning, setShowMeaning] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isStarredView, setIsStarredView] = useState<boolean>(false);
  const [isMockView, setIsMockView] = useState<boolean>(false);
  const [isPreTestView, setIsPreTestView] = useState<boolean>(false);
  const [isFastTrackView, setIsFastTrackView] = useState<boolean>(false);
  const [isWorkbookView, setIsWorkbookView] = useState<boolean>(false);
  const [mockVoicePlaying, setMockVoicePlaying] = useState<boolean>(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState<boolean>(false);
  const [resetModalOpen, setResetModalOpen] = useState<boolean>(false);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const activeLessons = useMemo(
    () => (course === 'hsk4' ? HSK4_LESSONS : HSK3_LESSONS),
    [course]
  );

  useEffect(() => {
    try {
      localStorage.setItem(COURSE_STORAGE_KEY, course);
    } catch {
      // Ignore storage failures
    }
  }, [course]);

  const pushToast = useCallback((message: string, tone: ToastTone = 'slate') => {
    const id = `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev.slice(-2), { id, message, tone }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 2600);
  }, []);

  const {
    speakingKey,
    speakingGroupKey,
    loadingKey,
    speechProgress,
    speechRate,
    setSpeechRate,
    voiceName,
    setVoiceName,
    speak,
    speakSequence,
    stop,
  } = useSpeech({
    onUnsupported: () => pushToast(t.toastSpeechUnsupported, 'amber'),
    onAiUnavailable: () => pushToast(t.toastAiVoiceUnavailable, 'amber'),
  });

  // Automatically duck traditional BGM gently while spoken Mandarin or Mock AI Voice is active
  const { isPlaying: bgmPlaying, toggleBgm } = useChineseBgm(
    Boolean(speakingKey || speakingGroupKey) || mockVoicePlaying
  );

  const {
    progress,
    overallStats,
    toggleMastered,
    toggleStarred,
    recordQuizScore,
    resetAllProgress,
    getLessonMastery,
  } = useStudyProgress(course);

  const rawCurrentLesson = useMemo(
    () => activeLessons.find((l) => l.id === currentLessonId) ?? activeLessons[0],
    [activeLessons, currentLessonId]
  );

  const currentLesson = useMemo(
    () => localizeLesson(rawCurrentLesson),
    [localizeLesson, rawCurrentLesson]
  );

  const currentMastery = useMemo(
    () => getLessonMastery(rawCurrentLesson),
    [getLessonMastery, rawCurrentLesson]
  );

  const trimmedSearch = searchQuery.trim();
  const isSearchActive = trimmedSearch.length > 0;
  const isSpecialView =
    isSearchActive ||
    isStarredView ||
    isMockView ||
    isPreTestView ||
    isFastTrackView ||
    isWorkbookView;

  // Dynamic SEO document title per active course, view & locale
  useEffect(() => {
    if (typeof document === 'undefined') return;
    const courseBrand = course === 'hsk4' ? t.seoTitleHsk4 : t.seoTitle;
    if (isSearchActive) {
      document.title = `${t.searchResultsFor} “${trimmedSearch}” | ${courseBrand}`;
      return;
    }
    if (isMockView) {
      document.title = `${t.navMockTest} | ${courseBrand}`;
      return;
    }
    if (isPreTestView) {
      document.title = `${t.navPreTestReview} | ${courseBrand}`;
      return;
    }
    if (isFastTrackView) {
      document.title = `${t.navFastTrack} | ${courseBrand}`;
      return;
    }
    if (isWorkbookView) {
      document.title = `${course === 'hsk4' ? 'HSK 4 & 3.0 Workbook' : t.navWorkbook} | ${courseBrand}`;
      return;
    }
    if (isStarredView) {
      document.title = `${t.starredBankTitle} | ${courseBrand}`;
      return;
    }
    if (currentLesson.course === 'hsk4') {
      const meta4 = getLessonLocalizedMeta(locale, currentLesson.id, 'hsk4');
      document.title =
        locale === 'zh'
          ? `${currentLesson.titleCn} (${currentLesson.titlePy}) | ${t.seoTitleHsk4}`
          : `${currentLesson.titleCn} (${meta4.title}) | ${courseBrand}`;
      return;
    }
    const meta = getLessonLocalizedMeta(locale, currentLesson.id);
    document.title =
      locale === 'zh'
        ? `${currentLesson.titleCn} (${currentLesson.titlePy}) | ${t.seoTitle}`
        : `${currentLesson.titleCn} (${meta.title}) | ${t.seoTitle}`;
  }, [
    course,
    currentLesson,
    isFastTrackView,
    isMockView,
    isPreTestView,
    isSearchActive,
    isStarredView,
    isWorkbookView,
    locale,
    t,
    trimmedSearch,
  ]);

  const handleToggleMastered = useCallback(
    (lessonId: number, word: string) => {
      const nextState = toggleMastered(lessonId, word);
      pushToast(
        formatTemplate(nextState ? t.toastMastered : t.toastUnmarked, { word }),
        nextState ? 'emerald' : 'slate'
      );
    },
    [pushToast, t.toastMastered, t.toastUnmarked, toggleMastered]
  );

  const handleToggleStarred = useCallback(
    (lessonId: number, word: string) => {
      const nextState = toggleStarred(lessonId, word);
      pushToast(
        formatTemplate(nextState ? t.toastStarred : t.toastRemovedStar, { word }),
        nextState ? 'amber' : 'slate'
      );
    },
    [pushToast, t.toastRemovedStar, t.toastStarred, toggleStarred]
  );

  const handleSelectLesson = useCallback((lessonId: number, tab: StudyTab = 'vocab') => {
    setCurrentLessonId(lessonId);
    setActiveTab(tab);
    setIsStarredView(false);
    setIsMockView(false);
    setIsPreTestView(false);
    setIsFastTrackView(false);
    setIsWorkbookView(false);
    setSearchQuery('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSelectCourse = useCallback((nextCourse: CourseId, startLessonId?: number) => {
    setCourse(nextCourse);
    setCurrentLessonId(startLessonId ?? 1);
    setActiveTab('vocab');
    setIsStarredView(false);
    setIsMockView(false);
    setIsPreTestView(false);
    setIsFastTrackView(false);
    setIsWorkbookView(false);
    setSearchQuery('');
    setWelcomeOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenPreTestReview = useCallback((targetCourse?: CourseId) => {
    if (targetCourse) setCourse(targetCourse);
    setSearchQuery('');
    setIsStarredView(false);
    setIsMockView(false);
    setIsFastTrackView(false);
    setIsWorkbookView(false);
    setIsPreTestView(true);
    setWelcomeOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenFastTrack = useCallback((targetCourse?: CourseId) => {
    if (targetCourse) setCourse(targetCourse);
    setSearchQuery('');
    setIsStarredView(false);
    setIsMockView(false);
    setIsPreTestView(false);
    setIsWorkbookView(false);
    setIsFastTrackView(true);
    setWelcomeOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenWorkbook = useCallback((targetCourse?: CourseId) => {
    if (targetCourse) setCourse(targetCourse);
    setSearchQuery('');
    setIsStarredView(false);
    setIsMockView(false);
    setIsPreTestView(false);
    setIsFastTrackView(false);
    setIsWorkbookView(true);
    setWelcomeOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenMockTest = useCallback(() => {
    setSearchQuery('');
    setIsStarredView(false);
    setIsPreTestView(false);
    setIsFastTrackView(false);
    setIsWorkbookView(false);
    setIsMockView(true);
    setWelcomeOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleGoHome = useCallback(() => {
    setSearchQuery('');
    setIsStarredView(false);
    setIsMockView(false);
    setIsPreTestView(false);
    setIsFastTrackView(false);
    setIsWorkbookView(false);
    setCurrentLessonId(1);
    setActiveTab('vocab');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleConfirmReset = useCallback(() => {
    resetAllProgress();
    setResetModalOpen(false);
    pushToast(t.toastResetDone, 'crimson');
  }, [pushToast, resetAllProgress, t.toastResetDone]);

  return (
    <div className="relative min-h-screen bg-[#F7F1E5] dark:bg-[#0D1117] text-[#231A14] dark:text-[#F1F5F9] flex flex-col transition-colors duration-300">
      <AncientBackdrop />

      <div className="relative z-10 flex flex-col flex-1">
        <TopCourtyardBanner
          course={course}
          onChangeCourse={(nextCourse) => handleSelectCourse(nextCourse, 1)}
          onGoHome={handleGoHome}
          onOpenWelcome={() => setWelcomeOpen(true)}
        />

        <Header
          course={course}
          searchQuery={searchQuery}
          onSearchChange={(val) => {
            setSearchQuery(val);
            if (val.trim()) {
              setIsStarredView(false);
              setIsMockView(false);
              setIsPreTestView(false);
              setIsFastTrackView(false);
              setIsWorkbookView(false);
            }
          }}
          onClearSearch={() => setSearchQuery('')}
          starredCount={overallStats.starredCount}
          isStarredView={isStarredView}
          onToggleStarredView={() => {
            setSearchQuery('');
            setIsMockView(false);
            setIsPreTestView(false);
            setIsFastTrackView(false);
            setIsWorkbookView(false);
            setIsStarredView((prev) => !prev);
          }}
          isMockView={isMockView}
          onToggleMockView={() => {
            setSearchQuery('');
            setIsStarredView(false);
            setIsPreTestView(false);
            setIsFastTrackView(false);
            setIsWorkbookView(false);
            setIsMockView((prev) => !prev);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          bgmPlaying={bgmPlaying}
          onToggleBgm={toggleBgm}
          onGoHome={handleGoHome}
          onOpenMobileSidebar={() => setMobileSidebarOpen(true)}
          onAutoResetLanguage={() => pushToast(t.toastLanguageAuto, 'emerald')}
        />

        <div className="max-w-7xl w-full mx-auto px-3.5 sm:px-6 py-4 sm:py-6 flex-1 flex items-start gap-6">
          <LessonSidebar
            course={course}
            onChangeCourse={(nextCourse) => handleSelectCourse(nextCourse, 1)}
            lessons={activeLessons}
            currentLessonId={currentLesson.id}
            isSpecialView={isSpecialView}
            isMockView={isMockView}
            onOpenMockTest={handleOpenMockTest}
            isPreTestView={isPreTestView}
            onOpenPreTestReview={() => handleOpenPreTestReview()}
            isFastTrackView={isFastTrackView}
            onOpenFastTrack={() => handleOpenFastTrack()}
            isWorkbookView={isWorkbookView}
            onOpenWorkbook={handleOpenWorkbook}
            onSelectLesson={(id) => handleSelectLesson(id, activeTab)}
            getLessonMastery={getLessonMastery}
            overallStats={overallStats}
            onRequestReset={() => setResetModalOpen(true)}
            mobileOpen={mobileSidebarOpen}
            onCloseMobile={() => setMobileSidebarOpen(false)}
          />

          <main className="flex-1 min-w-0 space-y-5">
            <AnimatePresence mode="wait">
              {isSearchActive ? (
                <motion.div
                  key={`search_view_${course}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                >
                  <GlobalSearchView
                    course={course}
                    lessons={activeLessons}
                    query={trimmedSearch}
                    masteredWords={progress.masteredWords}
                    starredWords={progress.starredWords}
                    showPinyin={showPinyin}
                    showMeaning={showMeaning}
                    speakingKey={speakingKey}
                    loadingKey={loadingKey}
                    speechProgress={speechProgress}
                    onSpeak={speak}
                    onToggleMastered={handleToggleMastered}
                    onToggleStarred={handleToggleStarred}
                    onClearSearch={() => setSearchQuery('')}
                    onOpenLesson={handleSelectLesson}
                  />
                </motion.div>
              ) : isMockView ? (
                <motion.div
                  key="mock_test_view"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                >
                  <MockTestSection
                    activeCourse={course}
                    onExitToStudy={() => setIsMockView(false)}
                    onOpenPreTestReview={handleOpenPreTestReview}
                    onOpenFastTrack={handleOpenFastTrack}
                    onVoicePlayingChange={setMockVoicePlaying}
                    speechRate={speechRate}
                    onChangeSpeechRate={setSpeechRate}
                  />
                </motion.div>
              ) : isPreTestView ? (
                <motion.div
                  key={`pretest_review_${course}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                >
                  <PreTestSummaryView
                    course={course}
                    onChangeCourse={(nextCourse) => {
                      setCourse(nextCourse);
                      setCurrentLessonId(1);
                    }}
                    lessons={activeLessons}
                    masteredWords={progress.masteredWords}
                    starredWords={progress.starredWords}
                    speakingKey={speakingKey}
                    loadingKey={loadingKey}
                    speechProgress={speechProgress}
                    onSpeak={speak}
                    onToggleMastered={handleToggleMastered}
                    onToggleStarred={handleToggleStarred}
                    onOpenLesson={handleSelectLesson}
                    onOpenMockTest={handleOpenMockTest}
                    onOpenFastTrack={() => handleOpenFastTrack()}
                    onBackToStudy={() => setIsPreTestView(false)}
                  />
                </motion.div>
              ) : isFastTrackView ? (
                <motion.div
                  key={`fasttrack_guide_${course}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                >
                  <FastTrackGuideView
                    course={course}
                    onChangeCourse={(nextCourse) => {
                      setCourse(nextCourse);
                      setCurrentLessonId(1);
                    }}
                    lessons={activeLessons}
                    speakingKey={speakingKey}
                    speechProgress={speechProgress}
                    speechRate={speechRate}
                    onChangeSpeechRate={setSpeechRate}
                    onSpeak={speak}
                    onOpenPreTestReview={() => handleOpenPreTestReview()}
                    onOpenMockTest={handleOpenMockTest}
                    onBackToStudy={() => setIsFastTrackView(false)}
                  />
                </motion.div>
              ) : isWorkbookView ? (
                <motion.div
                  key={`workbook_view_${course}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                >
                  <WorkbookView
                    course={course}
                    onChangeCourse={(nextCourse) => {
                      setCourse(nextCourse);
                      setCurrentLessonId(1);
                    }}
                    speakingKey={speakingKey}
                    speakingGroupKey={speakingGroupKey}
                    loadingKey={loadingKey}
                    speechProgress={speechProgress}
                    onSpeak={speak}
                    onSpeakSequence={speakSequence}
                    onOpenTextbookLesson={(lessonId, targetCourse) =>
                      handleSelectCourse(targetCourse ?? course, lessonId)
                    }
                    onOpenMockTest={handleOpenMockTest}
                    onBackToStudy={() => setIsWorkbookView(false)}
                    onNotifyScore={(_lessonId, correct, total, pct) =>
                      pushToast(
                        formatTemplate(t.toastScore, { correct, total, pct }),
                        pct >= 60 ? 'emerald' : 'amber'
                      )
                    }
                  />
                </motion.div>
              ) : isStarredView ? (
                <motion.div
                  key={`starred_view_${course}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                >
                  <StarredBankView
                    course={course}
                    lessons={activeLessons}
                    starredWords={progress.starredWords}
                    masteredWords={progress.masteredWords}
                    showPinyin={showPinyin}
                    showMeaning={showMeaning}
                    speakingKey={speakingKey}
                    loadingKey={loadingKey}
                    speechProgress={speechProgress}
                    onSpeak={speak}
                    onToggleMastered={handleToggleMastered}
                    onToggleStarred={handleToggleStarred}
                    onBackToLesson={() => setIsStarredView(false)}
                    onOpenLesson={handleSelectLesson}
                  />
                </motion.div>
              ) : (
                <motion.div
                  key={`lesson_view_${course}_${currentLesson.id}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-4 sm:space-y-5"
                >
                  <MobileLessonStrip
                    course={course}
                    onChangeCourse={(nextCourse) => handleSelectCourse(nextCourse, 1)}
                    lessons={activeLessons}
                    currentLessonId={currentLesson.id}
                    onSelectLesson={(id) => handleSelectLesson(id, activeTab)}
                    onOpenMockTest={handleOpenMockTest}
                    onOpenPreTestReview={() => handleOpenPreTestReview()}
                    onOpenFastTrack={() => handleOpenFastTrack()}
                    onOpenWorkbook={handleOpenWorkbook}
                    getLessonMastery={getLessonMastery}
                    overallStats={overallStats}
                  />

                  <LessonHeader
                    lesson={currentLesson}
                    mastery={currentMastery}
                    quizBest={progress.quizScores[currentLesson.id]}
                    activeTab={activeTab}
                    onTabChange={setActiveTab}
                    showPinyin={showPinyin}
                    onTogglePinyin={() => setShowPinyin((prev) => !prev)}
                    showMeaning={showMeaning}
                    onToggleMeaning={() => setShowMeaning((prev) => !prev)}
                    speakingKey={speakingKey}
                    loadingKey={loadingKey}
                    speechProgress={speechProgress}
                    speechRate={speechRate}
                    onChangeSpeechRate={setSpeechRate}
                    voiceName={voiceName}
                    onChangeVoiceName={setVoiceName}
                    onSpeakTitle={() =>
                      speak(
                        currentLesson.titleCn,
                        `lesson_title_${currentLesson.course ?? 'hsk3'}_${currentLesson.id}`
                      )
                    }
                    onStopSpeech={stop}
                  />

                  <StudyCompanion
                    lessonId={currentLesson.id}
                    activeTab={activeTab}
                    masteryPercentage={currentMastery.percentage}
                    speakingKey={speakingKey}
                    loadingKey={loadingKey}
                    speechProgress={speechProgress}
                    onSpeak={speak}
                  />

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`${course}_${currentLesson.id}_${activeTab}_${locale}`}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
                    >
                      {activeTab === 'vocab' && (
                        <VocabSection
                          lesson={currentLesson}
                          showPinyin={showPinyin}
                          showMeaning={showMeaning}
                          masteredWords={progress.masteredWords}
                          starredWords={progress.starredWords}
                          speakingKey={speakingKey}
                          loadingKey={loadingKey}
                          speechProgress={speechProgress}
                          onSpeak={speak}
                          onToggleMastered={handleToggleMastered}
                          onToggleStarred={handleToggleStarred}
                          onShuffleNotify={() => pushToast(t.toastShuffled, 'slate')}
                        />
                      )}

                      {activeTab === 'texts' && (
                        <TextsSection
                          lesson={currentLesson}
                          showPinyin={showPinyin}
                          showMeaning={showMeaning}
                          speakingKey={speakingKey}
                          speakingGroupKey={speakingGroupKey}
                          loadingKey={loadingKey}
                          speechProgress={speechProgress}
                          voiceName={voiceName}
                          onSpeak={speak}
                          onSpeakSequence={speakSequence}
                        />
                      )}

                      {activeTab === 'grammar' && (
                        <GrammarSection
                          lesson={currentLesson}
                          showPinyin={showPinyin}
                          showMeaning={showMeaning}
                          speakingKey={speakingKey}
                          loadingKey={loadingKey}
                          speechProgress={speechProgress}
                          onSpeak={speak}
                        />
                      )}

                      {activeTab === 'practice' && (
                        <PracticeSection
                          lesson={currentLesson}
                          courseLessons={activeLessons}
                          speakingKey={speakingKey}
                          loadingKey={loadingKey}
                          speechProgress={speechProgress}
                          onSpeak={speak}
                          onRecordScore={recordQuizScore}
                          onNotifyScore={(correct, total, pct) =>
                            pushToast(
                              formatTemplate(t.toastScore, { correct, total, pct }),
                              pct >= 75 ? 'emerald' : 'amber'
                            )
                          }
                        />
                      )}
                    </motion.div>
                  </AnimatePresence>

                  <nav
                    aria-label={t.lessonFooterIndicator}
                    className="pt-3 pb-4 flex items-center justify-between gap-2 sm:gap-3 border-t border-[#DFD2BC]/80 dark:border-[#2B3544]"
                  >
                    <motion.button
                      whileTap={{ scale: 0.95 }}
                      type="button"
                      disabled={currentLesson.id <= 1}
                      onClick={() => handleSelectLesson(currentLesson.id - 1, activeTab)}
                      className="min-h-[42px] px-3 sm:px-3.5 py-2 rounded-xl border border-[#DFD2BC] dark:border-[#2B3544] bg-[#FCF8F0] dark:bg-[#161B24] hover:bg-[#F0E6D2] dark:hover:bg-[#232B38] text-xs sm:text-sm font-semibold text-[#3A2D22] dark:text-[#E2E8F0] flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap"
                    >
                      <ChevronLeft className="w-4 h-4 rtl:rotate-180 shrink-0" />
                      <span>{t.prevLesson}</span>
                    </motion.button>

                    <span className="font-mono text-xs font-semibold tabular-nums text-[#7A6856] dark:text-[#94A3B8] text-center whitespace-nowrap">
                      {formatTemplate(t.lessonFooterIndicator, {
                        current: currentLesson.id,
                        total: activeLessons.length,
                      })}
                    </span>

                    <motion.button
                      whileTap={{ scale: 0.95 }}
                      type="button"
                      disabled={currentLesson.id >= activeLessons.length}
                      onClick={() => handleSelectLesson(currentLesson.id + 1, activeTab)}
                      className="min-h-[42px] px-3 sm:px-3.5 py-2 rounded-xl border border-[#DFD2BC] dark:border-[#2B3544] bg-[#FCF8F0] dark:bg-[#161B24] hover:bg-[#F0E6D2] dark:hover:bg-[#232B38] text-xs sm:text-sm font-semibold text-[#3A2D22] dark:text-[#E2E8F0] flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap"
                    >
                      <span>{t.nextLesson}</span>
                      <ChevronRight className="w-4 h-4 rtl:rotate-180 shrink-0" />
                    </motion.button>
                  </nav>
                </motion.div>
              )}
            </AnimatePresence>
          </main>
        </div>

        {/* Imperial Temple Courtyard Footer with Subtle Scholar Credit Badge */}
        <footer className="border-t border-[#DFD2BC]/85 dark:border-[#2B3544] bg-[#FAF5EB]/85 dark:bg-[#11161F]/85 backdrop-blur-xs">
          <div className="max-w-7xl mx-auto px-3.5 sm:px-6 py-4 flex flex-col lg:flex-row items-center justify-between gap-3 text-xs text-[#6E5C4B] dark:text-slate-400">
            <div className="flex items-center gap-2 min-w-0">
              <ChineseSealStamp character="文" size="sm" />
              <span className="hanzi-serif font-semibold text-[#3A2D22] dark:text-slate-200 truncate">
                {course === 'hsk4' ? '新HSK教程4 (4A & 4B)' : t.brandTitle}
              </span>
              <span className="text-[#C7B69B] dark:text-slate-600" aria-hidden="true">
                ·
              </span>
              <span className="hanzi text-[#7A6856] dark:text-slate-400 whitespace-nowrap">
                {t.courtyardHallName}
              </span>
            </div>

            <CreatorFooterCard />
          </div>
        </footer>

        <WelcomeCourtyardModal
          open={welcomeOpen}
          activeCourse={course}
          onSelectCourse={handleSelectCourse}
          onOpenPreTestReview={() => handleOpenPreTestReview()}
          onOpenFastTrack={() => handleOpenFastTrack()}
          onOpenWorkbook={handleOpenWorkbook}
          onClose={() => setWelcomeOpen(false)}
        />

        <ConfirmResetModal
          isOpen={resetModalOpen}
          lessonCount={activeLessons.length}
          onCancel={() => setResetModalOpen(false)}
          onConfirm={handleConfirmReset}
        />

        <ToastContainer toasts={toasts} />
        <TouchObjectBurstOverlay />
      </div>
    </div>
  );
};

const LocalizedAppWrapper: React.FC = () => {
  const { t } = useI18n();
  return (
    <ErrorBoundary
      fallbackTitle={t.errorTitle}
      fallbackDescription={t.errorDesc}
      reloadLabel={t.errorReload}
    >
      <StudyHubWorkspace />
    </ErrorBoundary>
  );
};

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <I18nProvider>
          <LocalizedAppWrapper />
        </I18nProvider>
      </ThemeProvider>
    </MotionConfig>
  );
}
