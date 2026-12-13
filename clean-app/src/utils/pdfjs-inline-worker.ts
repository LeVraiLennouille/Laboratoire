import { WorkerMessageHandler } from 'pdfjs-dist/build/pdf.worker.min.mjs';
import { isFileProtocol } from './assets';

export function ensurePdfjsWorkerForFileProtocol(): void {
  if (isFileProtocol()) {
    (globalThis as { pdfjsWorker?: unknown }).pdfjsWorker = { WorkerMessageHandler };
  }
}

ensurePdfjsWorkerForFileProtocol();
