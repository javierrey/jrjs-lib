// jrjs-lib global.d.ts
declare namespace NodeJS {
  interface Process {
    id?: number;
    pid: number;
    ppid: number;
    exit(code?: number): never;
    kill(pid: number, signal?: string): boolean;
  }
}

declare var process: NodeJS.Process;

declare module 'node:assert';
declare module 'node:fs';
declare module 'node:child_process';
declare module 'node:http';
declare module 'node:net';
declare module 'node:worker_threads';

declare module 'node:fs' {
  export interface ReadStream {
    readonly path: string | Uint8Array;
    readonly bytesRead: number;
  }
}

declare module 'node:cluster' {
  export interface Worker {
    id: number;
    process: NodeJS.Process;
    exitedAfterDisconnect: boolean;
  }

  interface Cluster {
    isPrimary: boolean;
    isWorker: boolean;
    workers: Record<number, Worker | undefined> | undefined;
    worker: Worker | undefined;
    fork(env?: Record<string, string | undefined>): Worker;
    setupPrimary(options: { exec: string; args: string[] }): void;
    on(event: 'online', listener: (worker: Worker) => void): this;
    on(
      event: 'exit',
      listener: (worker: Worker, code: number, signal: string | null) => void,
    ): this;
    on(
      event: 'message',
      listener: (worker: Worker, message: unknown, handle: unknown) => void,
    ): this;
  }

  const cluster: Cluster;
  export default cluster;
}

declare module 'node:path' {
  const path: {
    dirname(path: string): string;
  };
  export default path;
}

declare module 'node:url' {
  export function fileURLToPath(url: string | URL): string;
}
