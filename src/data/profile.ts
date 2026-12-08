/** Contact details and career facts used across the site. Change them here only. */
export const EMAIL = 'fran@franrob.design';
export const LINKEDIN = 'https://linkedin.com/in/francis-roberts-5850b396';
export const GITHUB = 'https://github.com/franrob-projects';

export interface Role {
  company: string;
  title: string;
  period: string;
  summary: string;
  to?: string;
}

export const ROLES: Role[] = [
  {
    company: 'Ably',
    title: 'Documentation Engineer',
    period: 'Aug 2023 – Jan 2026',
    summary:
      'Audited and restructured developer docs across six realtime products. Redesigned the navigation, ran Algolia search, and wrote and tested API and SDK guides across eight languages.',
    to: '/docs/ably/',
  },
  {
    company: 'Couchbase',
    title: 'Lead Technical Writer',
    period: 'Aug 2022 – Aug 2023',
    summary:
      'Led documentation strategy across Cloud, Mobile and Edge. Wrote API reference and SDK guides in four languages and ran the Kubernetes-based docs build pipeline.',
    to: '/docs/couchbase/',
  },
  {
    company: 'CDW',
    title: 'Technical Writer',
    period: 'Aug 2021 – Aug 2022',
    summary:
      'Kept AWS and Azure cloud documentation in step with service changes, and tested it against live APIs and cloud environments.',
    to: '/docs/cdw/',
  },
  {
    company: 'Atlas Copco',
    title: 'Technical Writer',
    period: 'Jan 2018 – Jan 2022',
    summary:
      'Wrote software and API documentation for industrial joining systems, built browser-based documentation portals, and directed training videos and tutorials.',
    to: '/docs/atlas-copco/',
  },
];
