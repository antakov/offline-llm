'use client';
import { useEffect, useRef, useState } from 'react';
import { createEngine } from '@/lib/llmEngine';

export type Role = 'user' | 'assistant';
export type ChatMessage = { role: Role; content: string };

export function useChat(modelId?: string) {
  const engineRef = useRef<unknown>(null);
  const [ready, setReady] = useState(false);
  const [pending, setPending] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        engineRef.current = await createEngine(modelId);
        if (!cancelled) setReady(true);
      } catch (e) {
        console.error(e);
      }
    })();
    return () => { cancelled = true; };
  }, [modelId]);

  const send = async (content: string) => {
    if (!engineRef.current || !content.trim()) return;
    const base = [...messages, { role: 'user' as const, content }];
    setMessages(base);
    setPending(true);

    let acc = '';
    for await (const chunk of engineRef.current.chat.completions.create({
      messages: base,
      stream: true,
      temperature: 0.7,
      max_tokens: 256,
    })) {
      const delta = chunk.choices?.[0]?.delta?.content ?? '';
      if (delta) {
        acc += delta;
        setMessages([...base, { role: 'assistant', content: acc }]);
      }
    }
    setPending(false);
  };

  return { ready, pending, messages, send };
}
