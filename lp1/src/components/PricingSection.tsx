import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Star, Zap } from 'lucide-react';
import Card from './Card';
import Section from './Section';
import Button from './Button';

const PricingSection: React.FC = () => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');
  
  const plans = [
    {
      name: 'スタンダードプラン',
      description: '基礎からしっかり学びたい方へ',
      price: billingCycle === 'monthly' ? 98000 : 882000,
      originalPrice: billingCycle === 'monthly' ? null : 1176000,
      duration: billingCycle === 'monthly' ? '月額' : '年額',
      features: [
        '基礎編・実践編カリキュラム',
        '週2回のグループレッスン',
        'Slackでの質問対応',
        '教材・テンプレート提供',
        '修了証発行'
      ],
      notIncluded: [
        'AI活用編',
        'プロジェクト編',
        'マンツーマン指導',
        '就職サポート'
      ],
      popular: false,
      color: 'gray'
    },
    {
      name: 'プレミアムプラン',
      description: 'AI開発のプロを目指す方へ',
      price: billingCycle === 'monthly' ? 148000 : 1332000,
      originalPrice: billingCycle === 'monthly' ? null : 1776000,
      duration: billingCycle === 'monthly' ? '月額' : '年額',
      features: [
        '全カリキュラム（基礎〜プロジェクト編）',
        '週3回のグループレッスン',
        '月2回のマンツーマン指導',
        '24/7 Slack質問対応',
        '教材・テンプレート提供',
        '修了証発行',
        '就職サポート',
        'ポートフォリオレビュー'
      ],
      notIncluded: [],
      popular: true,
      color: 'primary'
    },
    {
      name: '企業研修プラン',
      description: '法人向けカスタマイズ研修',
      price: '要相談',
      originalPrice: null,
      duration: 'カスタマイズ',
      features: [
        '完全カスタマイズカリキュラム',
        '専属講師による指導',
        '社内プロジェクト対応',
        '研修効果測定',
        '継続的なフォローアップ',
        '認定制度の構築'
      ],
      notIncluded: [],
      popular: false,
      color: 'secondary'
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
    <Section id="pricing" background="gray">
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
          料金プラン
        </motion.h2>
        <motion.p 
          variants={itemVariants}
          className="text-xl text-secondary-600 max-w-3xl mx-auto mb-8"
        >
          ご自身の学習目標に合わせて、最適なプランをお選びください。
        </motion.p>

        {/* Billing Toggle */}
        <motion.div 
          variants={itemVariants}
          className="inline-flex items-center bg-white rounded-lg p-1 shadow-sm"
        >
          <button
            className={`px-6 py-2 rounded-md font-medium transition-all duration-200 ${
              billingCycle === 'monthly'
                ? 'bg-primary-600 text-white'
                : 'text-secondary-600 hover:text-secondary-900'
            }`}
            onClick={() => setBillingCycle('monthly')}
          >
            月額払い
          </button>
          <button
            className={`px-6 py-2 rounded-md font-medium transition-all duration-200 ${
              billingCycle === 'yearly'
                ? 'bg-primary-600 text-white'
                : 'text-secondary-600 hover:text-secondary-900'
            }`}
            onClick={() => setBillingCycle('yearly')}
          >
            年額払い
            <span className="ml-2 text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">
              25%OFF
            </span>
          </button>
        </motion.div>
      </motion.div>

      <motion.div
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={containerVariants}
        className="grid grid-cols-1 lg:grid-cols-3 gap-8"
      >
        {plans.map((plan, index) => (
          <motion.div key={index} variants={itemVariants} className="relative">
            {plan.popular && (
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                <div className="bg-primary-600 text-white px-4 py-1 rounded-full text-sm font-semibold flex items-center">
                  <Star size={16} className="mr-1" />
                  人気プラン
                </div>
              </div>
            )}
            
            <Card 
              hover={true} 
              className={`h-full relative ${
                plan.popular ? 'border-2 border-primary-600 shadow-xl' : ''
              }`}
            >
              <div className="text-center mb-8">
                <h3 className="text-xl font-semibold text-secondary-900 mb-2">
                  {plan.name}
                </h3>
                <p className="text-secondary-600 mb-6">
                  {plan.description}
                </p>
                
                <div className="mb-6">
                  {typeof plan.price === 'number' ? (
                    <div>
                      <div className="flex items-baseline justify-center">
                        <span className="text-4xl font-bold text-secondary-900">
                          ¥{plan.price.toLocaleString()}
                        </span>
                        <span className="text-secondary-600 ml-2">
                          /{plan.duration}
                        </span>
                      </div>
                      {plan.originalPrice && (
                        <div className="text-sm text-secondary-500 line-through mt-1">
                          ¥{plan.originalPrice.toLocaleString()}/{plan.duration}
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="text-2xl font-bold text-secondary-900">
                      {plan.price}
                    </div>
                  )}
                </div>
              </div>

              <div className="space-y-3 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-start">
                    <CheckCircle size={16} className="text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-secondary-700">{feature}</span>
                  </div>
                ))}
                {plan.notIncluded.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-start opacity-50">
                    <div className="w-4 h-4 border border-secondary-400 rounded-full mr-2 mt-0.5 flex-shrink-0"></div>
                    <span className="text-sm text-secondary-500 line-through">{feature}</span>
                  </div>
                ))}
              </div>

              <Button 
                size="lg" 
                className={`w-full ${
                  plan.popular 
                    ? 'bg-primary-600 hover:bg-primary-700' 
                    : plan.color === 'gray'
                    ? 'bg-secondary-600 hover:bg-secondary-700'
                    : 'bg-secondary-900 hover:bg-secondary-800'
                }`}
                href="#contact"
              >
                {plan.name === '企業研修プラン' ? 'お問い合わせ' : '無料相談を予約'}
              </Button>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mt-16 text-center"
      >
        <div className="bg-white rounded-2xl p-8 shadow-lg max-w-4xl mx-auto">
          <div className="flex items-center justify-center mb-4">
            <Zap size={24} className="text-yellow-500 mr-2" />
            <h3 className="text-xl font-semibold text-secondary-900">
              30日間満足保証
            </h3>
          </div>
          <p className="text-secondary-600 mb-6">
            ご入会後30日間であれば、理由を問わず全額返金保証付き。
            ご安心して始めてください。
          </p>
          <Button variant="outline" href="#guarantee">
            保証制度の詳細を見る
          </Button>
        </div>
      </motion.div>
    </Section>
  );
};

export default PricingSection;
