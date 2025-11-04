import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Zap, Users, Target } from 'lucide-react';
import Card from './Card';
import Section from './Section';
import Button from './Button';

const SolutionSection: React.FC = () => {
  const features = [
    {
      icon: <Zap size={32} className="text-primary-600" />,
      title: 'Cursor・Claude活用',
      description: '最新のAIツールを使いこなし、開発効率を劇的に向上させる実践的スキルを習得',
      benefits: ['コーディング速度5倍', 'バグ検出精度向上', '自動テスト生成']
    },
    {
      icon: <Users size={32} className="text-primary-600" />,
      title: '現役エンジニア直接指導',
      description: '現場で活躍するプロフェッショナルがマンツーマンで丁寧に指導',
      benefits: ['実務レベルの指導', 'キャリア相談', '業界ネットワーク']
    },
    {
      icon: <Target size={32} className="text-primary-600" />,
      title: '開発速度10倍を実現',
      description: 'AIを味方につけた最新の開発手法で、従来の10倍のスピードを実現',
      benefits: ['プロジェクト完遂力', '時間節約', '品質向上']
    }
  ];

  const containerVariants = {
    initial: { opacity: 0 },
    animate: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 }
  };

  return (
    <Section id="solution" background="white">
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
          Baib Coding Schoolが選ばれる理由
        </motion.h2>
        <motion.p 
          variants={itemVariants}
          className="text-xl text-secondary-600 max-w-3xl mx-auto"
        >
          AI時代の開発者に必要なスキルを、最も効率的に身につけることができます。
        </motion.p>
      </motion.div>

      <motion.div
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={containerVariants}
        className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16"
      >
        {features.map((feature, index) => (
          <motion.div key={index} variants={itemVariants}>
            <Card hover={true} className="h-full">
              <div className="text-center mb-6">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-secondary-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-secondary-600 leading-relaxed mb-6">
                  {feature.description}
                </p>
              </div>
              <div className="space-y-3">
                {feature.benefits.map((benefit, benefitIndex) => (
                  <div key={benefitIndex} className="flex items-center">
                    <CheckCircle size={16} className="text-green-500 mr-2 flex-shrink-0" />
                    <span className="text-sm text-secondary-700">{benefit}</span>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-2xl p-8 lg:p-12 text-white text-center"
      >
        <div className="max-w-4xl mx-auto">
          <h3 className="text-2xl lg:text-3xl font-bold mb-6">
            さあ、AI開発の未来へ一緒に踏み出しましょう
          </h3>
          <p className="text-lg mb-8 opacity-90">
            従来の学習方法に縛られる必要はありません。
            AIを最大限に活用して、あなたの可能性を解き放ちましょう。
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" href="#contact" className="bg-white text-primary-600 hover:bg-secondary-50">
              無料相談を予約する
            </Button>
            <Button variant="outline" size="lg" href="#curriculum" className="border-white text-white hover:bg-white hover:text-primary-600">
              カリキュラム詳細を見る
            </Button>
          </div>
        </div>
      </motion.div>
    </Section>
  );
};

export default SolutionSection;
