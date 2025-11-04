import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Zap, Users, Award } from 'lucide-react';
import Button from './Button';

const HeroSection: React.FC = () => {
  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <section className="relative min-h-screen flex items-center bg-gradient-to-br from-primary-50 to-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-72 h-72 bg-primary-300 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-primary-400 rounded-full filter blur-3xl"></div>
      </div>

      <div className="container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial="initial"
            animate="animate"
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp}>
              <div className="inline-flex items-center bg-primary-100 text-primary-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
                <Zap size={16} className="mr-2" />
                AI開発でキャリアを加速
              </div>
            </motion.div>

            <motion.h1 
              variants={fadeInUp}
              className="text-4xl lg:text-6xl font-bold text-secondary-900 mb-6 leading-tight"
            >
              AIで開発速度
              <span className="text-primary-600">10倍</span>
              <br />
              実現する方法
            </motion.h1>

            <motion.p 
              variants={fadeInUp}
              className="text-xl text-secondary-600 mb-8 leading-relaxed"
            >
              CursorやClaudeを活用した実践的カリキュラムで、
              現役エンジニアが直接指導。初心者からAI開発のプロへ。
            </motion.p>

            <motion.div 
              variants={fadeInUp}
              className="flex flex-col sm:flex-row gap-4 mb-12"
            >
              <Button size="lg" href="#contact">
                無料相談を予約
                <ArrowRight size={20} className="ml-2" />
              </Button>
              <Button variant="secondary" size="lg" href="#curriculum">
                カリキュラムを見る
              </Button>
            </motion.div>

            <motion.div 
              variants={fadeInUp}
              className="flex items-center space-x-8"
            >
              <div className="flex items-center">
                <Users className="text-primary-600 mr-2" size={20} />
                <span className="text-sm text-secondary-600">
                  <span className="font-semibold text-secondary-900">500+</span> 卒業生
                </span>
              </div>
              <div className="flex items-center">
                <Award className="text-primary-600 mr-2" size={20} />
                <span className="text-sm text-secondary-600">
                  <span className="font-semibold text-secondary-900">98%</span> 満足度
                </span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Content - Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative bg-white rounded-2xl shadow-2xl p-8">
              <div className="aspect-video bg-gradient-to-br from-primary-100 to-primary-200 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <div className="bg-white rounded-full p-6 mb-4 inline-block">
                    <Zap size={48} className="text-primary-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-secondary-900 mb-2">
                    AI開発コース
                  </h3>
                  <p className="text-secondary-600">
                    今すぐ始める新しいキャリア
                  </p>
                </div>
              </div>
              
              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 bg-primary-600 text-white rounded-lg p-3 shadow-lg">
                <p className="text-sm font-semibold">AI活用</p>
              </div>
              <div className="absolute -bottom-4 -left-4 bg-secondary-900 text-white rounded-lg p-3 shadow-lg">
                <p className="text-sm font-semibold">実践的</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
