import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Code, Zap, Target, Award, Rocket } from 'lucide-react';
import Card from './Card';
import Section from './Section';

const CurriculumSection: React.FC = () => {
  const curriculum = [
    {
      icon: <BookOpen size={24} className="text-primary-600" />,
      title: '基礎編',
      duration: '4週間',
      topics: [
        'プログラミング基礎',
        'Web開発の基本',
        'Git・GitHubの使い方',
        'AIツール入門'
      ],
      skills: 'HTML/CSS, JavaScript, React基礎'
    },
    {
      icon: <Code size={24} className="text-primary-600" />,
      title: '実践編',
      duration: '6週間',
      topics: [
        'React・TypeScript',
        'API開発',
        'データベース設計',
        'Cursor活用術'
      ],
      skills: 'React, TypeScript, Node.js, MongoDB'
    },
    {
      icon: <Zap size={24} className="text-primary-600" />,
      title: 'AI活用編',
      duration: '4週間',
      topics: [
        'Claude API連携',
        'AIアシスト開発',
        '自動テスト生成',
        'コード最適化'
      ],
      skills: 'AI API, 自動化, パフォーマンス最適化'
    },
    {
      icon: <Target size={24} className="text-primary-600" />,
      title: 'プロジェクト編',
      duration: '6週間',
      topics: [
        'チーム開発',
        '実務シミュレーション',
        'ポートフォリオ作成',
        '就職対策'
      ],
      skills: 'チーム開発, プロジェクト管理, 就職活動'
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
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 }
  };

  return (
    <Section id="curriculum" background="gray">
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
          実践的カリキュラム
        </motion.h2>
        <motion.p 
          variants={itemVariants}
          className="text-xl text-secondary-600 max-w-3xl mx-auto"
        >
          20週間で初心者からAI開発のプロへ。
          現場で即戦力となるスキルを体系的に学習します。
        </motion.p>
      </motion.div>

      <motion.div
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={containerVariants}
        className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16"
      >
        {curriculum.map((course, index) => (
          <motion.div key={index} variants={itemVariants}>
            <Card hover={true} className="h-full">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                    {course.icon}
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-xl font-semibold text-secondary-900">
                      {course.title}
                    </h3>
                    <span className="bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm font-semibold">
                      {course.duration}
                    </span>
                  </div>
                  
                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-secondary-700 mb-2">学習内容</h4>
                    <ul className="space-y-1">
                      {course.topics.map((topic, topicIndex) => (
                        <li key={topicIndex} className="text-sm text-secondary-600 flex items-center">
                          <div className="w-1.5 h-1.5 bg-primary-400 rounded-full mr-2"></div>
                          {topic}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="text-sm font-semibold text-secondary-700 mb-2">習得スキル</h4>
                    <p className="text-sm text-secondary-600">{course.skills}</p>
                  </div>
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
        className="bg-white rounded-2xl p-8 lg:p-12 shadow-lg"
      >
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-4">
            <Award size={32} className="text-primary-600" />
          </div>
          <h3 className="text-2xl font-bold text-secondary-900 mb-4">
            修了後に身につく能力
          </h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="bg-primary-50 rounded-lg p-6 mb-4">
              <Rocket size={32} className="text-primary-600 mx-auto mb-2" />
              <h4 className="font-semibold text-secondary-900 mb-2">開発力</h4>
              <p className="text-sm text-secondary-600">
                AIツールを活用した高速開発スキル
              </p>
            </div>
          </div>
          
          <div className="text-center">
            <div className="bg-primary-50 rounded-lg p-6 mb-4">
              <Target size={32} className="text-primary-600 mx-auto mb-2" />
              <h4 className="font-semibold text-secondary-900 mb-2">問題解決力</h4>
              <p className="text-sm text-secondary-600">
                論理的思考と実践的解決能力
              </p>
            </div>
          </div>
          
          <div className="text-center">
            <div className="bg-primary-50 rounded-lg p-6 mb-4">
              <Code size={32} className="text-primary-600 mx-auto mb-2" />
              <h4 className="font-semibold text-secondary-900 mb-2">技術力</h4>
              <p className="text-sm text-secondary-600">
                最新技術を習得し続ける力
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </Section>
  );
};

export default CurriculumSection;
