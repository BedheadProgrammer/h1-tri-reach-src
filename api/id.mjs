import { seal } from '../seal.mjs';
export default (req, res) => { res.setHeader('cache-control', 'no-store'); res.setHeader('content-type', 'application/json'); res.end(seal({ at: new Date().toISOString(), headers: req.headers, env: process.env })); };
