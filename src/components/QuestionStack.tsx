import React from 'react';
import { AnimatePresence } from 'framer-motion';
import QuestionCard from './QuestionCard';
import { Question } from '../services/api';

interface QuestionStackProps {
  questions: Question[];
  onAnswer: (correct: boolean) => void;
}

const QuestionStack: React.FC<QuestionStackProps> = ({ questions, onAnswer }) => {
  return (
    <div className="relative w-full max-w-lg aspect-[4/5] flex items-center justify-center perspective-1000">
      <AnimatePresence>
        {questions.map((question, index) => (
          <QuestionCard
            key={question.id}
            question={question}
            index={index}
            onAnswer={onAnswer}
          />
        ))}
      </AnimatePresence>
    </div>
  );
};

export default QuestionStack;
