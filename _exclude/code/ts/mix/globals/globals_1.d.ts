// jrjs-core global.d.ts
declare var process: any;
declare var Buffer: any;

declare namespace NodeJS {
  type Process = any;
}

declare module 'node:*';
declare module 'node:fs';

declare module 'node:cluster' {
  export type Worker = any;

  const cluster: {
    [key: string]: any;
    on(event: string, listener: (...args: any[]) => void): any;
  };
  export default cluster;
}

declare module 'node:fs' {
  export type ReadStream = any;
  export type WriteStream = any;
}
