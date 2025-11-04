import React from 'react';
import { motion } from 'framer-motion';
import { User, Github, Twitter, Linkedin } from 'lucide-react';
import { Card, CardContent } from '../ui/Card';

export const Members: React.FC = () => {
  const members = [
    {
      name: 'Akira-papa',
      role: 'コミュニティリーダー / AI技術専門家',
      description: 'AI技術の第一人者。20年以上のIT業界経験を持ち、最新AI技術の研究と実践をリード。',
      avatar: '👨‍💻',
      skills: ['AI開発', '機械学習', '技術戦略', 'メンタリング'],
      social: {
        twitter: '#',
        github: '#',
        linkedin: '#',
      },
    },
    {
      name: '田中 太郎',
      role: 'シニアAIエンジニア',
      description: '自然言語処理と生成AIの専門家。GPTやClaudeを活用したアプリケーション開発を担当。',
      avatar: '👨‍🔬',
      skills: ['NLP', '生成AI', 'Python', 'TensorFlow'],
      social: {
        twitter: '#',
        github: '#',
        linkedin: '#',
      },
    },
    {
      name: '佐藤 花子',
      role: 'AIリサーチャー',
      description: 'コンピュータービジョンと画像生成AIの研究者。最新の論文調査と実装をリード。',
      avatar: '👩‍🔬',
      skills: ['コンピュータービジョン', 'Stable Diffusion', 'PyTorch', '論文調査'],
      social: {
        twitter: '#',
        github: '#',
        linkedin: '#',
      },
    },
  ];

  return (
    <section id="members" className="py-20 relative">
      <div className="absolute inset-0 bg-gradient-to-t from-accent-900/10 to-transparent" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
            メンバー紹介
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            RIDE ON AIコミュニティを支える専門家たちをご紹介します。
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {members.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
            >
              <Card className="h-full">
                <CardContent className="text-center">
                  <div className="text-6xl mb-6">{member.avatar}</div>
                  <h3 className="text-xl font-bold text-white mb-2">
                    {member.name}
                  </h3>
                  <p className="text-accent-400 font-medium mb-4">
                    {member.role}
                  </p>
                  <p className="text-gray-400 mb-6 leading-relaxed">
                    {member.description}
                  </p>
                  
                  <div className="mb-6">
                    <div className="flex flex-wrap gap-2 justify-center">
                      {member.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1 bg-primary-500/20 text-primary-400 rounded-full text-sm"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex justify-center space-x-4">
                    <motion.a
                      href={member.social.twitter}
                      className="text-gray-400 hover:text-accent-500 transition-colors"
                      whileHover={{ scale: 1.2 }}
                    >
                      <Twitter className="h-5 w-5" />
                    </motion.a>
                    <motion.a
                      href={member.social.github}
                      className="text-gray-400 hover:text-accent-500 transition-colors"
                      whileHover={{ scale: 1.2 }}
                    >
                      <Github className="h-5 w-5" />
                    </motion.a>
                    <motion.a
                      href={member.social.linkedin}
                      className="text-gray-400 hover:text-accent-500 transition-colors"
                      whileHover={{ scale: 1.2 }}
                    >
                      <Linkedin className="h-5 w-5" />
                    </motion.a>
                  </div>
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
          <div className="inline-flex items-center space-x-2 bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-full px-6 py-3">
            <User className="h-5 w-5 text-accent-500" />
            <span className="text-gray-300">
              さらに <span className="text-accent-400 font-bold">50+</span> 名のメンバーが参加中
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
