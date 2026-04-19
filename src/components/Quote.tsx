/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { QuoteData } from '../types';

export default function Quote() {
  const [quote, setQuote] = useState<QuoteData | null>(null);

  useEffect(() => {
    async function fetchQuote() {
      try {
        // Using a proxy or direct API if CORS allows. zenquotes.io often requires CORS handling.
        // As a fallback for simple demo, using a static high-quality list or trying the API.
        const response = await fetch('https://zenquotes.io/api/today');
        const data = await response.json();
        if (data && data[0]) {
          setQuote({
            text: data[0].q,
            author: data[0].a
          });
        }
      } catch (error) {
        console.error('Error fetching quote:', error);
        setQuote({
          text: "Simplicity is the ultimate sophistication.",
          author: "Leonardo da Vinci"
        });
      }
    }

    fetchQuote();
  }, []);

  if (!quote) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1, duration: 1 }}
      className="fixed bottom-8 left-1/2 -translate-x-1/2 text-center max-w-lg w-full px-6"
    >
      <p className="text-lg md:text-xl font-serif italic text-white/80 leading-relaxed text-shadow">
        "{quote.text}"
      </p>
      <p className="mt-2 text-[10px] uppercase tracking-[0.2em] text-white/50 font-medium">
        — {quote.author}
      </p>
    </motion.div>
  );
}
