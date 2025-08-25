'use client';
import React, { useState } from 'react';
import { useChat } from '@/hooks/useChat';
import MessageBubble from './MessageBubble';
import s from './Chat.module.scss';

export default function Chat() {
  const { ready, messages, send, pending } = useChat();

  const [input, setInput] = useState('');

  return (
    <div className={s.wrapper}>
      <div className={s.board}>
        {messages.map((m, i) => <MessageBubble key={i} m={m} />)}
        {!ready && <div className={s.status}>Init model</div>}
        {pending && <div className={s.status}>Answer generation…</div>}
      </div>

      <form
        className={s.toolbar}
        onSubmit={(e) => { e.preventDefault(); if (input.trim()) { send(input); setInput(''); } }}
      >
        <input
          className={s.input}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask me..."
        />
        <button className={s.button} disabled={!ready || !input.trim() || pending}>Send</button>
      </form>
    </div>
  );
}
