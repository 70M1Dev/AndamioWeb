'use client';

import { motion, type HTMLMotionProps } from 'motion/react';

// Aparece al entrar en pantalla con un fundido corto. Sin desenfoque: el
// filtro animado es caro de pintar y no suma.
export default function Reveal({ delay = 0, y = 16, ...props }: HTMLMotionProps<'div'> & { delay?: number; y?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay, ease: 'easeOut' }}
      {...props}
    />
  );
}
