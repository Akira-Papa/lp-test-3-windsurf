import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Mail, Twitter, Github } from 'lucide-react';
import { Button } from '../ui/Button';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 border-t border-slate-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <motion.div
            className="col-span-1 md:col-span-2"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center space-x-2 mb-4">
              <Zap className="h-8 w-8 text-accent-500" />
              <span className="text-xl font-bold text-white">RIDE ON AI</span>
            </div>
            <p className="text-gray-400 mb-6">
              最新AI技術を共に学ぶコミュニティで、Akira-papaと共にAIの最前線を探求しましょう。
            </p>
            <div className="flex space-x-4">
              <motion.a
                href="#"
                className="text-gray-400 hover:text-accent-500 transition-colors"
                whileHover={{ scale: 1.2 }}
              >
                <Twitter className="h-5 w-5" />
              </motion.a>
              <motion.a
                href="#"
                className="text-gray-400 hover:text-accent-500 transition-colors"
                whileHover={{ scale: 1.2 }}
              >
                <Github className="h-5 w-5" />
              </motion.a>
              <motion.a
                href="#"
                className="text-gray-400 hover:text-accent-500 transition-colors"
                whileHover={{ scale: 1.2 }}
              >
                <Mail className="h-5 w-5" />
              </motion.a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h3 className="text-white font-semibold mb-4">コミュニティ</h3>
            <ul className="space-y-2">
              <li><a href="#features" className="text-gray-400 hover:text-white transition-colors">特徴</a></li>
              <li><a href="#benefits" className="text-gray-400 hover:text-white transition-colors">メリット</a></li>
              <li><a href="#members" className="text-gray-400 hover:text-white transition-colors">メンバー</a></li>
              <li><a href="#how-to-join" className="text-gray-400 hover:text-white transition-colors">参加方法</a></li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-white font-semibold mb-4">参加する</h3>
            <p className="text-gray-400 mb-4">
              今すぐコミュニティに参加して、AI技術の最前線を学びましょう。
            </p>
            <Button variant="accent" size="sm" className="w-full">
              参加する
            </Button>
          </motion.div>
        </div>

        <motion.div
          className="border-t border-slate-800 mt-8 pt-8 text-center text-gray-400"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <p>&copy; 2024 RIDE ON AI. All rights reserved.</p>
        </motion.div>
      </div>
    </footer>
  );
};
