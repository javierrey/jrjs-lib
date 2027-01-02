// jrjs-core global.d.ts
declare namespace NodeJS {
  interface Process {
    id?: number;
    pid: number;
    ppid: number;
    argv: string[];
    exit(code?: number): never;
    kill(pid: number, signal?: string): boolean;
  }
}

declare var process: NodeJS.Process;

interface Buffer extends Uint8Array {
  subarray(start?: number, end?: number): Buffer;
  toString(encoding?: string, start?: number, end?: number): string;
}

declare var Buffer: {
  alloc(size: number): Buffer;
  concat(list: readonly Uint8Array[], totalLength?: number): Buffer;
  from(value: string, encoding?: string): Buffer;
  from(value: ArrayBuffer | ArrayLike<number>): Buffer;
};

declare module 'node:assert';
declare module 'node:fs';
declare module 'node:child_process';
declare module 'node:http';
declare module 'node:net';
declare module 'node:worker_threads';

declare module 'node:stream' {
  export class Readable {
    static from(iterable: Iterable<unknown> | AsyncIterable<unknown>): Readable;
    static fromWeb(stream: ReadableStream<Uint8Array>): Readable;
  }

  export class Writable {
    constructor(options?: {
      write?: (chunk: Uint8Array | string, encoding: string, callback: (error?: Error | null) => void) => void;
    });
    static fromWeb(stream: WritableStream): Writable;
    static toWeb(stream: Writable): WritableStream;
    write(chunk: Uint8Array | string, ...args: [callback?: (error?: Error | null) => void] | [encoding: string, callback?: (error?: Error | null) => void]): boolean;
    end(...args: [callback?: () => void] | [chunk: Uint8Array | string, callback?: () => void] | [chunk: Uint8Array | string, encoding: string, callback?: () => void]): this;
    destroy(error?: Error): this;
    on(...args: [event: 'error', listener: (error: Error) => void] | [event: 'close' | 'drain' | 'finish', listener: () => void]): this;
  }
}

declare module 'node:fs' {
  export interface ReadStream {
    readonly path: string | Uint8Array;
    readonly bytesRead: number;
  }

  export interface WriteStream {
    readonly path: string | Uint8Array;
    readonly bytesWritten: number;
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
    extname(path: string): string;
    isAbsolute(path: string): boolean;
    join(...paths: string[]): string;
    normalize(path: string): string;
    relative(from: string, to: string): string;
    resolve(...paths: string[]): string;
    sep: string;
    posix: {
      isAbsolute(path: string): boolean;
      normalize(path: string): string;
      relative(from: string, to: string): string;
    };
  };
  export default path;
}

declare module 'node:url' {
  export function fileURLToPath(url: string | URL): string;
  export function pathToFileURL(path: string): URL;
}
