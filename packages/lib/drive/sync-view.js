// lib/drive/sync-view.js
// Synchronizes view-related dependencies into the imported subfolder.
// `node node_modules/jrjs-core/packages/lib/drive/sync-view.js --tgt=packages/main --src=README.md,imports/view/three`
// @ts-check

import {
  environ, log, fileExists, removeDir, copyDir, symlinkRef,
} from './drive.js';

const cloneMethod = environ.args.method === 'copy' ? copyDir : symlinkRef; // symlink, copy

const packagesBase = 'node_modules/jrjs-core/packages';
const tgtBase = environ.args.tgt || 'packages/main';
const customSrc = (environ.args.src || '').split(',').filter(Boolean);
const tgtName = tgtBase.split('/', 2).at(-1) || 'main';
const srcCore = tgtBase + '/core'; // Target package core folder as source.
const tgtDest = tgtBase + `/view/imported`;
const importsBase = 'node_modules/jrjs-imports/packages'; // for 'imports/...' sources.

/** @param {string[]} refs */
const generateRefs = (refs = []) => {
  removeDir(tgtDest);

  cloneMethod(packagesBase + '/lib/core', tgtDest + '/lib/core');
  cloneMethod(packagesBase + `/lib/view`, tgtDest + `/lib/view`);
  cloneMethod(packagesBase + '/utils/core', tgtDest + '/utils/core');
  cloneMethod(packagesBase + `/utils/view`, tgtDest + `/utils/view`);
  cloneMethod(srcCore, tgtDest + `/${tgtName}/core`);

  /** @type {string[]} */ const errors = [];
  refs.forEach((ref) => {
    const isImports = ref.startsWith('imports/');
    const src = isImports ? `${importsBase}/${ref}` : ref, pkg = isImports ? 'imports' : 'custom';
    fileExists(src) ? cloneMethod(src, tgtDest + `/${pkg}/${ref}`) : errors.push(`ref not found: ${src}`);
  });
  errors.length && log.error(...errors);
};

/**
Clones `core` and `view` dependencies into a generated `imported` subfolder in the target package view folder.
Public `view` dependencies must point to the `imported` subfolder, so they are available on the client.
Optional argument `customSrc` is a list of additional files or folders to be imported.
*/
generateRefs(customSrc);
