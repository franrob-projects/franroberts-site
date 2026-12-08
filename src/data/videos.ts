export interface Episode {
  number: number;
  title: string;
  guest: string;
  role: string;
  published: string; // ISO date
  videoId: string;
  summary: string;
  topics: string[];
}

export const SERIES = {
  title: 'EAR: In Conversation',
  tagline: 'Interviews with the people building energy-aware computing.',
  about:
    'A video interview series for Energy Aware Runtime (EAR), software that manages power and energy in HPC and AI data centres. I host and produce it: I research each guest, write the questions and run the recording. The job is the same one docs do, on camera: get an expert to explain a hard technical subject so a newcomer can follow it.',
  site: 'https://www.ear.energy',
  channel: 'https://www.youtube.com/@ear.energy',
};

const LUIGI = {guest: 'Luigi Brochard', role: 'Executive Chairman and Co-Founder, EAR'};
const JULITA = {guest: 'Julita Corbalán', role: 'CTO and Co-Founder, EAR'};
const RAPHAEL = {guest: 'Raphaël Brochard', role: 'CEO, EAR'};

// Newest first. Add new episodes to the top of this list. Only the video ID is needed to embed one.
export const EPISODES: Episode[] = [
  {
    number: 9,
    title: 'More Compute Without More Power',
    ...JULITA,
    published: '2026-12-02',
    videoId: 'Y-9MiqdiOfE',
    summary:
      'When a data centre hits its power limit, operators usually switch off racks or cap power and lose performance. Julita Corbalán explains why neither is enough and how dynamic power management keeps everything running inside the same power budget.',
    topics: [
      'What happens when a data centre hits its power limit',
      'What GPU power management is missing',
      'What happens to AI workloads when you lower GPU power',
      'The immediate effect of deploying EAR',
    ],
  },
  {
    number: 8,
    title: 'Your GPUs Are Busy. But Are They Productive?',
    ...LUIGI,
    published: '2026-11-25',
    videoId: 'q8kyk-PoMw8',
    summary:
      'A GPU that shows as busy is not necessarily doing useful work. Luigi Brochard talks about how much AI capacity operators really get from their GPUs, where the waste comes from, and how to raise throughput inside the power envelope.',
    topics: [
      'How much AI capacity operators are really getting',
      'Busy versus productive GPUs',
      'Where the waste comes from',
      'What better utilisation means for the business',
    ],
  },
  {
    number: 7,
    title: 'Taking EAR to Market',
    ...RAPHAEL,
    published: '2026-11-12',
    videoId: 'WvCQRa-pMgw',
    summary:
      'Raphaël Brochard talks about EAR’s move from an HPC research spin-off to a commercial product for AI data centres, what he is focused on as CEO, and how the company sells through hardware partners.',
    topics: [
      'Stepping up to CEO and the first commercial priorities',
      'Power and grid bottlenecks in AI data centres',
      'Selling with OEM partners: Lenovo, HPE and Eviden',
      'Opening the seed round',
    ],
  },
  {
    number: 6,
    title: 'Inside the AI Factory: Power, Software and Scalability',
    ...JULITA,
    published: '2026-10-07',
    videoId: '4g_JQ5dgyAg',
    summary:
      'An AI factory is not just a data centre with more GPUs. Julita Corbalán explains what makes AI factories different, why static resource management falls short for AI workloads, and why performance per watt is the metric that matters.',
    topics: [
      'What an AI factory is',
      'Why the industry is shifting to AI factories',
      'Overlooked power, thermal and workload bottlenecks',
      'Designing an AI factory with intelligent software',
    ],
  },
  {
    number: 5,
    title: 'The Future of HPC',
    ...LUIGI,
    published: '2026-09-25',
    videoId: '4-h1E7vdkTg',
    summary:
      'After 40 years in high-performance computing, Luigi Brochard talks about where HPC has been and where it is headed: GPUs as the main processor, HPC and AI converging, and Europe’s place in the race.',
    topics: [
      'Why the GPU became the processor and the CPU its co-processor',
      'Hybrid computing as HPC and AI converge',
      'New GPU generations every 12 months',
      'Europe’s position, from EuroHPC to the AI Continent Action Plan',
    ],
  },
  {
    number: 4,
    title: 'Data Center ROI and Beyond Legacy Metrics',
    ...RAPHAEL,
    published: '2026-09-01',
    videoId: 'Zu0w33IlpIw',
    summary:
      'Raphaël Brochard explains why traditional data centre metrics fall short under power constraints, and how focusing on performance per watt turns energy management from an operating cost into extra capacity.',
    topics: [
      'The data centre power bottleneck and grid constraints',
      'Energy awareness as a prerequisite for optimisation',
      'Total cost of ownership versus basic energy savings',
    ],
  },
  {
    number: 3,
    title: 'What AI Can Learn from HPC Research',
    ...JULITA,
    published: '2026-08-19',
    videoId: 'DS2gRwkY0Kk',
    summary:
      'Julita Corbalán, who is also an Associate Professor at UPC and a researcher at Barcelona Supercomputing Center, on what the AI industry can take from decades of HPC research on scaling, resource allocation and energy efficiency.',
    topics: [
      'Similarities between HPC and modern AI workloads',
      'Resource isolation, sharing and user expertise',
      'Why job scheduling and workload management matter',
    ],
  },
  {
    number: 2,
    title: 'Performance per Watt Explained Simply',
    ...JULITA,
    published: '2026-08-12',
    videoId: 'g4bBEg1Dfeo',
    summary:
      'What performance per watt means in practice, why hardware utilisation is a misleading metric, and why the measure is moving from a technical formula to something executives ask about.',
    topics: [
      'What “performance per watt” actually means',
      'Why CEOs should care: protecting CAPEX and OPEX',
      'Whether performance per watt will become a standard KPI',
    ],
  },
  {
    number: 1,
    title: 'The AI Race Will Be an Energy Race',
    ...LUIGI,
    published: '2026-07-31',
    videoId: 'p7LPQlCGXzw',
    summary:
      'The kickoff episode. Luigi Brochard on why energy, not compute, is becoming the limit on AI’s growth, and why software is the way to get more performance out of the hardware already installed.',
    topics: [
      'Why energy is the new bottleneck in computing',
      'Why software matters more than buying more hardware',
    ],
  },
];

export const watchUrl = (id: string) => `https://www.youtube.com/watch?v=${id}`;
export const thumb = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
