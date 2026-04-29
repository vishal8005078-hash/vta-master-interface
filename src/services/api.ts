export interface Question {
  id: string;
  text: string;
  options: [string, string, string, string];
  correctOptionIndex: number;
  level: 'Standard (Simple)' | 'Precision (Hard)';
}

// Google Apps Script Proxy URL - To be filled by user
const GAS_PROXY_URL = '';

const MOCK_QUESTIONS: Question[] = [
  {
    id: 'q1',
    text: 'What is the absolute velocity of a particle moving in a straight line with constant acceleration?',
    options: ['v = u + at', 'v = u - at', 'v = at', 'v = u/t'],
    correctOptionIndex: 0,
    level: 'Standard (Simple)',
  },
  {
    id: 'q2',
    text: 'In quantum mechanics, which principle states that it is impossible to simultaneously know both the exact position and momentum of a particle?',
    options: ['Pauli Exclusion', 'Heisenberg Uncertainty', 'Bohr Model', 'Schrödinger Equation'],
    correctOptionIndex: 1,
    level: 'Precision (Hard)',
  },
  {
    id: 'q3',
    text: 'What is the sum of the first n positive integers?',
    options: ['n(n-1)/2', 'n(n+1)/2', 'n^2/2', '(n+1)/2'],
    correctOptionIndex: 1,
    level: 'Standard (Simple)',
  },
  {
    id: 'q4',
    text: 'Which law of thermodynamics states that the entropy of an isolated system never decreases?',
    options: ['Zeroth', 'First', 'Second', 'Third'],
    correctOptionIndex: 2,
    level: 'Precision (Hard)',
  },
  {
    id: 'q5',
    text: 'The integral of e^x dx is:',
    options: ['e^x + C', 'xe^x', 'e^x/x', 'ln(x) + C'],
    correctOptionIndex: 0,
    level: 'Standard (Simple)',
  }
];

export const api = {
  fetchQuestions: async (): Promise<Question[]> => {
    if (!GAS_PROXY_URL) {
      // Simulate network delay
      return new Promise((resolve) => setTimeout(() => resolve([...MOCK_QUESTIONS]), 800));
    }
    
    try {
      const response = await fetch(`${GAS_PROXY_URL}?action=getQuestions`);
      const data = await response.json();
      return data as Question[];
    } catch (error) {
      console.error('Failed to fetch questions via GAS Proxy:', error);
      return [];
    }
  },

  submitQuestion: async (questionData: Omit<Question, 'id' | 'level'>): Promise<boolean> => {
    if (!GAS_PROXY_URL) {
      console.log('Mock submitted:', questionData);
      return new Promise((resolve) => setTimeout(() => resolve(true), 1000));
    }

    try {
      const response = await fetch(GAS_PROXY_URL, {
        method: 'POST',
        body: JSON.stringify({ action: 'addQuestion', data: questionData }),
        headers: {
          'Content-Type': 'application/json',
        },
        mode: 'no-cors' // required for GAS POST without preflight sometimes, but restricts readable response
      });
      // with no-cors, response is opaque. We assume success if it didn't throw network error.
      return true;
    } catch (error) {
      console.error('Failed to submit question via GAS Proxy:', error);
      return false;
    }
  },

  getGlobalRank: async (score: number): Promise<number> => {
    if (!GAS_PROXY_URL) {
      // Mock rank logic
      return new Promise((resolve) => setTimeout(() => resolve(Math.floor(Math.random() * 20) + 1), 500));
    }

    try {
      const response = await fetch(`${GAS_PROXY_URL}?action=getRank&score=${score}`);
      const data = await response.json();
      return data.percentile;
    } catch (error) {
      console.error('Failed to fetch global rank via GAS Proxy:', error);
      return 10;
    }
  }
};
