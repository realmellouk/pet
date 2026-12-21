// api/index.js — Vercel serverless entry point
// Loads dotenv for local dev; on Vercel, env vars come from the dashboard.
require('dotenv').config({ path: require('path').join(__dirname, '../server/.env') });

const app = require('../server/app');

module.exports = app;
