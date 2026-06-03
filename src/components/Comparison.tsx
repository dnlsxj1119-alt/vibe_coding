import { motion } from 'framer-motion';
import { Code, Sparkles, BookOpen, Layers, Terminal, Rocket, HelpCircle } from 'lucide-react';

export default function Comparison() {
  const traditionalSteps = [
    { text: '아이디어', icon: HelpCircle },
    { text: '개발 언어 학습', icon: BookOpen },
    { text: '코드 작성', icon: Code },
    { text: '디버깅', icon: Terminal },
    { text: '배포', icon: Rocket }
  ];

  const vibeSteps = [
    { text: '아이디어', icon: HelpCircle },
    { text: 'AI에게 설명', icon: Sparkles },
    { text: '결과 확인', icon: Layers },
    { text: '수정 요청', icon: Code },
    { text: '배포', icon: Rocket }
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const } }
  };

  return (
    <section id="comparison" className="py-20 md:py-28 bg-white dark:bg-neutral-950 relative overflow-hidden">
      {/* Background Decorative Mesh */}
      <div className="absolute top-0 right-0 w-[40vw] h-[40vw] rounded-full bg-brand-blue/3 dark:bg-brand-blue/1 blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="flex flex-col items-center"
        >
          {/* Section Indicator */}
          <motion.p
            variants={cardVariants}
            className="text-xs font-semibold uppercase tracking-widest text-brand-blue dark:text-brand-lightBlue mb-3"
          >
            02. 개발 방식 비교
          </motion.p>

          <motion.h2
            variants={cardVariants}
            className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-neutral-900 dark:text-white text-center mb-5"
          >
            비교를 통해 보는 개발의 진화
          </motion.h2>

          <motion.p
            variants={cardVariants}
            className="text-base sm:text-lg text-neutral-500 dark:text-neutral-400 text-center max-w-2xl mb-12 leading-relaxed"
          >
            기존 개발과 바이브코딩은 무엇이 다를까요? <br className="hidden sm:inline" />
            서비스가 완성되기까지의 흐름을 한눈에 비교해 보세요.
          </motion.p>

          {/* Cards Container */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 w-full max-w-4xl mb-16">
            
            {/* Traditional Dev Card */}
            <motion.div
              variants={cardVariants}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
              className="bg-neutral-50 dark:bg-neutral-900/30 rounded-3xl p-6 md:p-8 border border-neutral-200/60 dark:border-neutral-900 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-9 h-9 rounded-full bg-neutral-200 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-400 flex items-center justify-center font-bold text-sm">
                    A
                  </div>
                  <h3 className="text-xl font-extrabold text-neutral-900 dark:text-white">기존 개발</h3>
                </div>

                <div className="flex flex-col gap-5 relative pl-12">
                  {/* Timeline connecting line */}
                  <div className="absolute left-[24px] top-[14px] bottom-[14px] w-0.5 bg-neutral-200 dark:bg-neutral-800" />
                  
                  {traditionalSteps.map((step, idx) => {
                    const Icon = step.icon;
                    return (
                      <div key={idx} className="flex items-center relative py-1.5 group cursor-default">
                        <div className="absolute -left-[40px] w-8 h-8 rounded-full bg-neutral-100 dark:bg-neutral-900 border-2 border-neutral-200 dark:border-neutral-800 flex items-center justify-center text-neutral-450 dark:text-neutral-500 z-10 transition-all duration-200 group-hover:scale-110 group-hover:border-neutral-400 dark:group-hover:border-neutral-600">
                          <Icon size={14} />
                        </div>
                        <div className="pl-2 transition-transform duration-200 group-hover:translate-x-1">
                          <p className="text-base font-extrabold text-neutral-700 dark:text-neutral-350 group-hover:text-neutral-950 dark:group-hover:text-white">{step.text}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
              
              <div className="mt-6 pt-5 border-t border-neutral-200/50 dark:border-neutral-800/50 text-xs text-neutral-400 dark:text-neutral-500">
                수많은 학습량과 고단한 환경 설정 및 디버깅 필요
              </div>
            </motion.div>

            {/* Vibe Coding Card */}
            <motion.div
              variants={cardVariants}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
              className="bg-brand-blue/[0.02] dark:bg-brand-blue/[0.01] rounded-3xl p-6 md:p-8 border-2 border-brand-blue/30 dark:border-brand-blue/20 flex flex-col justify-between relative shadow-xl shadow-brand-blue/[0.02] dark:shadow-none"
            >
              {/* Point Sparkle Deco Badge */}
              <div className="absolute -top-3 right-5 px-2.5 py-0.5 rounded-full bg-brand-blue text-white text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 shadow-sm">
                <Sparkles size={9} /> Next Gen
              </div>

              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-9 h-9 rounded-full bg-brand-blue text-white flex items-center justify-center font-bold text-sm shadow-md shadow-brand-blue/20">
                    B
                  </div>
                  <h3 className="text-xl font-extrabold text-neutral-900 dark:text-white">바이브코딩</h3>
                </div>

                <div className="flex flex-col gap-5 relative pl-12">
                  {/* Timeline connecting line */}
                  <div className="absolute left-[24px] top-[14px] bottom-[14px] w-0.5 bg-brand-blue/30 dark:bg-brand-blue/20" />
                  
                  {vibeSteps.map((step, idx) => {
                    const Icon = step.icon;
                    return (
                      <div key={idx} className="flex items-center relative py-1.5 group cursor-default">
                        <div className="absolute -left-[40px] w-8 h-8 rounded-full bg-white dark:bg-neutral-950 border-2 border-brand-blue/40 dark:border-brand-lightBlue/30 flex items-center justify-center text-brand-blue dark:text-brand-lightBlue z-10 transition-all duration-200 group-hover:scale-110 group-hover:border-brand-blue dark:group-hover:border-brand-lightBlue group-hover:shadow-md group-hover:shadow-brand-blue/10 shadow-sm">
                          <Icon size={14} />
                        </div>
                        <div className="pl-2 transition-transform duration-200 group-hover:translate-x-1">
                          <p className="text-base font-extrabold text-neutral-900 dark:text-white group-hover:text-brand-blue dark:group-hover:text-brand-lightBlue">{step.text}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-brand-blue/10 dark:border-brand-blue/10 text-xs text-brand-blue dark:text-brand-lightBlue font-semibold">
                자연어 설명과 AI의 신속한 생성/피드백 중심
              </div>
            </motion.div>

          </div>

          {/* Underneath bold statement */}
          <motion.div
            variants={cardVariants}
            className="w-full max-w-4xl text-center px-4"
          >
            <div className="h-px bg-neutral-200 dark:bg-neutral-800 w-20 mx-auto mb-8"></div>
            <p className="text-xl sm:text-2xl md:text-3xl font-extrabold text-neutral-955 dark:text-white leading-snug">
              개발자를 대체하는 것이 아니라, <br />
              <span className="text-brand-blue dark:text-brand-lightBlue">누구나 자신의 아이디어로 개발에 참여할 수 있게</span> 만드는 가치의 변화입니다.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
