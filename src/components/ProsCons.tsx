import { motion } from 'framer-motion';
import { CheckCircle2, AlertTriangle } from 'lucide-react';

export default function ProsCons() {
  const pros = [
    '개발 경험이 적어도 즉시 시작 가능',
    '기획 후 몇 시간 만에 나오는 빠른 프로토타입',
    '실제 동작하는 수준의 창업/비즈니스 아이디어 검증',
    '보일러플레이트 작성 생략을 통한 급격한 생산성 향상',
    '동작 중인 코드의 유지보수 및 에러 수정 속도가 빠름'
  ];

  const cons = [
    'AI의 제안에 따른 예기치 못한 버그 발생 가능성',
    '작성된 코드의 신뢰성과 로직에 대한 사람의 검증 필요',
    '규모가 큰 서비스 구축 시 초기 정밀한 폴더/컴포넌트 설계 필요',
    '개인정보, API Key 등 보안 및 데이터 관리 의식의 필요성'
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
    <section id="pros-cons" className="py-20 md:py-28 bg-neutral-50 dark:bg-neutral-900/40 relative">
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
            className="text-xs font-semibold uppercase tracking-widest text-brand-blue dark:text-brand-lightBlue mb-3"
          >
            05. 장점과 한계
          </motion.p>

          <motion.h2
            variants={itemVariants}
            className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-neutral-900 dark:text-white text-center mb-5"
          >
            기회와 해결해야 할 과제
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="text-base sm:text-lg text-neutral-500 dark:text-neutral-400 text-center max-w-2xl mb-12 leading-relaxed"
          >
            바이브코딩이 제공하는 무한한 가능성과 함께 <br />
            보완해 나가야 할 한계점들을 명확히 확인하세요.
          </motion.p>

          {/* Pros & Cons Columns */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl">
            
            {/* Pros Column */}
            <motion.div
              variants={itemVariants}
              className="bg-white dark:bg-neutral-900 rounded-3xl p-6 md:p-8 border border-neutral-200/60 dark:border-neutral-800 shadow-sm"
            >
              <h3 className="text-xl font-extrabold text-neutral-900 dark:text-white flex items-center gap-2.5 mb-6">
                <span className="w-7 h-7 rounded-lg bg-brand-blue/10 dark:bg-brand-blue/20 text-brand-blue dark:text-brand-lightBlue flex items-center justify-center">
                  <CheckCircle2 size={15} />
                </span>
                장점 (Advantages)
              </h3>

              <ul className="flex flex-col gap-5">
                {pros.map((pro, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-brand-blue mt-2"></span>
                    <p className="text-[15px] font-medium text-neutral-700 dark:text-neutral-300 leading-relaxed">
                      {pro}
                    </p>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Cons Column */}
            <motion.div
              variants={itemVariants}
              className="bg-white dark:bg-neutral-900 rounded-3xl p-6 md:p-8 border border-neutral-200/60 dark:border-neutral-800 shadow-sm"
            >
              <h3 className="text-xl font-extrabold text-neutral-900 dark:text-white flex items-center gap-2.5 mb-6">
                <span className="w-7 h-7 rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                  <AlertTriangle size={15} />
                </span>
                한계 (Limitations)
              </h3>

              <ul className="flex flex-col gap-5">
                {cons.map((con, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-amber-500 mt-2"></span>
                    <p className="text-[15px] font-medium text-neutral-700 dark:text-neutral-300 leading-relaxed">
                      {con}
                    </p>
                  </li>
                ))}
              </ul>
            </motion.div>

          </div>
        </motion.div>
      </div>
    </section>
  );
}
