# jrjs-core project

The core library dependency for all `jrjs` template derived projects.

## Install and build

Install and build from the repo's root:

`pnpm clean:build:dev`

No actual build happens in this repo. The `build:dev` step just runs `sync-view`, which links external code and resources inside the public `view` folder.

## Run

From the repo's top level:

`pnpm start:dev`

It calls `sync-view` first, then runs `main/drive/index.js`, launching a server, as configured in `main/drive/config.js`.

A portable standalone server is also available, with default arguments (port `55555`, publicDir `../view`, servicesDir `./services`):

`pnpm start:server`

## Package lib

The base functionality, with no dependencies.

Structured in 3 scopes:

- `core`: Universal functionality that works in any scope.
- `drive`: System functionality that runs in NodeJS.
- `view`: Public functionality and content that runs in a browser engine.

## Package utils

Same as package `lib`, with extended functionality, dependent on `lib`.

## Package main

A runnable consumer application of the `jrjs-core` project, emulating a `jrjs-template` derived repo implementation.
