import { motion } from 'framer-motion';
import { ExternalLink, Sparkles } from 'lucide-react';
import GithubIcon from './GithubIcon';

export default function CTA() {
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
    <section id="cta" className="py-24 md:py-32 bg-white dark:bg-neutral-950 relative overflow-hidden">
      {/* Background Decorative Mesh Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full -z-10 pointer-events-none">
        <div className="absolute bottom-[10%] left-[30%] w-[35vw] h-[35vw] rounded-full bg-brand-blue/5 dark:bg-brand-blue/3 blur-[120px]" />
      </div>

      <div className="max-w-4xl mx-auto px-6 text-center">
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
            className="text-xs font-semibold uppercase tracking-widest text-brand-blue dark:text-brand-lightBlue mb-4"
          >
            06. 시작하기
          </motion.p>

          {/* Title */}
          <motion.h2
            variants={itemVariants}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-neutral-900 dark:text-white mb-6"
          >
            바이브코딩을 시작해볼까요?
          </motion.h2>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="text-base sm:text-lg md:text-xl text-neutral-500 dark:text-neutral-400 max-w-2xl mb-10 leading-relaxed font-medium"
          >
            처음 시작한다면 Antigravity로 개발하고, <br />
            Github로 프로젝트를 저장하고 관리하는 것부터 시작하면 좋습니다.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mb-16"
          >
            <a
              href="https://antigravity.google/"
              target="_blank"
              rel="noopener noreferrer"
              className="group px-7 py-3.5 rounded-2xl bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 font-bold text-base hover:bg-neutral-800 dark:hover:bg-neutral-100 transition-all duration-200 shadow-md flex items-center justify-center gap-2.5"
            >
              <Sparkles size={18} className="text-brand-blue" />
              Antigravity로 시작하기
              <ExternalLink size={14} className="opacity-60 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
            </a>

            <a
              href="https://github.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="group px-7 py-3.5 rounded-2xl bg-transparent hover:bg-neutral-150 dark:hover:bg-neutral-900 border border-neutral-350 dark:border-neutral-700 text-neutral-850 dark:text-neutral-200 font-bold text-base transition-all duration-200 flex items-center justify-center gap-2.5"
            >
              <GithubIcon size={18} />
              Github로 시작하기
              <ExternalLink size={14} className="opacity-60 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
            </a>
          </motion.div>

          {/* Concluding Quote Graphic */}
          <motion.div
            variants={itemVariants}
            className="w-full max-w-3xl border-t border-neutral-200 dark:border-neutral-800 pt-12"
          >
            <div className="relative inline-block px-4">
              <p className="text-xl sm:text-2xl md:text-3xl font-extrabold text-neutral-900 dark:text-white leading-normal tracking-tight">
                &ldquo;과거에는 코드를 배워야 서비스를 만들 수 있었다. <br className="hidden sm:inline" />
                <span className="text-brand-blue dark:text-brand-lightBlue">이제는 아이디어를 설명할 수 있으면 서비스를 만들 수 있다.</span>&rdquo;
              </p>
            </div>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
}
