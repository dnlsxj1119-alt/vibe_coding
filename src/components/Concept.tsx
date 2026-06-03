import { motion } from 'framer-motion';
import { User, Cpu, ArrowDown } from 'lucide-react';

export default function Concept() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const } }
  };

  return (
    <section id="concept" className="py-20 md:py-28 bg-neutral-50 dark:bg-neutral-900/40 relative">
      {/* Decorative side accent lines */}
      <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-neutral-200 dark:via-neutral-800 to-transparent"></div>
      <div className="absolute left-0 right-0 bottom-0 h-px bg-gradient-to-r from-transparent via-neutral-200 dark:via-neutral-800 to-transparent"></div>

      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col items-center text-center"
        >
          {/* Section subtitle tag */}
          <motion.p
            variants={itemVariants}
            className="text-xs font-semibold uppercase tracking-widest text-brand-blue dark:text-brand-lightBlue mb-3"
          >
            01. 개념
          </motion.p>

          {/* Core Equation Banner */}
          <motion.div
            variants={itemVariants}
            className="mb-6 p-1 px-1"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-neutral-900 dark:text-white">
              Vibe Coding <span className="text-neutral-450 dark:text-neutral-600">=</span> <span className="text-brand-blue dark:text-brand-lightBlue">느낌대로 코딩</span>
            </h2>
          </motion.div>

          {/* Concept Description */}
          <motion.p
            variants={itemVariants}
            className="text-lg sm:text-xl text-neutral-600 dark:text-neutral-300 max-w-3xl leading-relaxed mb-12 font-medium"
          >
            복잡한 개발 언어를 몰라도 AI에게 자연어로 명령하여 <br className="hidden sm:inline" />
            원하는 프로그램을 빠르게 만들어내는 새로운 개발 방식입니다.
          </motion.p>

          {/* Example Flow Card Design (Non-interactive visual flow) */}
          <motion.div
            variants={itemVariants}
            className="w-full max-w-xl bg-white dark:bg-neutral-900 rounded-3xl border border-neutral-200/80 dark:border-neutral-850 shadow-xl shadow-neutral-100/50 dark:shadow-none p-6 md:p-10 mb-12 relative overflow-hidden"
          >
            {/* Ambient background glow inside the card */}
            <div className="absolute -right-24 -bottom-24 w-72 h-72 rounded-full bg-brand-blue/5 dark:bg-brand-blue/3 blur-3xl pointer-events-none"></div>

            <div className="flex flex-col items-center gap-5 relative z-10">
              
              {/* User Command Step */}
              <div className="w-full flex items-start gap-4 p-4 rounded-2xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-100 dark:border-neutral-900">
                <div className="flex-shrink-0 w-9 h-9 rounded-xl bg-brand-blue/10 dark:bg-brand-blue/20 text-brand-blue dark:text-brand-lightBlue flex items-center justify-center font-bold">
                  <User size={18} />
                </div>
                <div className="text-left">
                  <span className="block text-[11px] font-semibold text-neutral-450 dark:text-neutral-500 uppercase tracking-wider mb-0.5">사용자의 아이디어</span>
                  <p className="text-base md:text-lg font-bold text-neutral-800 dark:text-neutral-100">
                    &ldquo;신문 스터디 앱 만들어줘&rdquo;
                  </p>
                </div>
              </div>

              {/* Arrow Down Connector */}
              <motion.div 
                animate={{ y: [0, 4, 0] }}
                transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                className="w-8 h-8 rounded-full bg-brand-blue text-white flex items-center justify-center shadow-md shadow-brand-blue/20"
              >
                <ArrowDown size={16} />
              </motion.div>

              {/* AI Generation Step */}
              <div className="w-full flex items-start gap-4 p-4 rounded-2xl bg-brand-blue/5 dark:bg-brand-blue/10 border border-brand-blue/10 dark:border-brand-blue/20">
                <div className="flex-shrink-0 w-9 h-9 rounded-xl bg-brand-blue text-white flex items-center justify-center shadow-sm">
                  <Cpu size={18} />
                </div>
                <div className="text-left">
                  <span className="block text-[11px] font-semibold text-brand-blue/70 dark:text-brand-lightBlue/80 uppercase tracking-wider mb-0.5">AI의 응답 & 코드 생성</span>
                  <p className="text-base md:text-lg font-bold text-neutral-950 dark:text-white">
                    &ldquo;앱 구조와 화면을 생성했습니다.&rdquo;
                  </p>
                </div>
              </div>

            </div>
          </motion.div>

          {/* Highlight Callout */}
          <motion.div
            variants={itemVariants}
            className="max-w-3xl"
          >
            <p className="text-xl sm:text-2xl md:text-3xl font-extrabold tracking-tight text-neutral-900 dark:text-white leading-normal">
              코드를 한 줄씩 직접 작성하는 것이 아니라, <br />
              <span className="text-brand-blue dark:text-brand-lightBlue underline decoration-brand-blue/35 decoration-wavy underline-offset-8">
                원하는 결과를 설명하고 AI와 함께 수정해가며
              </span> <br className="sm:hidden" />
              개발하는 방식입니다.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
