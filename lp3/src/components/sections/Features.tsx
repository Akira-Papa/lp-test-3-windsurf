import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Users, Zap, BookOpen, Code, Trophy } from 'lucide-react';
import { Card, CardContent } from '../ui/Card';

export const Features: React.FC = () => {
  const features = [
    {
      icon: Brain,
      title: '最新AI検証情報の共有',
      description: 'GPT、Claude、画像生成AIなど、最新のAI技術の検証結果や活用方法をリアルタイムで共有します。',
      color: 'text-primary-500',
      bgColor: 'bg-primary-500/10',
    },
    {
      icon: Users,
      title: 'メンバー同士の交流',
      description: '同じ志を持つエンジニアたちと知識を交換し、互いに成長できる活気あるコミュニティです。',
      color: 'text-accent-500',
      bgColor: 'bg-accent-500/10',
    },
    {
      icon: Zap,
      title: 'Akira-papaの知見を直接学べる',
      description: 'AI技術の第一人者であるAkira-papaから直接、実践的な知見やノウハウを学べます。',
      color: 'text-primary-500',
      bgColor: 'bg-primary-500/10',
    },
    {
      icon: BookOpen,
      title: '週次のAI技術共有会',
      description: '毎週最新のAI技術動向についてディスカッションし、知識を深めるオンラインミーティング。',
      color: 'text-accent-500',
      bgColor: 'bg-accent-500/10',
    },
    {
      icon: Code,
      title: '実践的なプロジェクト共同開発',
      description: '実際のAIプロジェクトをチームで開発し、実践的なスキルを身につける機会を提供。',
      color: 'text-primary-500',
      bgColor: 'bg-primary-500/10',
    },
    {
      icon: Trophy,
      title: '専門家とのネットワーキング',
      description: 'AI業界の専門家や企業との交流イベントを通じて、キャリアアップの機会を創出。',
      color: 'text-accent-500',
      bgColor: 'bg-accent-500/10',
    },
  ];

  return (
    <section id="features" className="py-20 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-primary-900/10" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
            コミュニティの
            <span className="text-accent-400">特徴</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            RIDE ON AIコミュニティでは、最新のAI技術を学び、実践し、仲間と共に成長することができます。
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
            >
              <Card className="h-full">
                <CardContent>
                  <div className={`w-16 h-16 ${feature.bgColor} rounded-full flex items-center justify-center mb-6`}>
                    <feature.icon className={`h-8 w-8 ${feature.color}`} />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-4">
                    {feature.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
