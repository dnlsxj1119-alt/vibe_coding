import { motion } from 'framer-motion';
import { ArrowRight, MessageSquareCode, CloudLightning, ArrowDown } from 'lucide-react';
import GithubIcon from './GithubIcon';

export default function Structure() {
  const steps = [
    {
      title: '개발 (Coding)',
      subtitle: 'AI와 대화하기',
      icon: MessageSquareCode,
      tools: ['ChatGPT', 'Claude', 'Gemini', 'Cursor'],
      description: 'AI와 한국어로 대화하며 코드와 화면을 설계하고 생성하는 핵심 단계입니다.',
      color: 'bg-blue-500/10 text-brand-blue border-brand-blue/20 dark:border-brand-blue/30'
    },
    {
      title: '관리 (Management)',
      subtitle: '개발자의 구글 드라이브',
      icon: GithubIcon,
      tools: ['Github'],
      description: '프로젝트 파일을 안전하게 저장하고 버전별로 관리하는 클라우드 공간입니다.',
      color: 'bg-neutral-800/10 text-neutral-800 dark:text-neutral-200 border-neutral-350 dark:border-neutral-800',
      note: '💡 "개발자의 구글 드라이브"라고 생각하시면 쉬워요!'
    },
    {
      title: '배포 (Deployment)',
      subtitle: '인터넷에 무료 공개',
      icon: CloudLightning,
      tools: ['Vercel', 'Cloudflare'],
      description: '작성된 코드를 빌드(컴파일)하여 누구나 접속 가능한 실제 사이트로 오픈하는 단계입니다.',
      color: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20 dark:border-emerald-500/30'
    }
  ];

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
    <section id="structure" className="py-20 md:py-28 bg-neutral-50 dark:bg-neutral-900/40 relative">
      <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-neutral-200 dark:via-neutral-800 to-transparent"></div>
      <div className="absolute left-0 right-0 bottom-0 h-px bg-gradient-to-r from-transparent via-neutral-200 dark:via-neutral-800 to-transparent"></div>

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
            variants={itemVariants}
            className="text-xs font-semibold uppercase tracking-widest text-brand-blue dark:text-brand-lightBlue mb-3 text-center"
          >
            03. 전체 구조
          </motion.p>

          <motion.h2
            variants={itemVariants}
            className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-neutral-900 dark:text-white text-center mb-5"
          >
            아이디어가 서비스가 되는 파이프라인
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="text-base sm:text-lg text-neutral-500 dark:text-neutral-400 text-center max-w-2xl mb-12 leading-relaxed"
          >
            바이브코딩의 전체 흐름은 크게 세 단계로 나뉩니다. <br />
            개발부터 관리, 그리고 전세계 배포까지 하나의 선으로 연결됩니다.
          </motion.p>

          {/* Graphical Pipeline Header / Diagram */}
          <motion.div
            variants={itemVariants}
            className="w-full max-w-3xl bg-white dark:bg-neutral-900 rounded-3xl p-6 border border-neutral-200/60 dark:border-neutral-800 shadow-md flex flex-col md:flex-row items-center justify-between gap-5 mb-12"
          >
            <div className="flex flex-col items-center p-3 bg-brand-blue/5 dark:bg-brand-blue/10 rounded-xl border border-brand-blue/10 w-full md:w-1/4 text-center">
              <span className="text-[10px] font-bold text-brand-blue dark:text-brand-lightBlue uppercase tracking-wider mb-0.5">STEP 1</span>
              <span className="text-base font-extrabold text-neutral-900 dark:text-white">코딩 (개발)</span>
            </div>

            {/* Connecting Arrow */}
            <div className="hidden md:block text-brand-blue/40">
              <ArrowRight size={20} className="animate-pulse" />
            </div>
            <div className="md:hidden text-brand-blue/40">
              <ArrowDown size={20} className="animate-pulse" />
            </div>

            <div className="flex flex-col items-center p-3 bg-neutral-100 dark:bg-neutral-800 rounded-xl border border-neutral-200 dark:border-neutral-700 w-full md:w-1/4 text-center">
              <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-wider mb-0.5">STEP 2</span>
              <span className="text-base font-extrabold text-neutral-900 dark:text-white">Build (컴파일)</span>
            </div>

            {/* Connecting Arrow */}
            <div className="hidden md:block text-brand-blue/40">
              <ArrowRight size={20} className="animate-pulse" />
            </div>
            <div className="md:hidden text-brand-blue/40">
              <ArrowDown size={20} className="animate-pulse" />
            </div>

            <div className="flex flex-col items-center p-3 bg-emerald-500/5 dark:bg-emerald-500/10 rounded-xl border border-emerald-500/10 w-full md:w-1/4 text-center">
              <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider mb-0.5">STEP 3</span>
              <span className="text-base font-extrabold text-neutral-900 dark:text-white">배포 (Hosting)</span>
            </div>
          </motion.div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 w-full max-w-5xl">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white dark:bg-neutral-900 rounded-3xl p-6 md:p-8 border border-neutral-200/80 dark:border-neutral-800 shadow-xl shadow-neutral-100/30 dark:shadow-none flex flex-col justify-between"
                >
                  <div>
                    {/* Icon & Title */}
                    <div className="flex items-center gap-3.5 mb-5">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center border ${step.color}`}>
                        <Icon size={20} />
                      </div>
                      <div>
                        <span className="text-[10px] font-semibold text-neutral-400 dark:text-neutral-500 tracking-wider block">{step.subtitle}</span>
                        <h3 className="text-lg font-bold text-neutral-900 dark:text-white">{step.title}</h3>
                      </div>
                    </div>

                    {/* Tools */}
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {step.tools.map((tool, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2.5 py-0.5 rounded-md text-[11px] font-semibold bg-neutral-100 dark:bg-neutral-950 border border-neutral-200/50 dark:border-neutral-800 text-neutral-700 dark:text-neutral-300"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>

                    {/* Description */}
                    <p className="text-[14px] text-neutral-500 dark:text-neutral-400 leading-relaxed font-medium">
                      {step.description}
                    </p>
                  </div>

                  {/* Metaphor Note / Additional details */}
                  {step.note && (
                    <div className="mt-6 p-3.5 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-150 dark:border-neutral-800 text-[12px] text-neutral-600 dark:text-neutral-350 font-medium">
                      {step.note}
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
