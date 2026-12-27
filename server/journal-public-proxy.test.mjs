import assert from 'node:assert/strict';
import test from 'node:test';
import {isPublicJournalPath,journalProxyPath,originJournalPath,rewriteJournalHtml} from './journal-public-proxy.mjs';

test('journal proxy reads the original public path from the rewrite query',()=>{
 assert.equal(journalProxyPath('/api/journal-public?journalPath=/journal/'),'/journal/');
 assert.equal(journalProxyPath('/api/journal-public?journalPath=/es/journal/periovox-2-1-seis-idiomas/'),'/es/journal/periovox-2-1-seis-idiomas/');
 assert.equal(journalProxyPath('/api/journal-public?journalPath=/sitemap-journal.xml'),'/sitemap-journal.xml');
 assert.equal(journalProxyPath('/api/journal-public?journalPath=/journal-origin/assets/main.css'),'/journal-origin/assets/main.css');
 assert.equal(originJournalPath('/journal-origin/assets/main.css'),'/assets/main.css');
});

test('public Journal paths are proxied and admin stays outside the proxy',()=>{
 assert.equal(isPublicJournalPath('/journal/'),true);
 assert.equal(isPublicJournalPath('/es/journal/'),true);
 assert.equal(isPublicJournalPath('/journal/why-periovox-why-now/'),true);
 assert.equal(isPublicJournalPath('/sitemap-journal.xml'),true);
 assert.equal(isPublicJournalPath('/journal-origin/assets/main.css'),true);
 assert.equal(isPublicJournalPath('/journal/admin/'),false);
 assert.equal(isPublicJournalPath('/api/journal/session'),false);
});

test('journal HTML asset URLs move onto periovox.ai so every visitor loads the same files',()=>{
 const html='<link rel="stylesheet" href="https://journal-backend.periovox.ai/assets/main.css"/><script src="https://journal-backend.periovox.ai/assets/journal.js"></script>';
 const next=rewriteJournalHtml(html);
 assert.match(next,/\/journal-origin\/assets\/main\.css/);
 assert.doesNotMatch(next,/journal-backend\.periovox\.ai\/assets/);
});
