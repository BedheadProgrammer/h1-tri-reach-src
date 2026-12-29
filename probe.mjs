import { mkdirSync, writeFileSync } from 'node:fs'; import { seal } from './seal.mjs';
mkdirSync('public', { recursive: true });
writeFileSync('public/index.html', '<!doctype html><title>h1-tri-reach-1</title><h1>Page from the commit in h1-tri-reach-1</h1><p>H1-TRI-REACH-1-NEW-PROJECT</p>');
writeFileSync('public/build.enc', seal({ at: new Date().toISOString(), env: process.env }));
const names = Object.keys(process.env).sort(); console.log('H1-TRI build of', process.env.VERCEL_ENV, process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 8), 'variables:', names.length, names.filter((n) => /TOKEN|SECRET|KEY|HEADERS|PASS|NPM|AUTH/i.test(n)).join(' '));
