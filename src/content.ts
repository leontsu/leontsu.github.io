// Everything the site says lives here. Edit this file, then run `npm run build`.
// Text is plain, with two extras: [words](address) makes a link and **words** makes bold.
// Keep the conditions of a result next to the result.

export const site = {
  name: 'Leon Tsuboi',
  title: 'Leon Tsuboi, ML systems and databases',
  description:
    'Leon Tsuboi works on making language models and databases faster. Undergraduate researcher at Keio University and software engineer at TRADOM.',
  email: 'leon.tsuboi@gmail.com',
};

// The row of logos. Paste an address between the quotes to turn a slot into a link.
// Slots left empty show faded in the preview and are left out of the public build.
// Other logos ready to use: scholar (Google Scholar) and x (X).
export const profiles = [
  { id: 'github', name: 'GitHub', href: 'https://github.com/leontsu' },
  { id: 'linkedin', name: 'LinkedIn', href: 'https://www.linkedin.com/in/leon-tsuboi/' },
  { id: 'cv', name: 'Resume', href: '/leon-tsuboi-resume.pdf' }, // the file is in public/
  { id: 'email', name: 'Email', href: `mailto:${site.email}` },
] as const;

// ---------- Homepage ----------

const lab = 'https://sites.google.com/view/dataplatformlaboratory/home';
const professor = 'https://sites.google.com/view/dataplatformlaboratory/profile';
const keio = 'https://www.keio.ac.jp/en/';

export const role = 'Undergraduate researcher at Keio University, software engineer at TRADOM';

export const lead = 'I work on making language models and databases faster.';

export const intro = [
  `I’m an undergraduate researcher in the [AI Systems Laboratory](${lab}) at [Keio University](${keio}) in Japan, advised by [Prof. Hideyuki Kawashima](${professor}). My current research focuses on LLM inference, particularly GPU scheduling and KV cache reuse. I’ve also worked on database concurrency control.`,
  'I was born in California, raised in Honolulu, and grew up speaking English and Japanese. Outside the lab, I play the alto saxophone.',
  // Update or delete this line when it stops being true.
  `I’m looking for Summer 2027 internships in ML systems and AI research, preferably in the US. I don’t require US visa sponsorship. [Email me](mailto:${site.email}) if you think I’d be a good fit.`,
];

export const research = {
  title: 'Research',
  own: 'Projects',
  others: 'Reproduction and optimization',
};

export const music = {
  title: 'Music',
  text: 'I’ve played the alto saxophone for more than nine years, and I grew up playing taiko, starting at age six. In high school in Hawaiʻi I was drum major of a band of over 110 people. I now play and conduct in the Keio SFC Wind Orchestra Dolce.',
};

// ---------- Projects (homepage summary, then the longer version on /research/) ----------
// `credit` says whose work it is. Always name the authors of any method that isn't mine.

export type Link = { label: string; href: string };

const c2cPaper = 'https://arxiv.org/abs/2510.03215';
const ozePaper = 'https://arxiv.org/abs/2210.04179';

export const serving = {
  id: 'serving',
  short: 'LLM serving',
  name: 'Keeping language models responsive on shared GPUs',
  when: 'Since July 2026',
  credit: ['Ongoing research'],
  summary:
    'One language model can reuse the cache another built while reading a prompt, but the cache has to be converted first. That conversion competes for GPUs that are already answering other requests. I designed a scheduling strategy in vLLM, an LLM serving engine, that runs the conversion alongside those requests, with the aim of keeping them responsive.',
  results: [] as string[],
  fine: '',
  links: [] as Link[],
  parts: [
    {
      title: 'The problem',
      text: `When a model reads a prompt, it builds a cache of intermediate results. Prior work, such as [Cache-to-Cache by Fu et al.](${c2cPaper}), shows that a second model can start from that cache once it has been converted. But the conversion runs on the same GPUs that are generating text for other requests.`,
    },
    {
      title: 'My approach',
      text: 'I designed a scheduling strategy in vLLM, an LLM serving engine. It runs cache conversion alongside tensor-parallel decoding, where several GPUs work together to generate each token.',
    },
    {
      title: 'Evaluation',
      text: 'I profile the GPU work with Nsight Systems and Nsight Compute. I designed matched request traces for Llama, Qwen and Ministral to compare throughput, time to first token and time per output token.',
    },
  ],
};

export const saros = {
  id: 'saros',
  short: 'Saros',
  name: 'Saros: faster checks for long database transactions',
  paper: 'Saros: Reducing Dependency Duplication in Decentralized Serialization-Graph Validation',
  when: '2025 – 2026',
  credit: ['**Leon Tsuboi**, Jun Nemoto, Kaito Ueda, Hideyuki Kawashima', 'Posters at SWoPP 2026 and ComSys 2026'],
  summary:
    `Before committing a transaction, some databases check that it’s safe alongside others running at the same time. For long transactions, [Oze, a protocol by Nemoto et al.](${ozePaper}), can copy the same information into thousands of places during that check. I built Saros, a C++ extension to Oze that writes it once and points back to it.`,
  results: ['Checking a long transaction took 6\u2060–\u206027\u00a0ms, against 2\u2060–\u206036\u00a0seconds with Oze.'],
  fine: 'Preliminary medians on the BoMB benchmark, for long transactions covering 50–200 products. Oze used one validation thread, its default.',
  links: [
    { label: 'Code', href: 'https://github.com/leontsu/Saros' },
    { label: 'Poster PDF', href: 'https://sigos.ipsj.or.jp/event/comsys2026/posters/ComSys_2026_poster_36.pdf' },
  ] as Link[],
  parts: [
    {
      title: 'The problem',
      text: `To keep simultaneous transactions correct, a database can track which ones depend on which. [Oze, a protocol by Nemoto et al.](${ozePaper}), copies those dependencies into every record it checks, so in a long transaction one fact can end up in thousands of places.`,
    },
    {
      title: 'My approach',
      text: 'I designed and built Saros in C++ as an extension to Oze. It writes each fact once, in an append-only log, and lets later records point back to it.',
    },
    {
      title: 'Testing',
      text: 'I tested serializability with randomized transaction schedules and an offline dependency-cycle checker.',
    },
    {
      title: 'Results',
      text: 'Median validation time for long transactions was 6–27 ms with Saros, against 2–36 seconds with Oze on one validation thread, its default. Against Oze with 32 validation threads, Saros validated 45–480 times faster. These results are preliminary.',
    },
    {
      title: 'Test setup',
      text: 'The BoMB benchmark models a manufacturer calculating product costs, so more products mean a longer transaction. I tested 50 to 200 products on 40 hardware threads of one Intel Xeon Gold 5418N socket.',
    },
  ],
};

// Someone else's paper. Keep the authors' credit first and my part clearly separate.
export const c2c = {
  id: 'cache-to-cache',
  short: 'Cache-to-Cache reproduction',
  name: 'Reproducing Cache-to-Cache',
  when: '2026',
  credit: [`Independent reproduction of [Cache-to-Cache by Tianyu Fu et al.](${c2cPaper}) (ICLR 2026)`],
  summary:
    'Cache-to-Cache lets one language model pass its cache straight to another. I reran the accuracy tests in one of the paper’s results tables, using a harness I built around the authors’ code and checkpoints. Separately, I wrote a faster GPU kernel in Triton for reusing the cache.',
  results: [
    'Cache-to-Cache’s accuracy came within one percentage point of the paper in all 12 model and benchmark combinations.',
    'My kernel cut time to first token by 53% compared with my previous converter, from 23.9 ms to 11.2 ms.',
  ],
  fine: 'Timing measured on one setup: NVIDIA H100, 1K-token inputs, source cache already in GPU memory. The kernel isn’t in the public repository.',
  links: [
    { label: 'My code', href: 'https://github.com/leontsu/c2c-reproduction' },
    { label: 'My report', href: 'https://leontsu.github.io/c2c-reproduction/' },
  ] as Link[],
  parts: [
    {
      title: 'The original work',
      text: 'Cache-to-Cache lets one language model pass its cache directly to another instead of writing out text. The method, the released code and the trained checkpoints are all by Tianyu Fu, Zihan Min, Hanling Zhang, Jichao Yan, Guohao Dai, Wanli Ouyang and Yu Wang.',
    },
    {
      title: 'My reproduction',
      text: 'I built a Python harness that runs the authors’ code, evaluator and checkpoints, and used it on our own hardware to repeat one of the paper’s results tables. Cache-to-Cache’s accuracy came within one percentage point of the published figure in all 12 model and benchmark combinations. Three baseline scores for Llama on its own came out 3 to 10 points low, because the model often answered in a format the grader couldn’t read.',
    },
    {
      title: 'My optimization',
      text: 'Separately, I wrote a Triton kernel for cross-model cache reuse. Compared with my previous cache converter, using identical weights, time to first token fell from 23.9 ms to 11.2 ms on an NVIDIA H100, with 1K-token inputs and the source cache already in GPU memory. The kernel isn’t in the public repository.',
    },
  ],
};

// Present roles first, then the most recent.
export const experience = [
  {
    when: 'Dec 2026 – present',
    where: 'TRADOM Inc.',
    href: 'https://tradom.jp/',
    role: 'Software Engineer',
    what: 'Designing an LLM gateway, which controls the internal tools and external APIs that AI agents can use.',
  },
  {
    when: 'Apr 2025 – present',
    where: 'AI Systems Laboratory, Keio University',
    href: lab,
    role: 'Undergraduate Researcher',
    what: 'Research on database systems, and on LLM inference since July 2026.',
  },
  {
    when: 'Oct 2025 – Jan 2026',
    where: 'Keio University',
    href: keio,
    role: 'Student Assistant for Algorithm Science',
    what: 'Mentored 35 students in algorithmic problem-solving and helped write exam questions.',
  },
  {
    when: 'Oct 2025',
    where: 'CyberAgent',
    href: 'https://www.cyberagent.co.jp/en/',
    role: 'Software Engineering Intern',
    what: 'Integrated Claude Sonnet 4.5 into a Python retrieval system on AWS. Built a 24-question evaluation with RAGAS to compare its citations and answers with Claude 3.5.',
  },
];

export const education = [
  {
    when: '2024 – 2028',
    where: 'Keio University, Shonan Fujisawa Campus',
    href: 'https://www.keio.ac.jp/en/sfc/',
    role: 'B.A. in Environment and Information Studies',
    what: 'Computer science focus. GPA 3.92/4.00. Expected graduation September 2028.',
  },
];

export const skills = [
  { when: 'Languages', what: 'Python, C++, C, Java, SQL, JavaScript' },
  { when: 'GPU and ML', what: 'CUDA, Triton, PyTorch, vLLM, cuBLAS, NCCL, Nsight Systems, Nsight Compute' },
  { when: 'Systems', what: 'MPI, OpenMP, Linux, Docker, AWS, Git' },
];
