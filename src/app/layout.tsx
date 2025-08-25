import React from 'react';
import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Offline LLM',
  description: 'Next.js + WebGPU (web-llm)'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <link rel="manifest" href="/manifest.webmanifest" />
      <body>{children}</body>
    </html>
  );
}
