import React from 'react';
import { motion, Variants } from 'framer-motion';
import { ArrowRight, Calendar, MessageCircle, Award } from 'lucide-react';
import Section from './Section';
import Button from './Button';

const CTAFinalSection: React.FC = () => {
  const fadeInUp: Variants = {
    initial: { opacity: 0, y: 30 },
    animate: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  return (
    <Section id="contact" background="primary" padding="lg">
      <motion.div
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        className="text-center"
      >
        <motion.div variants={fadeInUp} className="mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white rounded-full mb-6">
            <Award size={40} className="text-primary-600" />
          </div>
          <h2 className="text-3xl lg:text-5xl font-bold text-secondary-900 mb-6">
            さあ、AI開発の未来へ
            <br />
            一歩踏み出しましょう
          </h2>
          <p className="text-xl text-secondary-700 max-w-3xl mx-auto mb-8">
            今すぐ無料相談を予約して、あなたのキャリアを加速させる第一歩を。
            専門スタッフが最適な学習プランをご提案します。
          </p>
        </motion.div>

        <motion.div variants={fadeInUp} className="mb-12">
          <div className="bg-white rounded-2xl p-8 shadow-xl max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-secondary-900 mb-6">
              無料相談の流れ
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Calendar size={24} className="text-primary-600" />
                </div>
                <h4 className="font-semibold text-secondary-900 mb-2">
                  ステップ1
                </h4>
                <p className="text-sm text-secondary-600">
                  予約フォームから
                  <br />
                  希望日時を選択
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MessageCircle size={24} className="text-primary-600" />
                </div>
                <h4 className="font-semibold text-secondary-900 mb-2">
                  ステップ2
                </h4>
                <p className="text-sm text-secondary-600">
                  専門スタッフと
                  <br />
                  45分間の相談
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <ArrowRight size={24} className="text-primary-600" />
                </div>
                <h4 className="font-semibold text-secondary-900 mb-2">
                  ステップ3
                </h4>
                <p className="text-sm text-secondary-600">
                  最適なプランを
                  <br />
                  ご提案
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div variants={fadeInUp} className="mb-8">
          <Button size="lg" className="bg-secondary-900 text-white hover:bg-secondary-800 px-8 py-4 text-lg">
            無料相談を予約する
            <ArrowRight size={24} className="ml-2" />
          </Button>
          <p className="text-sm text-secondary-600 mt-4">
            予約に費用はかかりません • キャンセルも自由 • 担当者からの営業はありません
          </p>
        </motion.div>

        <motion.div variants={fadeInUp} className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
          <div className="bg-white/80 backdrop-blur rounded-lg p-6">
            <div className="text-2xl font-bold text-primary-600 mb-2">500+</div>
            <p className="text-sm text-secondary-700">卒業生数</p>
          </div>
          <div className="bg-white/80 backdrop-blur rounded-lg p-6">
            <div className="text-2xl font-bold text-primary-600 mb-2">98%</div>
            <p className="text-sm text-secondary-700">満足度</p>
          </div>
          <div className="bg-white/80 backdrop-blur rounded-lg p-6">
            <div className="text-2xl font-bold text-primary-600 mb-2">24/7</div>
            <p className="text-sm text-secondary-700">サポート体制</p>
          </div>
        </motion.div>

        <motion.div variants={fadeInUp} className="mt-12">
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-8 text-secondary-700">
            <div className="flex items-center">
              <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
              <span className="text-sm">完全無料</span>
            </div>
            <div className="flex items-center">
              <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
              <span className="text-sm">即予約可能</span>
            </div>
            <div className="flex items-center">
              <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
              <span className="text-sm">無理な勧誘なし</span>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </Section>
  );
};

export default CTAFinalSection;
