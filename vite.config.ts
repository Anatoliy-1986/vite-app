import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import svgr from 'vite-plugin-svgr';
import { ViteImageOptimizer } from 'vite-plugin-image-optimizer';

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    svgr({
      // Настройки плагина
      svgrOptions: {
        // Настройки SVGR (опционально)
        icon: true,
        // Можно добавить плагины SVGR
        // plugins: ['@svgr/plugin-svgo', '@svgr/plugin-jsx'],
        // svgoConfig: {
        //   plugins: [
        //     {
        //       name: 'preset-default',
        //       params: {
        //         overrides: {
        //           removeViewBox: false,
        //         },
        //       },
        //     },
        //   ],
        // },
      },
    }),
    ViteImageOptimizer({
      // Настройки для sharp (растровые изображения)
      // sharpOptions: {
      //   // Для PNG
      //   png: {
      //     quality: 80,
      //     compressionLevel: 9,
      //     palette: true,
      //   },
      //   // Для JPEG
      //   jpeg: {
      //     quality: 80,
      //     mozjpeg: true,
      //   },
      //   // Для WebP
      //   webp: {
      //     quality: 80,
      //     lossless: false,
      //     effort: 6,
      //   },
      //   // Для AVIF (самый современный формат)
      //   avif: {
      //     quality: 70,
      //     lossless: false,
      //     effort: 9,
      //   },
      //   // Для TIFF
      //   tiff: {
      //     quality: 80,
      //     compression: 'lzw',
      //   },
      // },

      // Настройки для SVGO (векторные изображения)
      svg: {
        multipass: true,
        plugins: [
          {
            name: 'preset-default',
            params: {
              overrides: {
                // Важно: не удалять viewBox!
                removeViewBox: false,
                // Другие настройки
                cleanupIds: {
                  remove: false,
                  minify: true,
                },
                convertColors: {
                  currentColor: true,
                },
              },
            },
          },
          // Дополнительные плагины
          'removeDimensions', // удаляет width/height, оставляя viewBox
          'sortAttrs',
          {
            name: 'addAttributesToSVGElement',
            params: {
              attributes: [{ 'aria-hidden': 'true' }, { focusable: 'false' }],
            },
          },
        ],
      },

      // Общие настройки
      test: /\.(jpe?g|png|gif|tiff|webp|svg|avif|heic|heif)$/i,
      exclude: undefined,
      include: undefined,
      includePublic: true,
      logStats: true,
      ansiColors: true,
      // svg: {
      //   multipass: true,
      // },
      png: {
        quality: 80,
      },
      jpeg: {
        quality: 80,
      },
      jpg: {
        quality: 80,
      },
      tiff: {
        quality: 80,
      },
      webp: {
        quality: 80,
      },
      avif: {
        quality: 50,
      },
      cache: false,
      cacheLocation: undefined,
    }),
  ],

  server: {
    port: 5000,
    strictPort: true,
  },

  // переменные окружения которые доступны
  envPrefix: 'APP_',
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      // '@ui-styles': path.resolve(__dirname, '../../packages/ui/src/styles'),
    },
    extensions: ['.ts', '.tsx', '.js', '.jsx'],
  },
});
