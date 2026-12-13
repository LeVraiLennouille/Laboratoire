declare const __BUILD_TARGET__: 'web' | 'ext';

declare module 'pdfjs-dist/build/pdf.worker.min.mjs' {
  export const WorkerMessageHandler: unknown;
}

declare module 'gifenc';
declare module 'omggif';
declare module 'upng-js';
declare module 'turndown';

declare module 'pdfjs-dist/build/pdf.worker.mjs';
