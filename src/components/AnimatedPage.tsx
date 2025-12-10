import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

// 1. Definimos a interface para explicar ao TypeScript que aceitamos "children"
interface AnimatedPageProps {
  children: ReactNode;
}

// Configuração da animação
const animations = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 }
};

// 2. Aplicamos a interface aqui: ({ children }: AnimatedPageProps)
export default function AnimatedPage({ children }: AnimatedPageProps) {
  return (
    <motion.div
      variants={animations}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: 0.3 }}
      className="w-full h-full"
    >
      {children}
    </motion.div>
  );
}