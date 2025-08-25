import { CreateWebWorkerMLCEngine, WebWorkerMLCEngine } from '@mlc-ai/web-llm';

export async function createEngine(modelId = 'Qwen2.5-1.5B-Instruct-q4f16_1-MLC'): Promise<WebWorkerMLCEngine> {
  const worker = new Worker(new URL('../app/llm-worker.ts', import.meta.url), { type: 'module' });
  return await CreateWebWorkerMLCEngine(worker, modelId, {
    initProgressCallback: (s) => {
      console.log(s.text);
    },
  });
}
