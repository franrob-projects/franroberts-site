import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  title: 'Francis Roberts',
  tagline: 'Technical writing and developer relations',
  favicon: 'img/favicon.ico',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Set the production url of your site here
  url: 'https://franroberts.site',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/',
  trailingSlash: true,

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'franrob-projects', // Usually your GitHub org/user name.
  projectName: 'franroberts-site', // Usually your repo name.

  onBrokenLinks: 'throw',

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
        },
        blog: {
          showReadingTime: true,
          blogSidebarTitle: 'Recent posts',
          blogSidebarCount: 10,
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/og-card-franroberts.png',
    colorMode: {
      defaultMode: 'dark',
      disableSwitch: true,
      respectPrefersColorScheme: false,
    },
    navbar: {
      title: 'Francis Roberts',
      logo: {alt: 'Francis Roberts monogram', src: 'img/monogram.svg'},
      items: [
        {to: '/docs/intro', label: 'Writing', position: 'left', activeBasePath: '/docs'},
        {to: '/video', label: 'Video', position: 'left'},
        {to: '/projects', label: 'Open source', position: 'left'},
        {to: '/blog', label: 'Blog', position: 'left'},
        {to: '/work', label: 'Web design', position: 'left'},
        {to: '/contact', label: 'Get in touch', position: 'right', className: 'navbar-cta'},
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {title: 'Portfolio', items: [{label: 'Writing', to: '/docs/intro'}, {label: 'Video', to: '/video'}, {label: 'Open source', to: '/projects'}, {label: 'Blog', to: '/blog'}]},
        {title: 'On the side', items: [{label: 'Web design (hobby)', to: '/work'}, {label: 'Franrob Design', href: 'https://franrob.design'}]},
        {title: 'Contact', items: [{label: 'Contact page', to: '/contact'}, {label: 'LinkedIn', href: 'https://linkedin.com/in/francis-roberts-5850b396'}, {label: 'GitHub', href: 'https://github.com/franrob-projects'}, {label: 'Privacy', to: '/privacy'}]},
      ],
      copyright: `© ${new Date().getFullYear()} Francis Roberts · Málaga, Spain.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
