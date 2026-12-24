import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    base: './',
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
      // Mirror a lean, self-contained production site into /docs so GitHub Pages
      // works immediately via "Deploy from a branch -> /docs" as well as GitHub Actions.
      {
        name: 'sync-gh-pages-docs',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const docsDir = path.resolve(__dirname, 'docs');
          const distAssetsDir = path.join(distDir, 'assets');
          const docsAssetsDir = path.join(docsDir, 'assets');
          const cvDataPath = path.resolve(__dirname, 'src/data/cvData.ts');

          if (!fs.existsSync(distDir) || !fs.existsSync(distAssetsDir)) {
            return;
          }

          fs.rmSync(docsDir, {recursive: true, force: true});
          fs.mkdirSync(docsAssetsDir, {recursive: true});

          fs.copyFileSync(
            path.join(distDir, 'index.html'),
            path.join(docsDir, 'index.html'),
          );
          fs.copyFileSync(
            path.join(distDir, 'index.html'),
            path.join(docsDir, '404.html'),
          );
          fs.writeFileSync(path.join(docsDir, '.nojekyll'), '');

          // Copy root public assets (favicons, OG preview image, CV PDFs)
          for (const rootAsset of [
            'favicon.svg',
            'favicon-32x32.png',
            'apple-touch-icon.png',
            'og-preview.jpg',
          ]) {
            const srcRootAsset = path.join(distDir, rootAsset);
            if (fs.existsSync(srcRootAsset)) {
              fs.copyFileSync(srcRootAsset, path.join(docsDir, rootAsset));
            }
          }
          const distCvDir = path.join(distDir, 'cv');
          if (fs.existsSync(distCvDir)) {
            fs.cpSync(distCvDir, path.join(docsDir, 'cv'), {recursive: true, force: true});
          }

          // Copy compiled Vite JS/CSS bundles
          for (const entry of fs.readdirSync(distAssetsDir, {withFileTypes: true})) {
            if (entry.isFile()) {
              fs.copyFileSync(
                path.join(distAssetsDir, entry.name),
                path.join(docsAssetsDir, entry.name),
              );
            }
          }

          // Copy only the active site images referenced in src/data/cvData.ts
          if (fs.existsSync(cvDataPath)) {
            const cvSource = fs.readFileSync(cvDataPath, 'utf8');
            const matches = cvSource.matchAll(/\.\/assets\/aistudio\/([^'"`\s]+)/g);
            const docsMediaDir = path.join(docsAssetsDir, 'aistudio');
            fs.mkdirSync(docsMediaDir, {recursive: true});
            const copied = new Set<string>();
            for (const match of matches) {
              const filename = match[1];
              if (copied.has(filename)) continue;
              const srcFile = path.join(distAssetsDir, 'aistudio', filename);
              if (fs.existsSync(srcFile)) {
                fs.copyFileSync(srcFile, path.join(docsMediaDir, filename));
                copied.add(filename);
              }
            }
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
