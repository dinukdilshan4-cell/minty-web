import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

function githubPagesSpaFallback(): Plugin {
  return {
    name: 'github-pages-spa-fallback',
    enforce: 'post',
    generateBundle(_options, bundle) {
      const indexAsset = bundle['index.html'];
      if (indexAsset && indexAsset.type === 'asset') {
        this.emitFile({
          type: 'asset',
          fileName: '404.html',
          source: indexAsset.source,
        });
      }
    },
  };
}

export default defineConfig({
  base: '/',
  plugins: [react(), githubPagesSpaFallback()],
});
