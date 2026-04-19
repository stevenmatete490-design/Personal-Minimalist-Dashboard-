/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import Background from './components/Background';
import Clock from './components/Clock';
import Weather from './components/Weather';
import Quote from './components/Quote';
import TodoList from './components/Todo';
import Onboarding from './components/Onboarding';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [userName, setUserName] = useState<string | null>(() => {
    return localStorage.getItem('aura_userName');
  });

  const handleOnboarding = (name: string) => {
    localStorage.setItem('aura_userName', name);
    setUserName(name);
  };

  return (
    <main className="h-screen w-screen relative overflow-hidden font-sans">
      <AnimatePresence>
        {!userName && (
          <Onboarding onComplete={handleOnboarding} />
        )}
      </AnimatePresence>

      <Background />
      
      {userName && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="relative h-full flex flex-col"
        >
          {/* Top Section */}
          <Weather />

          {/* Center Section */}
          <div className="flex-1 flex items-center justify-center p-6">
            <Clock userName={userName} />
          </div>

          {/* Bottom Section */}
          <Quote />
          <TodoList />

          {/* Bottom Left Corner: Minimalist "Focus" Label */}
          <div className="fixed bottom-8 left-8 opacity-20 pointer-events-none">
            <span className="text-[10px] uppercase tracking-[0.5em] font-medium border-l border-white pl-4 ml-2">
              Aura Minimalism
            </span>
          </div>
        </motion.div>
      )}
    </main>
  );
}

