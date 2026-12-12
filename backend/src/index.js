'use strict';

// Temporary storage for Vercel demo deployment
process.env.DATA_FILE = process.env.DATA_FILE || '/tmp/aps-quotes/db.json';

const { createApp } = require('./server');
const store = require('./store');

store.init();

module.exports = createApp();
