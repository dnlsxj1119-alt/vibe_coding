import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';

export default function Hero() {
  const scrollToSection = (id: string) => {
    const target = document.querySelector(id);
    if (target) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = target.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="relative min-h-[85vh] flex flex-col items-center justify-center text-center overflow-hidden px-6 pt-16">
      {/* Background Decorative Light Gradient */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full -z-10 pointer-events-none">
        <div className="absolute top-[10%] left-[20%] w-[30vw] h-[30vw] rounded-full bg-brand-blue/10 dark:bg-brand-blue/5 blur-[120px]" />
        <div className="absolute bottom-[20%] right-[10%] w-[40vw] h-[40vw] rounded-full bg-brand-lightBlue/10 dark:bg-brand-lightBlue/5 blur-[150px]" />
      </div>

      <div className="max-w-4xl mx-auto flex flex-col items-center justify-between">
        {/* Category tag */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="mb-5 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-neutral-100 dark:bg-neutral-900 border border-neutral-200/60 dark:border-neutral-800 text-xs font-semibold text-brand-blue dark:text-brand-lightBlue"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-brand-blue"></span>
          개발의 새로운 패러다임
        </motion.div>

        {/* Big Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight text-neutral-900 dark:text-white leading-[1.05]"
        >
          Vibe Coding
        </motion.h1>

        {/* Subtitle */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="mt-5 text-lg sm:text-xl md:text-2xl lg:text-3xl font-extrabold text-neutral-800 dark:text-neutral-200 tracking-tight"
        >
          아이디어만 있어도 서비스를 만들 수 있는 시대
        </motion.h2>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 text-base sm:text-lg md:text-xl text-neutral-500 dark:text-neutral-400 max-w-2xl font-normal leading-relaxed"
        >
          복잡한 프로그래밍 언어를 몰라도 <br className="hidden sm:inline" />
          AI와 대화하며 서비스를 직접 개발하는 혁신적인 방식
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
        >
          <button
            onClick={() => scrollToSection('#concept')}
            className="group px-7 py-3.5 rounded-full bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 font-semibold text-base hover:bg-neutral-800 dark:hover:bg-neutral-100 transition-all duration-200 shadow-lg shadow-neutral-900/10 dark:shadow-white/5 flex items-center justify-center gap-2"
          >
            바이브코딩 알아보기
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-200" />
          </button>
          
          <button
            onClick={() => scrollToSection('#cta')}
            className="px-7 py-3.5 rounded-full bg-transparent hover:bg-neutral-100 dark:hover:bg-neutral-900 border border-neutral-350 dark:border-neutral-700 text-neutral-850 dark:text-neutral-200 font-semibold text-base transition-all duration-200 flex items-center justify-center"
          >
            시작하기
          </button>
        </motion.div>
      </div>

      {/* Down Arrow indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 0] }}
        transition={{ repeat: Infinity, duration: 2, delay: 1 }}
        className="absolute bottom-6 flex flex-col items-center gap-1 cursor-pointer"
        onClick={() => scrollToSection('#concept')}
      >
        <span className="text-xs font-semibold tracking-widest text-neutral-400 uppercase">Scroll</span>
        <ChevronDown size={18} className="text-neutral-400" />
      </motion.div>
    </section>
  );
}
