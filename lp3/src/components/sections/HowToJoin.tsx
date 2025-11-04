import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, CreditCard, Users, Mail, MessageSquare } from 'lucide-react';
import { Card, CardContent } from '../ui/Card';
import { Button } from '../ui/Button';

export const HowToJoin: React.FC = () => {
  const steps = [
    {
      number: '1',
      title: '参加条件の確認',
      description: 'AI技術に興味があり、学習意欲のあるエンジニアであれば誰でも参加できます。',
      icon: Users,
    },
    {
      number: '2',
      title: 'お問い合わせフォームから連絡',
      description: '下記のフォームからご連絡ください。担当者より詳細をご案内します。',
      icon: Mail,
    },
    {
      number: '3',
      title: 'オンライン面談',
      description: 'コミュニティの説明や、あなたの学習目標についてお話しさせてください。',
      icon: MessageSquare,
    },
    {
      number: '4',
      title: '参加手続き',
      description: '料金プランを選択し、参加手続きを完了させてください。',
      icon: CreditCard,
    },
  ];

  const plans = [
    {
      name: 'ベーシックプラン',
      price: '無料',
      period: '',
      features: [
        '週次のAI技術共有会への参加',
        '基本的なリソースへのアクセス',
        'コミュニティチャットへの参加',
        '月1回の質問対応',
      ],
      highlighted: false,
    },
    {
      name: 'プレミアムプラン',
      price: '¥9,800',
      period: '/月',
      features: [
        '週次のAI技術共有会への参加',
        '全てのリソースへのアクセス',
        'コミュニティチャットへの参加',
        '無制限の質問対応',
        '月1回の個人メンタリング',
        '実践プロジェクトへの参加',
      ],
      highlighted: true,
    },
    {
      name: '企業プラン',
      price: 'お問い合わせ',
      period: '',
      features: [
        'チームでの参加',
        'カスタマイズされた研修プラン',
        '専属メンターの配置',
        '企業特化型プロジェクト',
        '進捗管理ダッシュボード',
        '社内限定ワークショップ',
      ],
      highlighted: false,
    },
  ];

  return (
    <section id="how-to-join" className="py-20 bg-slate-900/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
            参加方法
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            4つの簡単なステップで、RIDE ON AIコミュニティに参加できます。
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
            >
              <Card className="h-full text-center">
                <CardContent>
                  <div className="w-12 h-12 bg-accent-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-accent-400 font-bold text-lg">{step.number}</span>
                  </div>
                  <step.icon className="h-8 w-8 text-primary-500 mx-auto mb-4" />
                  <h3 className="text-lg font-bold text-white mb-3">
                    {step.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl md:text-3xl font-bold text-white text-center mb-12">
            料金プラン
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
              >
                <Card className={`h-full ${plan.highlighted ? 'border-accent-500' : ''}`}>
                  <CardContent className="text-center">
                    {plan.highlighted && (
                      <div className="inline-block px-3 py-1 bg-accent-500/20 text-accent-400 rounded-full text-sm mb-4">
                        おすすめ
                      </div>
                    )}
                    <h3 className="text-xl font-bold text-white mb-2">
                      {plan.name}
                    </h3>
                    <div className="mb-6">
                      <span className="text-3xl font-bold text-accent-400">{plan.price}</span>
                      <span className="text-gray-400">{plan.period}</span>
                    </div>
                    <ul className="space-y-3 mb-8">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-start text-left">
                          <CheckCircle className="h-5 w-5 text-accent-500 mr-2 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-300 text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Button
                      variant={plan.highlighted ? 'accent' : 'secondary'}
                      size="sm"
                      className="w-full"
                    >
                      {plan.name === '企業プラン' ? 'お問い合わせ' : 'このプランで参加'}
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
        >
          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">
              まずは無料で体験してみませんか？
            </h3>
            <p className="text-gray-300 mb-6">
              ベーシックプランでコミュニティの雰囲気を体験し、
              あなたに合った学習方法を見つけましょう。
            </p>
            <Button variant="accent" size="lg">
              無料で始める
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
