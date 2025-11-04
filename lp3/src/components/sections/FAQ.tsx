import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { Card, CardContent } from '../ui/Card';

interface FAQItem {
  question: string;
  answer: string;
}

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs: FAQItem[] = [
    {
      question: 'どのような方が参加していますか？',
      answer: 'AI技術に興味のあるエンジニア、研究者、学生など、様々なバックグラウンドを持つ方が参加しています。初心者から上級者まで、全ての方が歓迎です。',
    },
    {
      question: '参加にはどのようなスキルが必要ですか？',
      answer: '基本的なプログラミング知識があれば十分です。AIに関する専門知識は不要で、学習意欲のある方であれば誰でも参加できます。',
    },
    {
      question: 'オンラインでの活動はどのように行われますか？',
      answer: 'Discordを中心としたコミュニケーションと、Zoomでの週次ミーティングを基本としています。24時間いつでも質問や議論ができる環境を提供しています。',
    },
    {
      question: 'メンタリングはどのような形式ですか？',
      answer: 'プレミアムプランの方は、月1回の個人メンタリングを受けることができます。キャリア相談、技術的な問題解決、学習計画の立案など、幅広くサポートします。',
    },
    {
      question: 'いつでも参加できますか？',
      answer: 'はい、随時参加を受け付けています。ただし、プロジェクトのタイミングによっては、次回の募集までお待ちいただく場合があります。',
    },
    {
      question: '解約はできますか？',
      answer: 'はず、いつでも解約できます。解約は翌月から適用され、日割り返金などは行っておりませんが、途中解約にペナルティはありません。',
    },
    {
      question: '企業での導入事例はありますか？',
      answer: 'はい、複数の企業様で導入実績があります。従業員のスキルアップや、AI導入コンサルティングとしてご利用いただいています。詳細はお問い合わせください。',
    },
    {
      question: '他のコミュニティとの違いは何ですか？',
      answer: 'Akira-papaをはじめとする専門家からの直接指導、実践的なプロジェクト経験、そして質の高いメンバー同士の交流が最大の特徴です。単なる情報共有ではなく、実践的なスキルアップを重視しています。',
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-slate-900/50" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="w-16 h-16 bg-accent-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <HelpCircle className="h-8 w-8 text-accent-500" />
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
            よくある質問
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            RIDE ON AIコミュニティについて、よくいただく質問にお答えします。
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="mb-4"
            >
              <Card>
                <CardContent className="p-0">
                  <button
                    className="w-full text-left p-6 focus:outline-none focus:ring-2 focus:ring-accent-500 rounded-xl"
                    onClick={() => toggleFAQ(index)}
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-semibold text-white pr-4">
                        {faq.question}
                      </h3>
                      <motion.div
                        animate={{ rotate: openIndex === index ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <ChevronDown className="h-5 w-5 text-accent-500 flex-shrink-0" />
                      </motion.div>
                    </div>
                  </button>
                  
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{
                      height: openIndex === index ? 'auto' : 0,
                      opacity: openIndex === index ? 1 : 0,
                    }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6">
                      <p className="text-gray-300 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </motion.div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
        >
          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-8 max-w-2xl mx-auto">
            <h3 className="text-xl font-bold text-white mb-4">
              その他ご質問はありますか？
            </h3>
            <p className="text-gray-300 mb-6">
              お問い合わせフォームから、いつでもご質問ください。
              担当者より丁寧にご回答させていただきます。
            </p>
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-6 py-3 bg-accent-600 text-white font-medium rounded-lg hover:bg-accent-700 transition-colors"
            >
              お問い合わせ
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
