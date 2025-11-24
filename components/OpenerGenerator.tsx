import React, { useState } from 'react';
import { Copy, RefreshCw, Wand2 } from 'lucide-react';
import { OPENER_CATEGORIES } from '../constants';
import { generateOpeners } from '../services/geminiService';
import { OpenerCategory } from '../types';

const OpenerGenerator: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<OpenerCategory | null>(null);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const handleCategorySelect = async (category: OpenerCategory) => {
    setSelectedCategory(category);
    setLoading(true);
    setSuggestions([]);
    const results = await generateOpeners(category.prompt);
    setSuggestions(results);
    setLoading(false);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    // Could add a toast notification here
    alert("已复制到剪贴板！");
  };

  return (
    <div className="p-4 pb-24 space-y-6 animate-fade-in">
      <header className="mb-6">
        <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-purple-400">
          话题灵感库
        </h2>
        <p className="text-slate-400 text-sm mt-1">不知道说什么？选个话题，马上开聊</p>
      </header>

      {!selectedCategory ? (
        <div className="grid grid-cols-2 gap-4">
          {OPENER_CATEGORIES.map((category) => (
            <button
              key={category.id}
              onClick={() => handleCategorySelect(category)}
              className={`${category.color} bg-opacity-10 hover:bg-opacity-20 border border-white/5 p-4 rounded-2xl flex flex-col items-center justify-center gap-3 transition-all active:scale-95 aspect-square`}
            >
              <span className="text-4xl filter drop-shadow-lg">{category.emoji}</span>
              <span className="font-semibold text-slate-100">{category.name}</span>
            </button>
          ))}
        </div>
      ) : (
        <div className="space-y-6 animate-slide-up">
          <div className="flex items-center justify-between">
            <button 
              onClick={() => setSelectedCategory(null)}
              className="text-sm text-slate-400 hover:text-white flex items-center gap-1"
            >
              ← 返回分类
            </button>
            <div className={`px-3 py-1 rounded-full text-xs font-bold bg-opacity-20 ${selectedCategory.color.replace('bg-', 'text-')} ${selectedCategory.color}`}>
              {selectedCategory.emoji} {selectedCategory.name}
            </div>
          </div>

          {loading ? (
            <div className="flex flex-col items-center justify-center py-12 space-y-4">
              <Wand2 className="animate-spin text-primary-500" size={48} />
              <p className="text-slate-400 animate-pulse">正在施展魔法...</p>
            </div>
          ) : (
            <div className="space-y-4">
              {suggestions.map((text, index) => (
                <div 
                  key={index} 
                  className="bg-dark-surface border border-slate-700 rounded-xl p-4 relative group active:bg-slate-700 transition-colors"
                  onClick={() => copyToClipboard(text)}
                >
                  <p className="text-slate-200 pr-8 leading-relaxed">{text}</p>
                  <button 
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-primary-400 p-2"
                    onClick={(e) => {
                      e.stopPropagation();
                      copyToClipboard(text);
                    }}
                  >
                    <Copy size={18} />
                  </button>
                </div>
              ))}
              
              <button 
                onClick={() => handleCategorySelect(selectedCategory)}
                className="w-full py-3 mt-4 rounded-xl bg-primary-600 hover:bg-primary-500 text-white font-medium flex items-center justify-center gap-2 transition-all active:scale-95 shadow-lg shadow-primary-900/20"
              >
                <RefreshCw size={18} />
                换一批
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default OpenerGenerator;