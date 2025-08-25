import React from 'react';
import dynamic from 'next/dynamic';
const Chat = dynamic(() => import('@/components/Chat'), { ssr: false });

export default function Page() {
  return (
    <main style={{ maxWidth: 820, margin: '40px auto', padding: 16 }}>
      <h1>Offline LLM — Next.js + WebGPU</h1>
      {/* @ts-expect-error Server-to-Client boundary */}
      <Chat />
    </main>
  );
}
