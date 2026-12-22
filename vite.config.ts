import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { defineConfig } from 'vite';

function normalizeBase(raw: string): string {
  const trimmed = (raw || '/').trim();
  const withLeading = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  return withLeading.endsWith('/') ? withLeading : `${withLeading}/`;
}

function buildSpa404Html(basePath: string): string {
  const safeBase = JSON.stringify(basePath);
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Converge</title>
    <script>
      (function () {
        var base = ${safeBase};
        var loc = window.location;
        var path = loc.pathname || '/';
        if (base !== '/' && path.toLowerCase().indexOf(base.toLowerCase()) === 0) {
          path = path.slice(base.length - 1);
        }
        if (!path.startsWith('/')) path = '/' + path;
        var target =
          base +
          '?p=' +
          encodeURIComponent(path) +
          (loc.search ? '&q=' + encodeURIComponent(loc.search) : '') +
          (loc.hash || '');
        loc.replace(target);
      })();
    </script>
  </head>
  <body style="background:#040409;color:#fff;font-family:sans-serif;padding:2rem;">
    <p>Redirecting to Converge...</p>
  </body>
</html>
`;
}

export default defineConfig(() => {
  const basePath = normalizeBase(process.env.VITE_BASE_PATH || '/');
  let resolvedOutDir = path.resolve(__dirname, 'dist');

  return {
    base: basePath,
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into build outDir so root-relative URLs like
      // "src/assets/images/..." (resolved with BASE_URL) still resolve
      // in production builds, and generates 404.html for GitHub Pages SPA fallback.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        configResolved(config): void {
          resolvedOutDir = path.resolve(config.root, config.build.outDir);
        },
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(resolvedOutDir, 'src/assets');
          if (fs.existsSync(resolvedOutDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, { recursive: true, force: true });
          }
          if (fs.existsSync(resolvedOutDir)) {
            fs.writeFileSync(path.join(resolvedOutDir, '404.html'), buildSpa404Html(basePath), 'utf8');
          }
        },
      },
    ],
    // Pre-bundle pre-installed React hook libraries at boot so lazy discovery
    // with HMR disabled cannot split React across mismatched .vite/deps hashes.
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'lucide-react'],
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
