import React, { useState } from 'react';
import { motion, useMotionValue, useTransform, PanInfo } from 'framer-motion';
import MagneticButton from './MagneticButton';
import { Question } from '../services/api';

interface QuestionCardProps {
  question: Question;
  onAnswer: (correct: boolean) => void;
  index: number;
}

const QuestionCard: React.FC<QuestionCardProps> = ({ question, onAnswer, index }) => {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-10, 10]);
  const [exitX, setExitX] = useState(0);
  const [exitRotate, setExitRotate] = useState(0);
  const [isAnswering, setIsAnswering] = useState(false);

  const handleDragEnd = (event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    // If dragged far enough or with enough velocity, dismiss
    if (Math.abs(info.offset.x) > 100 || Math.abs(info.velocity.x) > 500) {
      setExitX(info.offset.x > 0 ? 500 : -500);
      setExitRotate(info.offset.x > 0 ? 20 : -20);
      // We don't automatically score drag as right/wrong in this spec unless defined,
      // but let's assume they MUST click an option. Dragging off just skips it, 
      // or we can treat it as incorrect.
      onAnswer(false);
    }
  };

  const handleOptionClick = (optionIndex: number) => {
    if (isAnswering) return;
    setIsAnswering(true);
    
    const isCorrect = optionIndex === question.correctOptionIndex;
    
    // Velocity-based physics on click: Slight rotation before flying off
    // We simulate a fast "flick" to the right if correct, left if wrong
    const flickDirection = isCorrect ? 1 : -1;
    
    setExitRotate(flickDirection * (Math.random() * 4 + 2)); // 2 to 6 deg
    setExitX(flickDirection * 600); // Fly off

    setTimeout(() => {
      onAnswer(isCorrect);
    }, 400); // Wait for animation to finish
  };

  // Stack effect calculations
  const scale = 1 - index * 0.05;
  const yOffset = index * 10;
  const isTop = index === 0;

  return (
    <motion.div
      style={{
        x: isTop ? x : 0,
        rotate: isTop ? rotate : 0,
        scale,
        y: yOffset,
        zIndex: 30 - index,
      }}
      drag={isTop ? 'x' : false}
      dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
      dragElastic={0.6}
      onDragEnd={isTop ? handleDragEnd : undefined}
      animate={isTop && isAnswering ? { x: exitX, rotate: exitRotate, opacity: 0 } : {}}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className={`absolute w-full max-w-lg bg-vta-white rounded-3xl p-8 glass flex flex-col justify-between ${
        !isTop ? 'pointer-events-none' : ''
      }`}
    >
      <div className="flex justify-between items-start mb-8">
        <h3 className="text-xl font-bold leading-tight w-4/5 text-vta-black">{question.text}</h3>
        <div className="border border-vta-black/20 text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider text-vta-black/60">
          Level: {question.level}
        </div>
      </div>

      <div className="flex flex-col space-y-3">
        {question.options.map((option, idx) => (
          <MagneticButton
            key={idx}
            onClick={() => handleOptionClick(idx)}
            className="w-full py-4 px-6 text-left border border-vta-black/10 rounded-xl hover:bg-vta-black/5 transition-colors font-medium text-vta-black/80"
          >
            {option}
          </MagneticButton>
        ))}
      </div>
    </motion.div>
  );
};

export default QuestionCard;
