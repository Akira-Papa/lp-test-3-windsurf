import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';
import Card from './Card';
import Section from './Section';

const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  
  const faqs = [
    {
      question: 'プログラミング経験が全くないのですが、大丈夫ですか？',
      answer: 'はい、まったく問題ありません。当スクールでは初心者の方を対象にした基礎編から丁寧に指導します。プログラミングの基本からAI活用まで、段階的に学習できるカリキュラムをご用意しています。'
    },
    {
      question: 'どのくらいの時間を学習に割く必要がありますか？',
      answer: '目安として週10-15時間の学習時間をおすすめしています。レッスン時間（週2-3回）に加えて、自主学習や課題に取り組む時間が必要です。ご自身のペースで調整可能なので、仕事や学業との両立も可能です。'
    },
    {
      question: 'AIツールの使い方が分からないのですが、教えてもらえますか？',
      answer: 'はい、AIツールの使い方から丁寧に指導します。CursorやClaudeなどの最新ツールの基本的な操作から、実践的な活用方法まで、現役エンジニアが分かりやすく解説します。'
    },
    {
      question: '就職サポートはどのような内容ですか？',
      answer: '履歴書・職務経歴書の添削、面接対策、ポートフォリオ作成支援、企業紹介など、就職活動全般をサポートします。提携企業への推薦や、内定者との交流会も実施しています。'
    },
    {
      question: '支払い方法はどのようなものがありますか？',
      answer: 'クレジットカード、銀行振込、分割払いに対応しています。月額払いと年額払い（25%割引）が選択可能です。詳細はお問い合わせください。'
    },
    {
      question: '途中で解約することは可能ですか？',
      answer: 'はい、可能です。ご入会後30日間は全額返金保証付きです。それ以降の解約については、規約に基づき対応いたします。お気軽にご相談ください。'
    },
    {
      question: '質問はどのように行えばよいですか？',
      answer: 'Slackコミュニティでの質問が基本ですが、マンツーマン指導ではZoomでの個別相談も可能です。講師陣が24時間以内に回答する体制を整えています。'
    },
    {
      question: '修了後もサポートは受けられますか？',
      answer: 'はずみ、修了生向けのコミュニティに参加いただけます。継続的な技術サポートやキャリア相談、最新情報の共有など、卒業後も長期的にサポートします。'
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

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <Section id="faq" background="white">
      <motion.div
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={containerVariants}
        className="text-center mb-16"
      >
        <motion.div variants={itemVariants} className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-6">
          <HelpCircle size={32} className="text-primary-600" />
        </motion.div>
        <motion.h2 
          variants={itemVariants}
          className="text-3xl lg:text-4xl font-bold text-secondary-900 mb-6"
        >
          よくある質問
        </motion.h2>
        <motion.p 
          variants={itemVariants}
          className="text-xl text-secondary-600 max-w-3xl mx-auto"
        >
          ご不明な点がございましたら、お気軽にお問い合わせください。
        </motion.p>
      </motion.div>

      <motion.div
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={containerVariants}
        className="max-w-3xl mx-auto"
      >
        {faqs.map((faq, index) => (
          <motion.div key={index} variants={itemVariants} className="mb-4">
            <Card className="overflow-hidden">
              <button
                className="w-full text-left p-6 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-inset"
                onClick={() => toggleFAQ(index)}
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-secondary-900 pr-4">
                    {faq.question}
                  </h3>
                  <div className="flex-shrink-0">
                    {openIndex === index ? (
                      <ChevronUp size={20} className="text-primary-600" />
                    ) : (
                      <ChevronDown size={20} className="text-secondary-400" />
                    )}
                  </div>
                </div>
              </button>
              
              {openIndex === index && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="px-6 pb-6"
                >
                  <p className="text-secondary-600 leading-relaxed">
                    {faq.answer}
                  </p>
                </motion.div>
              )}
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
        <div className="bg-primary-50 rounded-2xl p-8 max-w-2xl mx-auto">
          <h3 className="text-2xl font-bold text-secondary-900 mb-4">
            その他のご質問は？
          </h3>
          <p className="text-secondary-600 mb-6">
            カリキュラム、料金、サポートなど、
            気になることがございましたらお気軽にご相談ください。
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="tel:0123-456-789" 
              className="bg-primary-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors duration-200"
            >
              電話で相談する
            </a>
            <a 
              href="mailto:info@baib-coding.com" 
              className="bg-white text-primary-600 border-2 border-primary-600 px-6 py-3 rounded-lg font-semibold hover:bg-primary-50 transition-colors duration-200"
            >
              メールで問い合わせ
            </a>
          </div>
        </div>
      </motion.div>
    </Section>
  );
};

export default FAQSection;
