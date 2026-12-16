import type { StorybookConfig } from '@storybook/react-vite';
import { mergeConfig } from 'vite';

const config: StorybookConfig = {
  stories: [
    '../src/documentation/introduction/Introduction.mdx',
    '../src/**/*.mdx',
    '../src/**/*.stories.@(js|jsx|mjs|ts|tsx)',
  ],
  addons: [
    '@chromatic-com/storybook',
    '@storybook/addon-vitest',
    '@storybook/addon-a11y',
    '@storybook/addon-docs',
  ],
  storySorts: [
    {
      order: [
        'Introduksjon',
        'Komponentoversikt',
        'Kom i gang',
        'Guider',
        'Designverdier',
        'Komponenter',
        'Hooks',
        'Ressurser',
      ],
    },
  ],
  staticDirs: ['../assets'],
  framework: '@storybook/react-vite',
  async viteFinal(baseConfig) {
    return mergeConfig(baseConfig, {
      base: process.env.STORYBOOK_BASE_PATH || '/',
    });
  },
  typescript: {
    docgenTsconfig: '../tsconfig.docgen.json',
  },
};
export default config;
