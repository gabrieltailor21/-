import React, { useState } from 'react';
import { Send, Sparkles, Copy } from 'lucide-react';
import { REPLY_STYLES } from '../constants';
import { generateReplies } from '../services/geminiService';

const ReplyAssistant: React.FC = () => {
  const [incomingMessage, setIncomingMessage] = useState('');
  const [selectedStyle, setSelectedStyle] = useState(REPLY_STYLES[0].id);
  const [results, setResults] = useState<string[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async () => {
    if (!incomingMessage.trim()) return;
    
    setIsGenerating(true);
    setResults([]);
    const styleObj = REPLY_STYLES.find(s => s.id === selectedStyle);
    const suggestions = await generateReplies(incomingMessage, styleObj?.description || 'casual');
    setResults(suggestions);
    setIsGenerating(false);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert("已复制！");
  };

  return (
    <div className="p-4 pb-24 animate-fade-in flex flex-col h-[calc(100vh-4rem)]">
      <header className="mb-6 flex-shrink-0">
        <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-orange-400">
          聊天急救包
        </h2>
        <p className="text-slate-400 text-sm mt-1">对方发了啥？让我来帮你回</p>
      </header>

      <div className="flex-shrink-0 space-y-4">
        <div className="bg-dark-surface border border-slate-700 rounded-2xl p-4 shadow-sm">
          <label className="block text-xs font-medium text-slate-400 mb-2 uppercase tracking-wider">
            她/他说：
          </label>
          <textarea
            value={incomingMessage}
            onChange={(e) => setIncomingMessage(e.target.value)}
            placeholder="把对方发的消息粘贴在这里..."
            className="w-full bg-transparent text-white placeholder-slate-600 resize-none focus:outline-none text-lg min-h-[80px]"
            rows={3}
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-400 mb-3 uppercase tracking-wider">
            回复风格：
          </label>
          <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
            {REPLY_STYLES.map((style) => (
              <button
                key={style.id}
                onClick={() => setSelectedStyle(style.id)}
                className={`flex-shrink-0 px-4 py-2 rounded-full border text-sm font-medium transition-all whitespace-nowrap ${
                  selectedStyle === style.id
                    ? 'bg-primary-600 border-primary-500 text-white shadow-lg shadow-primary-900/50'
                    : 'bg-dark-surface border-slate-700 text-slate-400 hover:border-slate-600'
                }`}
              >
                <span className="mr-1">{style.emoji}</span> {style.name}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={handleGenerate}
          disabled={!incomingMessage.trim() || isGenerating}
          className={`w-full py-3.5 rounded-xl font-bold text-white flex items-center justify-center gap-2 transition-all shadow-lg ${
            !incomingMessage.trim() || isGenerating
              ? 'bg-slate-700 cursor-not-allowed text-slate-400'
              : 'bg-gradient-to-r from-primary-600 to-orange-600 hover:from-primary-500 hover:to-orange-500 active:scale-95 shadow-primary-900/30'
          }`}
        >
          {isGenerating ? (
            <>
              <Sparkles className="animate-spin" size={20} />
              正在思考...
            </>
          ) : (
            <>
              <Send size={20} />
              生成回复
            </>
          )}
        </button>
      </div>

      <div className="flex-1 overflow-y-auto mt-6 space-y-4 no-scrollbar">
        {results.length > 0 && (
          <div className="animate-slide-up space-y-3 pb-4">
             <label className="block text-xs font-medium text-slate-400 mb-2 uppercase tracking-wider text-center">
                建议回复
            </label>
            {results.map((reply, idx) => (
              <div
                key={idx}
                onClick={() => copyToClipboard(reply)}
                className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700/50 p-4 rounded-2xl relative group active:scale-[0.98] transition-transform"
              >
                <p className="text-slate-100 leading-relaxed pr-6">{reply}</p>
                <div className="absolute right-3 bottom-3 opacity-50 group-hover:opacity-100 transition-opacity">
                    <Copy size={16} className="text-primary-400" />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ReplyAssistant;