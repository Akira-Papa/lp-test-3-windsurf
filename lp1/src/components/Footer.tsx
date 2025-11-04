import React from 'react';
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-secondary-900 text-white">
      <div className="container">
        <div className="section-padding">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="col-span-1 md:col-span-2">
              <h3 className="text-2xl font-bold mb-4">Baib Coding School</h3>
              <p className="text-secondary-300 mb-6 max-w-md">
                AI開発の未来を切り拓く、実践的コーディングスクール。
                CursorやClaudeを活用した最新の開発手法を学びましょう。
              </p>
              <div className="flex space-x-4">
                <a href="#" className="text-secondary-400 hover:text-white transition-colors">
                  <Facebook size={20} />
                </a>
                <a href="#" className="text-secondary-400 hover:text-white transition-colors">
                  <Twitter size={20} />
                </a>
                <a href="#" className="text-secondary-400 hover:text-white transition-colors">
                  <Linkedin size={20} />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-semibold mb-4">クイックリンク</h4>
              <ul className="space-y-2">
                <li>
                  <a href="#curriculum" className="text-secondary-300 hover:text-white transition-colors">
                    カリキュラム
                  </a>
                </li>
                <li>
                  <a href="#instructors" className="text-secondary-300 hover:text-white transition-colors">
                    講師紹介
                  </a>
                </li>
                <li>
                  <a href="#pricing" className="text-secondary-300 hover:text-white transition-colors">
                    料金プラン
                  </a>
                </li>
                <li>
                  <a href="#faq" className="text-secondary-300 hover:text-white transition-colors">
                    よくある質問
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-lg font-semibold mb-4">お問い合わせ</h4>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Mail size={18} className="text-primary-400" />
                  <span className="text-secondary-300">info@baib-coding.com</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone size={18} className="text-primary-400" />
                  <span className="text-secondary-300">0123-456-789</span>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin size={18} className="text-primary-400" />
                  <span className="text-secondary-300">東京都渋谷区1-2-3</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-secondary-800 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-secondary-400 text-sm mb-4 md:mb-0">
              © 2024 Baib Coding School. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <a href="#" className="text-secondary-400 hover:text-white text-sm transition-colors">
                プライバシーポリシー
              </a>
              <a href="#" className="text-secondary-400 hover:text-white text-sm transition-colors">
                利用規約
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
