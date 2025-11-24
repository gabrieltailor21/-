import { OpenerCategory, ReplyStyle } from './types';

export const OPENER_CATEGORIES: OpenerCategory[] = [
  { id: 'funny', name: '幽默风趣', emoji: '😂', prompt: 'humorous and witty conversation starters', color: 'bg-yellow-500' },
  { id: 'sincere', name: '真诚走心', emoji: '❤️', prompt: 'sincere and heartwarming conversation starters', color: 'bg-red-500' },
  { id: 'curious', name: '好奇提问', emoji: '🤔', prompt: 'intriguing questions to get to know someone', color: 'bg-blue-500' },
  { id: 'bold', name: '直接大胆', emoji: '🦁', prompt: 'confident and bold flirtatious lines', color: 'bg-purple-500' },
  { id: 'foodie', name: '美食话题', emoji: '🍜', prompt: 'conversation starters about food and dining', color: 'bg-orange-500' },
  { id: 'travel', name: '旅行达人', emoji: '✈️', prompt: 'conversation starters about travel and adventure', color: 'bg-sky-500' },
];

export const REPLY_STYLES: ReplyStyle[] = [
  { id: 'witty', name: '机智幽默', emoji: '✨', description: '用幽默化解尴尬，展现有趣灵魂' },
  { id: 'gentle', name: '温柔体贴', emoji: '🌿', description: '展现细腻心思，给予情绪价值' },
  { id: 'cool', name: '高冷神秘', emoji: '🕶️', description: '保持适当距离，增加吸引力' },
  { id: 'flirty', name: '暧昧推拉', emoji: '😏', description: '制造暧昧气氛，升级关系' },
];
