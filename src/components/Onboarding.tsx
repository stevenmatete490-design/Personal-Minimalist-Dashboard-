/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { useState, type FormEvent } from 'react';

interface OnboardingProps {
  onComplete: (name: string) => void;
}

export default function Onboarding({ onComplete }: OnboardingProps) {
  const [name, setName] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      onComplete(name.trim());
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md p-12 text-center"
      >
        <motion.h2
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-4xl font-serif italic mb-8"
        >
          Hello, what is your name?
        </motion.h2>
        <form onSubmit={handleSubmit} className="relative">
          <input
            autoFocus
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full bg-transparent border-b border-white/20 pb-4 text-3xl text-center focus:outline-none focus:border-white transition-colors"
          />
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: name ? 1 : 0 }}
            className="mt-8"
          >
            <button
              type="submit"
              className="glass px-8 py-3 rounded-full text-sm uppercase tracking-widest hover:bg-white hover:text-black transition-all"
            >
              Continue
            </button>
          </motion.div>
        </form>
      </motion.div>
    </div>
  );
}
