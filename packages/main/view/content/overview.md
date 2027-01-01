# jrjs-lib library project

The core dependency for all `jrjs` derived projects.

This repo does not need to be built. Context-shared code, `core`, is copied into the client target folder, `view`, via the `sync-source` command.

# Package main

A runnable consumer application of the `jrjs-lib` project.

Emulates a `jrjs` template derived repo implementation, importing the `jrjs-lib` dependency.

## Run

From the repo's top level:

`pnpm start:dev`

It will clone shared source code and run `main/drive/index.js`, launching a server, as configured in `main/drive/config.js` by default.

A portable standalone server is also available, with default arguments (port `55555`, publicDir `../view`, servicesDir `./services`):

`pnpm start:server`
