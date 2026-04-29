import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api, Question } from '../services/api';
import QuestionStack from '../components/QuestionStack';
import TimerBar from '../components/TimerBar';
import SlotMachineText from '../components/SlotMachineText';
import { motion } from 'framer-motion';
import AddQuestionModal from '../components/AddQuestionModal';

const ExamEngine: React.FC = () => {
  const navigate = useNavigate();
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);
  const [isFinished, setIsFinished] = useState(false);
  const [score, setScore] = useState(0);
  const [rank, setRank] = useState<number | null>(null);
  const [timerKey, setTimerKey] = useState(0); // to reset timer on next question
  const [pulse, setPulse] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);

  useEffect(() => {
    const init = async () => {
      const allQs = await api.fetchQuestions();
      const answeredIDs = JSON.parse(localStorage.getItem('answeredIDs') || '[]');
      
      const availableQs = allQs.filter(q => !answeredIDs.includes(q.id));
      
      // Shuffle
      for (let i = availableQs.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [availableQs[i], availableQs[j]] = [availableQs[j], availableQs[i]];
      }

      // Take up to 3
      setQuestions(availableQs.slice(0, 3));
      setLoading(false);
    };

    init();
  }, []);

  const handleAnswer = (correct: boolean) => {
    const currentQ = questions[0];
    if (correct) setScore(s => s + 1);

    // Save to answered
    const answeredIDs = JSON.parse(localStorage.getItem('answeredIDs') || '[]');
    if (!answeredIDs.includes(currentQ.id)) {
      answeredIDs.push(currentQ.id);
      localStorage.setItem('answeredIDs', JSON.stringify(answeredIDs));
    }

    const nextQs = questions.slice(1);
    
    if (nextQs.length === 0) {
      finishExam();
    } else {
      setQuestions(nextQs);
      setTimerKey(prev => prev + 1); // Reset timer
    }
  };

  const finishExam = async () => {
    setIsFinished(true);
    setPulse(true);
    setTimeout(() => setPulse(false), 300); // Pulse class animation duration

    const finalRank = await api.getGlobalRank(score);
    setRank(finalRank);
  };

  if (loading) return null; // handled by app preloader

  if (!loading && questions.length === 0 && !isFinished) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center p-4">
        <h1 className="text-2xl md:text-4xl font-bold tracking-tightest text-vta-black/40 text-center max-w-2xl leading-tight">
          ശരി അണ്ണാ, എല്ലാം തീർന്നു! <br/> Pro, u did all.
        </h1>
        <button 
          onClick={() => {
            localStorage.removeItem('answeredIDs');
            window.location.reload();
          }}
          className="mt-8 text-sm uppercase tracking-wider font-bold text-vta-black/40 hover:text-vta-black transition-colors"
        >
          Reset Progress
        </button>
      </div>
    );
  }

  return (
    <div className={`relative w-full h-full flex flex-col items-center justify-center overflow-hidden transition-all duration-300 ${pulse ? 'chromatic-pulse' : ''}`}>
      {!isFinished && questions.length > 0 && (
        <TimerBar 
          key={timerKey} 
          duration={180} 
          isRunning={!isFinished} 
          onComplete={() => handleAnswer(false)} 
        />
      )}

      {/* Header controls */}
      <header className="absolute top-8 w-full px-8 flex justify-between items-center z-40 pointer-events-auto">
        <button 
          onClick={() => navigate('/about')}
          className="text-sm uppercase tracking-wider font-bold text-vta-black/40 hover:text-vta-black transition-colors"
        >
          Aim
        </button>
        <button 
          onClick={() => setShowAddModal(true)}
          className="w-10 h-10 rounded-full border border-vta-black/10 flex items-center justify-center hover:bg-vta-black/5 transition-colors"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 5v14M5 12h14"/>
          </svg>
        </button>
      </header>

      <div className="w-full flex-1 flex items-center justify-center px-4 pt-16 pb-24">
        {!isFinished ? (
          <QuestionStack questions={questions} onAnswer={handleAnswer} />
        ) : (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center space-y-6"
          >
            {rank !== null ? (
              <SlotMachineText percentile={rank} />
            ) : (
              <div className="text-vta-black/50 text-xl font-medium tracking-tight">Analyzing Data...</div>
            )}
            
            <button 
              onClick={() => window.location.reload()}
              className="mt-12 text-sm uppercase tracking-wider font-bold text-vta-black/40 hover:text-vta-black transition-colors"
            >
              Start New Session
            </button>
          </motion.div>
        )}
      </div>

      <AddQuestionModal isOpen={showAddModal} onClose={() => setShowAddModal(false)} />
    </div>
  );
};

export default ExamEngine;
