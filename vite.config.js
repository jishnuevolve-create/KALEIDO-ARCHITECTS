import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import fs from 'node:fs';

/**
 * In development there is no PHP server, so this middleware stands in for
 * /api/enquiry.php: it runs the same basic checks and appends each enquiry to
 * .dev-enquiries.jsonl so the full form flow can be tested locally.
 * In production the real handler is public/api/enquiry.php.
 */
function devEnquiryEndpoint() {
  return {
    name: 'dev-enquiry-endpoint',
    configureServer(server) {
      server.middlewares.use('/api/enquiry.php', (req, res) => {
        if (req.method !== 'POST') {
          res.statusCode = 405;
          return res.end(JSON.stringify({ ok: false, message: 'Method not allowed' }));
        }
        let body = '';
        req.on('data', (c) => (body += c));
        req.on('end', () => {
          res.setHeader('Content-Type', 'application/json');
          let data;
          try {
            data = JSON.parse(body);
          } catch {
            res.statusCode = 400;
            return res.end(JSON.stringify({ ok: false, message: 'Invalid request.' }));
          }
          if (data.website) {
            // Honeypot filled: pretend success, store nothing.
            return res.end(JSON.stringify({ ok: true }));
          }
          const missing = ['name', 'phone', 'email', 'projectType', 'location'].filter((k) => !String(data[k] || '').trim());
          if (missing.length) {
            res.statusCode = 422;
            return res.end(JSON.stringify({ ok: false, message: `Missing: ${missing.join(', ')}` }));
          }
          fs.appendFileSync('.dev-enquiries.jsonl', JSON.stringify({ ...data, receivedAt: new Date().toISOString() }) + '\n');
          setTimeout(() => res.end(JSON.stringify({ ok: true })), 700);
        });
      });
    },
  };
}

export default defineConfig({
  // '/' for the real domain; set BASE_PATH=/KALEIDO-ARCHITECTS/ for GitHub Pages.
  base: process.env.BASE_PATH || '/',
  plugins: [react(), tailwindcss(), devEnquiryEndpoint()],
  build: {
    target: 'es2020',
    cssCodeSplit: true,
  },
});
