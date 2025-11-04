import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Award, Target, Lightbulb, Rocket, Star } from 'lucide-react';
import { Card, CardContent } from '../ui/Card';

export const Benefits: React.FC = () => {
  const benefits = [
    {
      icon: TrendingUp,
      title: 'スキルアップの加速',
      description: '最新AI技術を早期に学ぶことで、キャリアの競争力を大幅に向上させることができます。',
      stat: '2倍',
      statLabel: '成長速度',
    },
    {
      icon: Award,
      title: '実践的な経験',
      description: '理論だけでなく、実際のプロジェクトを通じて実践的なスキルを身につけることができます。',
      stat: '10+',
      statLabel: '実践プロジェクト',
    },
    {
      icon: Target,
      title: '的確なフィードバック',
      description: '専門家からの的確なフィードバックで、学習の質を最大限に高めることができます。',
      stat: '24/7',
      statLabel: 'サポート体制',
    },
    {
      icon: Lightbulb,
      title: 'アイデアの創出',
      description: '多様なメンバーとの交流から、新しいアイデアや視点を得ることができます。',
      stat: '50+',
      statLabel: 'メンバー数',
    },
    {
      icon: Rocket,
      title: 'キャリア機会の拡大',
      description: 'AI業界でのネットワークを広げ、新しいキャリアの機会を見つけることができます。',
      stat: '3倍',
      statLabel: '機会増加',
    },
    {
      icon: Star,
      title: 'モチベーションの維持',
      description: '仲間と共に学ぶことで、継続的な学習モチベーションを維持することができます。',
      stat: '90%',
      statLabel: '継続率',
    },
  ];

  return (
    <section id="benefits" className="py-20 bg-slate-900/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
            参加するメリット
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            RIDE ON AIコミュニティに参加することで、あなたのAIエンジニアとしての成長を加速させることができます。
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
            >
              <Card className="h-full text-center">
                <CardContent>
                  <div className="w-20 h-20 bg-gradient-to-br from-primary-500/20 to-accent-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <benefit.icon className="h-10 w-10 text-accent-400" />
                  </div>
                  <div className="mb-4">
                    <span className="text-3xl font-bold text-accent-400">{benefit.stat}</span>
                    <span className="text-sm text-gray-400 block">{benefit.statLabel}</span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-4">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed">
                    {benefit.description}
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
