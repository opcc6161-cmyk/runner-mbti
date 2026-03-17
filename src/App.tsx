import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronRight, 
  RotateCcw, 
  Trophy, 
  Timer, 
  Heart, 
  Zap, 
  Share2,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';
import { QUESTIONS, RUNNER_TYPES } from './constants';
import { MBTIDimension, RunnerType } from './types';

export default function App() {
  const [currentStep, setCurrentStep] = useState<'start' | 'quiz' | 'result'>('start');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<MBTIDimension[]>([]);

  const handleStart = () => {
    setCurrentStep('quiz');
    setCurrentQuestionIndex(0);
    setAnswers([]);
  };

  const handleAnswer = (dimension: MBTIDimension) => {
    const newAnswers = [...answers, dimension];
    setAnswers(newAnswers);

    if (currentQuestionIndex < QUESTIONS.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setCurrentStep('result');
    }
  };

  const result = useMemo(() => {
    if (currentStep !== 'result') return null;

    const counts: Record<string, number> = {
      E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0
    };

    answers.forEach(dim => counts[dim]++);

    const type = [
      counts.E >= counts.I ? 'E' : 'I',
      counts.S >= counts.N ? 'S' : 'N',
      counts.T >= counts.F ? 'T' : 'F',
      counts.J >= counts.P ? 'J' : 'P'
    ].join('');

    return RUNNER_TYPES[type];
  }, [currentStep, answers]);

  const progress = ((currentQuestionIndex + 1) / QUESTIONS.length) * 100;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 md:p-8 bg-gradient-to-br from-slate-100 to-slate-200">
      <AnimatePresence mode="wait">
        {currentStep === 'start' && (
          <motion.div
            key="start"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="max-w-md w-full glass rounded-3xl p-8 text-center"
            id="start-card"
          >
            <div className="w-20 h-20 bg-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-emerald-200">
              <Zap className="text-white w-10 h-10" />
            </div>
            <h1 className="text-3xl font-bold mb-4 tracking-tight">跑者 MBTI 測驗</h1>
            <p className="text-slate-600 mb-8 leading-relaxed">
              你是數據控還是直覺派？喜歡獨自奔跑還是成群結隊？透過 8 個問題，探索你的跑步人格與潛力！
            </p>
            <button
              onClick={handleStart}
              className="w-full py-4 bg-slate-900 text-white rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-slate-800 transition-all active:scale-95 shadow-lg"
              id="start-btn"
            >
              開始測驗 <ArrowRight size={20} />
            </button>
            <div className="mt-8 grid grid-cols-3 gap-4">
              <div className="flex flex-col items-center gap-1">
                <Timer size={20} className="text-slate-400" />
                <span className="text-xs text-slate-500">約 1 分鐘</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <CheckCircle2 size={20} className="text-slate-400" />
                <span className="text-xs text-slate-500">8 個問題</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <Trophy size={20} className="text-slate-400" />
                <span className="text-xs text-slate-500">專業分析</span>
              </div>
            </div>
          </motion.div>
        )}

        {currentStep === 'quiz' && (
          <motion.div
            key="quiz"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="max-w-xl w-full glass rounded-3xl overflow-hidden"
            id="quiz-card"
          >
            <div className="h-2 bg-slate-100 w-full">
              <motion.div 
                className="h-full bg-emerald-500"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
            <div className="p-8">
              <div className="flex justify-between items-center mb-8">
                <span className="text-sm font-bold text-emerald-600 uppercase tracking-widest">
                  Question {currentQuestionIndex + 1} / {QUESTIONS.length}
                </span>
                <span className="text-xs font-medium text-slate-400">
                  {Math.round(progress)}% Completed
                </span>
              </div>
              
              <h2 className="text-2xl font-bold mb-8 min-h-[4rem]">
                {QUESTIONS[currentQuestionIndex].text}
              </h2>

              <div className="space-y-4">
                {QUESTIONS[currentQuestionIndex].options.map((option, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleAnswer(option.dimension)}
                    className="w-full p-5 text-left rounded-2xl border-2 border-slate-100 hover:border-emerald-500 hover:bg-emerald-50/50 transition-all group flex items-center justify-between"
                    id={`option-${idx}`}
                  >
                    <span className="font-medium text-slate-700 group-hover:text-emerald-700">
                      {option.text}
                    </span>
                    <ChevronRight className="text-slate-300 group-hover:text-emerald-500 group-hover:translate-x-1 transition-all" size={20} />
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {currentStep === 'result' && result && (
          <motion.div
            key="result"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-2xl w-full glass rounded-3xl p-8 md:p-12"
            id="result-card"
          >
            <div className="text-center mb-10">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', damping: 12, stiffness: 200 }}
                className="inline-block px-4 py-1.5 bg-emerald-100 text-emerald-700 rounded-full text-sm font-bold mb-4"
              >
                你的跑者人格是
              </motion.div>
              <h1 className="text-5xl font-black mb-2 tracking-tighter text-slate-900">
                {result.type}
              </h1>
              <h2 className="text-3xl font-bold text-emerald-600 mb-6 italic">
                「{result.title}」
              </h2>
              <div className="h-1 w-20 bg-emerald-500 mx-auto rounded-full mb-8" />
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-10">
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-slate-900 font-bold">
                  <Heart className="text-rose-500" size={20} />
                  人格特質
                </div>
                <p className="text-slate-600 leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  {result.description}
                </p>
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-slate-900 font-bold">
                  <Trophy className="text-amber-500" size={20} />
                  訓練建議
                </div>
                <p className="text-slate-600 leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  {result.advice}
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={handleStart}
                className="flex-1 py-4 bg-slate-100 text-slate-700 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-slate-200 transition-all active:scale-95"
                id="retry-btn"
              >
                <RotateCcw size={18} /> 重新測驗
              </button>
              <button
                className="flex-1 py-4 bg-slate-900 text-white rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-slate-800 transition-all active:scale-95 shadow-lg"
                id="share-btn"
                onClick={() => alert('分享功能開發中！')}
              >
                <Share2 size={18} /> 分享結果
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      <footer className="mt-8 text-slate-400 text-xs font-medium tracking-widest uppercase">
        Runner MBTI Analysis &copy; 2026
      </footer>
    </div>
  );
}
