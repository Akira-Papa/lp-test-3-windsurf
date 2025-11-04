import React from 'react';
import { motion } from 'framer-motion';
import { User, Briefcase, Award, MessageCircle } from 'lucide-react';
import Card from './Card';
import Section from './Section';

const InstructorSection: React.FC = () => {
  const instructors = [
    {
      name: '田中 裕介',
      role: 'シニアエンジニア / 講師長',
      experience: '10年',
      avatar: '/api/placeholder/200/200',
      expertise: ['AI開発', 'React', 'システム設計'],
      message: 'AI時代の開発者を育てることが私の使命です。一緒に成長しましょう！',
      achievements: ['AI開発プロジェクト50件以上', '技術書著者', 'カンファレンス登壇者']
    },
    {
      name: '佐藤 美咲',
      role: 'フロントエンドエンジニア',
      experience: '8年',
      avatar: '/api/placeholder/200/200',
      expertise: ['React', 'UI/UX', 'パフォーマンス'],
      message: '分かりやすい指導を心がけています。どのような質問でも歓迎します！',
      achievements: ['Webデザイン賞受賞', 'UXコンサルタント', '技術ブログ運営']
    },
    {
      name: '鈴木 健太',
      role: 'AIエンジニア',
      experience: '6年',
      avatar: '/api/placeholder/200/200',
      expertise: ['機械学習', 'Python', 'MLOps'],
      message: 'AIの可能性を一緒に探っていきましょう。実践的な学習をサポートします。',
      achievements: ['AIスタートアップ創業', '特許取得', '研究論文発表']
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
    <Section id="instructors" background="white">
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
          現役エンジニアによる直接指導
        </motion.h2>
        <motion.p 
          variants={itemVariants}
          className="text-xl text-secondary-600 max-w-3xl mx-auto"
        >
          実務経験豊富なプロフェッショナルが、あなたの学習を全力でサポートします。
        </motion.p>
      </motion.div>

      <motion.div
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={containerVariants}
        className="grid grid-cols-1 lg:grid-cols-3 gap-8"
      >
        {instructors.map((instructor, index) => (
          <motion.div key={index} variants={itemVariants}>
            <Card hover={true} className="h-full">
              <div className="text-center">
                {/* Avatar Placeholder */}
                <div className="w-24 h-24 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <User size={40} className="text-white" />
                </div>
                
                <h3 className="text-xl font-semibold text-secondary-900 mb-1">
                  {instructor.name}
                </h3>
                <p className="text-primary-600 font-medium mb-2">
                  {instructor.role}
                </p>
                <div className="flex items-center justify-center text-sm text-secondary-500 mb-4">
                  <Briefcase size={14} className="mr-1" />
                  {instructor.experience}の実務経験
                </div>
                
                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-secondary-700 mb-2">専門分野</h4>
                  <div className="flex flex-wrap justify-center gap-2">
                    {instructor.expertise.map((skill, skillIndex) => (
                      <span 
                        key={skillIndex}
                        className="bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-xs font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="mb-4">
                  <div className="bg-secondary-50 rounded-lg p-3 mb-3">
                    <MessageCircle size={16} className="text-primary-600 mx-auto mb-2" />
                    <p className="text-sm text-secondary-600 italic">
                      "{instructor.message}"
                    </p>
                  </div>
                </div>
                
                <div>
                  <h4 className="text-sm font-semibold text-secondary-700 mb-2">主な実績</h4>
                  <ul className="space-y-1 text-left">
                    {instructor.achievements.map((achievement, achievementIndex) => (
                      <li key={achievementIndex} className="text-xs text-secondary-600 flex items-center">
                        <Award size={12} className="text-yellow-500 mr-1" />
                        {achievement}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mt-16 bg-primary-50 rounded-2xl p-8 text-center"
      >
        <h3 className="text-2xl font-bold text-secondary-900 mb-4">
          講師陣の強み
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div>
            <div className="text-3xl font-bold text-primary-600 mb-2">100+</div>
            <p className="text-sm text-secondary-600">指導経験</p>
          </div>
          <div>
            <div className="text-3xl font-bold text-primary-600 mb-2">24/7</div>
            <p className="text-sm text-secondary-600">質問対応</p>
          </div>
          <div>
            <div className="text-3xl font-bold text-primary-600 mb-2">98%</div>
            <p className="text-sm text-secondary-600">受講生満足度</p>
          </div>
        </div>
      </motion.div>
    </Section>
  );
};

export default InstructorSection;
