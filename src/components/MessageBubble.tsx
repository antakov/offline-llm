import React from 'react';
import type { ChatMessage } from '@/types/chat';
import s from './MessageBubble.module.scss';

export default function MessageBubble({ m }: { m: ChatMessage }) {
  const cls = [s.bubble, m.role === 'user' ? s.user : s.assistant].join(' ');
  return <div className={cls}>{m.content}</div>;
}
