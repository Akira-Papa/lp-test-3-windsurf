import React from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, Clock, TrendingDown, HelpCircle } from 'lucide-react';
import Card from './Card';
import Section from './Section';

const ProblemSection: React.FC = () => {
  const problems = [
    {
      icon: <AlertCircle size={24} className="text-red-500" />,
      title: '学習方法が分からない',
      description: 'どのようにプログラミングを学べばいいのか、効果的な学習法が見つからない'
    },
    {
      icon: <Clock size={24} className="text-orange-500" />,
      title: '時間が足りない',
      description: '仕事や学業と両立しながら学習する時間の確保が難しい'
    },
    {
      icon: <TrendingDown size={24} className="text-yellow-500" />,
      title: '技術の変化に追いつけない',
      description: 'AIの進化が速すぎて、最新技術を常に学び続けるのが大変'
    },
    {
      icon: <HelpCircle size={24} className="text-blue-500" />,
      title: '質問できる人がいない',
      description: '分からないことがあっても、気軽に質問できる環境がない'
    }
  ];

  const containerVariants = {
    initial: { opacity: 0 },
    animate: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 }
  };

  return (
    <Section id="problems" background="gray">
      <motion.div
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={containerVariants}
        className="text-center mb-16"
      >
        <motion.h2 
          variants={itemVariants}
          className="text-3xl lg:text-4xl font-bold text-secondary-900 mb-6"
        >
          こんな悩み、ありませんか？
        </motion.h2>
        <motion.p 
          variants={itemVariants}
          className="text-xl text-secondary-600 max-w-3xl mx-auto"
        >
          AI開発の学習を始めたいけれど、様々な壁にぶつかっていませんか？
          あなたの悩みは、あなただけではありません。
        </motion.p>
      </motion.div>

      <motion.div
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={containerVariants}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {problems.map((problem, index) => (
          <motion.div key={index} variants={itemVariants}>
            <Card hover={true} className="text-center h-full">
              <div className="flex justify-center mb-4">
                <div className="bg-secondary-100 rounded-full p-4">
                  {problem.icon}
                </div>
              </div>
              <h3 className="text-lg font-semibold text-secondary-900 mb-3">
                {problem.title}
              </h3>
              <p className="text-secondary-600 text-sm leading-relaxed">
                {problem.description}
              </p>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="mt-16 text-center"
      >
        <div className="bg-primary-600 text-white rounded-2xl p-8 max-w-4xl mx-auto">
          <h3 className="text-2xl font-bold mb-4">
            もう悩む必要はありません
          </h3>
          <p className="text-lg mb-6 opacity-90">
            Baib Coding Schoolなら、AIを活用した効率的な学習方法で、
            あなたの悩みをすべて解決します。
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <div className="bg-white/20 rounded-lg p-4">
              <p className="text-3xl font-bold">10倍</p>
              <p className="text-sm opacity-90">開発速度向上</p>
            </div>
            <div className="bg-white/20 rounded-lg p-4">
              <p className="text-3xl font-bold">98%</p>
              <p className="text-sm opacity-90">満足度</p>
            </div>
            <div className="bg-white/20 rounded-lg p-4">
              <p className="text-3xl font-bold">24/7</p>
              <p className="text-sm opacity-90">質問対応</p>
            </div>
          </div>
        </div>
      </motion.div>
    </Section>
  );
};

export default ProblemSection;
