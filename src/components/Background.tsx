/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from 'motion/react';
import { useEffect, useState } from 'react';

const UNSPLASH_ACCESS_KEY = import.meta.env.VITE_UNSPLASH_ACCESS_KEY;

export default function Background() {
  const [imageUrl, setImageUrl] = useState<string>('');

  useEffect(() => {
    async function fetchImage() {
      try {
        if (!UNSPLASH_ACCESS_KEY || UNSPLASH_ACCESS_KEY === 'MY_UNSPLASH_ACCESS_KEY') {
          // Fallback to high-quality nature placeholder
          setImageUrl('https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&q=80&w=1920&h=1080');
          return;
        }

        const response = await fetch('https://api.unsplash.com/photos/random?orientation=landscape&query=nature,minimalist,landscape,space', {
          headers: {
            Authorization: `Client-ID ${UNSPLASH_ACCESS_KEY}`
          }
        });
        const data = await response.json();
        setImageUrl(data.urls.full + '&q=80&w=1920&h=1080');
      } catch (error) {
        console.error('Error fetching Unsplash image:', error);
        setImageUrl('https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&q=80&w=1920&h=1080');
      }
    }

    fetchImage();
  }, []);

  return (
    <div className="fixed inset-0 -z-10 bg-black">
      <AnimatePresence mode="wait">
        {imageUrl && (
          <motion.img
            key={imageUrl}
            src={imageUrl}
            alt="Dashboard background"
            className="h-full w-full object-cover"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            referrerPolicy="no-referrer"
          />
        )}
      </AnimatePresence>
      <div className="absolute inset-0 bg-black/30" />
    </div>
  );
}
