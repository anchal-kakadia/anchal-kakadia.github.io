/// <reference types="vite/client" />
// All of the site's words live here. Edit this file to update the page.
export const links = {
  email: 'mailto:kakadiaanchal8@gmail.com',
  linkedin: 'https://www.linkedin.com/in/anchaltk/',
  github: 'https://github.com/anchal-kakadia',
  resume: 'Anchal_Kakadia_Resume.pdf',
};

type Role = {place: string; role: string; since?: string; text: string};

// Both of these are current. They always appear together, with equal weight.
export const current: Role[] = [
  {place: 'NC State EnBiSys Lab', role: 'Full-Stack Developer (Research Assistant)', since: 'October 2025 to present', text: 'Building React and Node.js dashboards on live camera data, a planning tool tested on 3.2 million records, and safety checks for an AI that writes SQL.'},
  {place: 'Vitelis', role: 'Associate Software Engineer', since: 'June 2026 to present', text: 'Building enterprise features in Next.js and TypeScript, from drag-and-drop boards to caching and safe releases, and being a customer’s main contact during onboarding.'},
];

export const chapters: {when: string; label: string; roles: Role[]}[] = [
  {when: '2020', label: 'Navrachana', roles: [{place: 'Navrachana University', role: 'Bachelor of Technology in Computational Science', text: 'A four-year degree, finished in May 2024.'}]},
  {when: '2024', label: 'MahiTech', roles: [{place: 'MahiTech', role: 'Android Software Engineer Intern', text: 'Built a Java point-of-sale app that kept taking orders offline, with Room on the device, Firebase sync and Firebase Authentication.'}]},
  {when: '2024', label: 'NC State', roles: [{place: 'NC State', role: 'Master of Computer Science, GPA 3.7', text: 'Started in August 2024 and graduated in May 2026.'}]},
  {when: '2025', label: 'Tailon Labs', roles: [{place: 'Tailon Labs', role: 'Software Engineering Intern', text: 'Built a real-time voice agent with WebSockets and Web Audio, and integrated Plaid into a React and Express app with over 500 users.'}]},
  {when: 'Now', label: 'two roles', roles: current},
];

export type Answer = {
  id: string;
  question: string;
  where: string;
  figure?: string;
  result?: string;
  parts: [string, string][];
  link?: {label: string; href: string};
};

export const answers: Answer[] = [
  {
    id: 'cache',
    question: 'Tell me about a hard trade-off',
    where: 'Vitelis',
    parts: [
      ['Situation', 'People expect business software to feel instant. But a fast page can also be an out-of-date page.'],
      ['Task', 'Make moving around quicker without hiding a change someone just made.'],
      ['Action', 'In Next.js, I cached pages and prefetched the next ones while the browser was idle. Then I made a person’s own latest edit always win over the cached copy.'],
      ['Result', 'Pages came back quickly and people still saw their own work. I learned to ask what must never be out of date before asking what can be cached.'],
    ],
  },
  {
    id: 'sql',
    question: 'How do you make AI safe to use?',
    where: 'NC State EnBiSys Lab',
    parts: [
      ['Situation', 'Our assistant turns plain questions into SQL. People need to trust every query before it touches the database.'],
      ['Task', 'Make it stricter without breaking the questions researchers really ask.'],
      ['Action', 'I rebuilt the Python validator to follow each query’s scope, and replaced a list of banned functions with a short list of allowed ones. Then I tested what it stops and what it lets through.'],
      ['Result', 'It blocked all 47 restricted queries and still accepted all 35 valid ones. My rule now: never let the model be its own safety check.'],
    ],
  },
  {
    id: 'load',
    question: 'Describe a bottleneck you found',
    where: 'NC State EnBiSys Lab, team study',
    parts: [
      ['Situation', 'The lab wanted to know what hardware it would need to run its own language model.'],
      ['Task', 'My part was to simulate up to ten people using it at once, and show where the time went.'],
      ['Action', 'I added a vLLM backend and built a Python runner with scripted conversations and request IDs. With a teammate, I matched all 4,585 requests to the server logs.'],
      ['Result', 'The GPU never queued and used at most 8% of its memory. The development database was the bottleneck, so a bigger GPU wouldn’t have fixed it.'],
    ],
  },
  {
    id: 'farm',
    question: 'How do you adapt to different users?',
    where: 'NC State EnBiSys Lab',
    parts: [
      ['Situation', 'A planning tool worked well for one farm. Another farm does things its own way.'],
      ['Task', 'Support both without keeping two copies of the same tool.'],
      ['Action', 'I moved field groups, sizing rules and camera setup into shared configuration, and added notices whenever data had to be left out.'],
      ['Result', 'One codebase now handles both. In a five-day sample it matched 98.9% of 3.2 million camera records. It’s tested locally, and not rolled out yet.'],
    ],
  },
  {
    id: 'kitchen',
    question: 'What do you build in your own time?',
    where: 'KitchenIQ, personal project',
    figure: '184',
    result: 'automated checks behind my grocery-tracking app, KitchenIQ',
    parts: [
      ['Situation', 'I cook a lot and wanted to plan meals around what I already had. Typing in groceries is slow, and a photo scan can guess wrong.'],
      ['Task', 'Use photo recognition without letting the model change a household’s records on its own.'],
      ['Action', 'I built the React Native app and FastAPI service with AI coding assistance. Uncertain items go to a person for review, and PostgreSQL saves each confirmed scan in one transaction.'],
      ['Result', 'A repeated save can’t create duplicates, and 184 automated checks pass. It’s still in development, with real iPhone testing ahead.'],
    ],
    link: {label: 'See the code', href: 'https://github.com/anchal-kakadia/kitchen-iq'},
  },
  {
    id: 'learning',
    question: 'What are you learning now?',
    where: 'Right now',
    parts: [
      ['Self-hosted LLM architecture', 'I’m learning how a private AI stack fits together: Open WebUI as the chat interface, Ollama or vLLM as the inference server, and an OpenAI-compatible API between them. That shared API is what lets a team change models without rebuilding the app.'],
      ['New AI for KitchenIQ', 'I know from student life how hard it is to manage groceries, meals and a budget at once. I’m exploring structured outputs and tool calling, so KitchenIQ could suggest meals from what’s already at home and what you can afford.'],
      ['Public speaking', 'I practice out loud: connecting one idea to the next, and explaining technical work so anyone can follow it.'],
    ],
  },
];

// Each demo is my own small re-creation with made-up data.
export type Point = [what: string, how: string];
export type World = {
  id: 'farm' | 'deals' | 'kitchen' | 'voice' | 'orders';
  title: string;
  place: string;
  role: string;
  story: string;
  fact?: [figure: string, text: string]; // one lead number, never a stack of them
  link?: {label: string; href: string};
  did: Point[]; // the highlights on the page
  full: {group: string; points: Point[]}[]; // everything, behind "Read the full story"
  stack: string[];
};
export const worlds: World[] = [
  {
    id: 'farm',
    title: 'Dashboards for a sweet potato packing line',
    place: 'NC State EnBiSys Lab',
    role: 'Full-Stack Developer (Research Assistant), October 2025 to present',
    story: 'Cameras scan sweet potatoes as they roll past. I turn that data into dashboards for 65 people, and build planning tools and safer AI on top.',
    fact: ['3.2M', 'camera records in one five-day test, with 98.9% matched to the right field group'],
    did: [
      ['Live dashboards', 'React and Express views of camera data. A metric stays hidden until both belts have at least 100 scans.'],
      ['Safety checks for AI-written SQL', 'A Python validator that checks every query before it runs. It blocked all 47 restricted test queries and accepted all 35 valid ones.'],
      ['Order planning for two farms', 'Shared configuration for each farm’s fields, cameras and sizing rules, with 345 tests passing locally.'],
      ['Load testing for a private LLM', 'A vLLM backend and a runner that simulates ten users. Tracing 4,585 requests showed the development database was the limit.'],
    ],
    full: [
      {group: 'Packing dashboards', points: [
        ['Real-time packing efficiency', 'Turned packing-team requirements into React dashboards on NVIDIA camera data, backed by Node.js and Express, with Highcharts for the belt scanners.'],
        ['A sorting page operators can adjust', 'Redesigned it with editable weight and length groups, a packout summary and a quick-check calculator, so a rule change shows its effect in one place.'],
        ['No misleading early numbers', 'After testing feedback, hid quality and packout metrics whenever either belt had fewer than 100 scans.'],
        ['Charts that match the chosen dates', 'Used AbortController to cancel outdated requests, so a slow old response can’t replace newer results.'],
        ['Separate specs for every customer', 'Built the selectors, API routes, controllers and services. Keyed PostgreSQL records by customer and product, and wrote the migration and production runbook.'],
        ['A move to PostgreSQL', 'Migrated a data layer from GraphQL and Neo4j, and built Python pipelines to extract, transform and load the data.'],
        ['Automated progress reports', 'Built a workflow that checks three repositories for meaningful changes and drafts plain-language updates for approval.'],
      ]},
      {group: 'Camera data and order planning', points: [
        ['A hidden two-minute gap', 'Aligned the minute-by-minute patterns of two cameras and found one trailing by about two minutes, so the lag isn’t mistaken for missing produce.'],
        ['Data problems, found and documented', 'Identified five patterns that could distort comparisons, including recording gaps, stray readings and a possible duplicate upload.'],
        ['One tool for two farms', 'Moved field ranking, comparisons, camera setup and grading into shared configuration instead of copying the code.'],
        ['Checked against real records', 'Matched 98.9% of 3.2 million camera records to field groups in a five-day sample, and limited the tool to dates with reliable data.'],
        ['Edge cases handled', 'Enforced a date limit in both the dashboard and the API, cleared stale results and added notices for missing data. All 54 API and 291 dashboard tests pass locally.'],
      ]},
      {group: 'AI assistant and capacity testing', points: [
        ['From prototype to product', 'Worked on splitting a Streamlit app into a Dockerized Python backend and a React interface on Azure, now part of a dashboard.'],
        ['SQL checked before it runs', 'Made the validator resolve common table expressions within each query’s scope, and replaced a blocklist with a PostgreSQL function allowlist.'],
        ['Safety, measured', 'Blocked all 47 restricted test queries and accepted all 35 valid ones. A separate run with a live model passed 19 of 21 cases.'],
        ['Reliable sessions', 'Stopped idle tabs from locking people out, and replaced a hang of about 16 minutes with a clear error.'],
        ['A repeatable LLM benchmark', 'Added a vLLM backend with the OpenAI-compatible protocol, and built a runner with scripted conversations, request IDs and token logging.'],
        ['The real bottleneck', 'With a teammate, matched all 4,585 requests to server logs. At ten users the GPU used at most 8% of its memory, and the development database was the limit.'],
      ]},
    ],
    stack: ['React', 'Node.js', 'Express', 'Python', 'PostgreSQL', 'vLLM', 'Azure', 'Docker'],
  },
  {
    id: 'deals',
    title: 'Enterprise features, from screen to release',
    place: 'Vitelis',
    role: 'Associate Software Engineer, June 2026 to present',
    story: 'I build features across an enterprise platform, from the screens people work in to the environments that keep releases safe. I was also a customer’s main contact during onboarding.',
    did: [
      ['Interactive board', 'Draggable cards, inline editing and one-click actions in Next.js and TypeScript.'],
      ['Caching and prefetching', 'Faster navigation, where a person’s own latest edit always wins over the cached copy.'],
      ['Staging, migrations and CI', 'A separate Supabase staging environment, PostgreSQL migrations with rollback scripts, and CI moved to Node.js 24.'],
      ['Customer onboarding', 'Gathered requirements, coordinated milestones and built a working portal prototype.'],
    ],
    full: [
      {group: 'Product features', points: [
        ['An interactive board', 'Built drag-and-drop, inline editing and one-click actions in Next.js and TypeScript, and fixed a regression that had broken dragging.'],
        ['Fast navigation without old data', 'Added page caching and idle-time prefetching. A cached list could bring back an old value, so I made a person’s own edits take priority.'],
        ['Research that’s easier to use', 'Worked on cascading filters, detailed views, a PDF brief and in-product help that explains what a score means.'],
        ['A consistent interface', 'Introduced light mode, kept the theme choice through sign-in, and worked on shared design tokens, contrast and loading states.'],
      ]},
      {group: 'Platform and releases', points: [
        ['Testing kept away from live data', 'Moved local and preview builds to a separate Supabase staging environment, with server-only configuration and explicit production checks.'],
        ['Database changes that can be undone', 'Worked on PostgreSQL migrations with rollback scripts, documented the schema and proposed how to normalize it.'],
        ['The right view for each audience', 'Reviewed access rules, worked on row-level security, and kept internal details out of customer-facing screens.'],
        ['Runtime and monitoring', 'Upgraded the app and its CI jobs to Node.js 24, removed unused tooling, and worked on performance monitoring with Vercel Speed Insights.'],
      ]},
      {group: 'Working with a customer', points: [
        ['Main contact for onboarding', 'Collected requirements and data, and coordinated milestones. My manager wrote that I “delivered every milestone on time.”'],
        ['A prototype people could react to', 'Built a portal prototype with an overview, analytics, search and filters, shaped around how the customer already worked.'],
        ['Matching records between systems', 'Designed an export that compares records, scores its confidence and sends unclear matches to a person. I checked the mapping on a sample; this was design work, not a live integration.'],
      ]},
    ],
    stack: ['Next.js', 'TypeScript', 'React', 'PostgreSQL', 'Supabase', 'Tailwind'],
  },
  {
    id: 'kitchen',
    title: 'A pantry app that reads a grocery photo',
    place: 'KitchenIQ',
    role: 'My own project, an iOS app in development',
    story: 'I cook a lot, and I wanted to plan meals around what was already in the kitchen. So I’m building an app that turns one photo of the groceries into a pantry you can edit.',
    fact: ['184', 'automated checks across the app, the service and the database'],
    link: {label: 'See the code', href: 'https://github.com/anchal-kakadia/kitchen-iq'},
    did: [
      ['Photo recognition', 'A FastAPI service reads the photo with OpenAI vision. Anything under 80% confidence is flagged for the user to check.'],
      ['Saving a scan', 'A PostgreSQL transaction locks the scan and saves the whole batch or nothing, so a retry can’t create duplicates.'],
      ['Household privacy', 'Supabase Auth, private photo storage and row-level security keep each home’s data separate.'],
      ['Tests on every pull request', 'GitHub Actions runs linting, type checks and tests. About 82% of lines are covered in the app and the service.'],
    ],
    full: [
      {group: 'The app', points: [
        ['React Native, Expo and TypeScript', 'Building camera input, scan review, pantry edits, weekly meal plans and shopping lists, with AI coding assistance.'],
        ['Meals from what’s at home', 'Wrote a ranking function that respects dietary restrictions, checks quantities and favors food that expires within three days.'],
        ['An assistant that asks first', 'It can propose pantry or meal-plan changes. The database rejects proposals that have expired or rely on an old pantry.'],
      ]},
      {group: 'Photo recognition', points: [
        ['A FastAPI vision service', 'Prepares each photo with Pillow, then uses OpenAI vision to read products, quantities and dates.'],
        ['Clear about uncertainty', 'Pydantic separates printed dates from estimates. Items under 80% confidence are flagged, and a poor photo prompts a retake.'],
        ['Testing the model, and the test', 'Compared whole and cropped photos on four images, and found a flaw in how the results were being scored.'],
      ]},
      {group: 'Data and quality', points: [
        ['Safe saves', 'Row locks and a single transaction mean a retry returns the first result, and one invalid item rolls back the batch.'],
        ['Household privacy', 'Supabase Auth, private image storage and PostgreSQL row-level security limit access to each household.'],
        ['184 automated checks', '96 for the app, 65 for the service and 23 for the database, with about 82% line coverage in the app and the service.'],
        ['Ready to run anywhere', 'Packaged the service in Docker with locked dependencies and a non-root user, and set up GitHub Actions. Real iPhone testing is still ahead.'],
      ]},
    ],
    stack: ['React Native', 'TypeScript', 'FastAPI', 'Python', 'Supabase', 'OpenAI', 'Docker', 'GitHub Actions'],
  },
];

// Two internships, told the same way in a smaller space.
export const early: World[] = [
  {
    id: 'voice',
    title: 'Loan intake by voice',
    place: 'Tailon Labs',
    role: 'Software Engineering Intern, May to July 2025',
    story: 'Loan forms are long. I built a voice agent that has a conversation instead, and turns the answers into structured data.',
    did: [
      ['Real-time voice agent', 'Built with HeyGen, WebSockets and Web Audio. The model got only the details each turn needed, to stay within prompt limits.'],
      ['Plaid integration', 'Added to a React and Express app with over 500 users.'],
    ],
    full: [{group: 'What I worked on', points: [
      ['A real-time voice agent', 'Built a loan intake agent with HeyGen, WebSockets and the Web Audio API that talks with people while collecting their details.'],
      ['Structured data from speech', 'Turned the conversation into structured user and loan information, managed on the backend.'],
      ['Memory for long conversations', 'Supplied the model with only the relevant details at each turn, so longer conversations stayed within prompt-size limits.'],
      ['Bank connections', 'Integrated Plaid into a React and Express application serving over 500 users.'],
    ]}],
    stack: ['WebSockets', 'React', 'Express', 'Plaid', 'LLMs'],
  },
  {
    id: 'orders',
    title: 'A checkout that works offline',
    place: 'MahiTech',
    role: 'Android Software Engineer Intern, January to May 2024',
    story: 'A shop can’t stop selling because the internet did. I built a touchscreen checkout app that kept taking orders and synced later.',
    did: [
      ['Billing and order entry', 'A Java app for Android touchscreens, with Firebase Authentication and the Google Maps SDK.'],
      ['Offline orders', 'Room saved each order on the device, and Firebase synced it once the connection returned.'],
    ],
    full: [{group: 'What I worked on', points: [
      ['A touchscreen point-of-sale app', 'Built billing and order entry in Java for devices running the Android Open Source Project.'],
      ['Orders that survive an outage', 'Stored orders locally with Room, so staff could keep working without a connection.'],
      ['Sync when back online', 'Used Firebase to send the saved changes once connectivity returned.'],
      ['Sign-in, maps and reviews', 'Integrated Firebase Authentication and the Google Maps SDK, and took part in code reviews.'],
    ]}],
    stack: ['Java', 'Android', 'Room', 'Firebase'],
  },
];

// Where new skills are sent. install.sh in to-learn-list/ fills this in.
// Until then, the local preview answers with a pretend "saved".
export const learnEndpoint: string = import.meta.env.VITE_LEARN_ENDPOINT || './learn-demo';

// The greeting beside my photo.
export const hello = 'Hi, I’m Anchal. Ask me an interview question.';

// Me at work, in the words of people I worked with.
export const traits = [
  {trait: 'Nobody has to chase me for an update', text: 'She communicated clearly and proactively with stakeholders on both sides, kept everyone aligned, and delivered every milestone on time.', by: 'Stefan Kaltenegger, managed Anchal directly at Vitelis'},
  {trait: 'My code holds up, week after week', text: 'Anchal is a diligent, focused developer who consistently delivers high-quality code.', by: 'Jerome Maleski, Research Scholar at NC State, managed Anchal directly'},
  {trait: 'I don’t need hand-holding', text: 'She works very well independently and meticulously meets the requirements defined for the assigned tasks.', by: 'Jacob Fosso Tande, Ph.D., Research Computing Architect, worked on the same team'},
];
export type Hobby = 'Cook' | 'Pickleball' | 'Run' | 'Sing' | 'Dance';
export const hobbies: [Hobby, string][] = [
  ['Cook', 'My cooking habit got so serious, it became an app.'],
  ['Pickleball', 'Fair warning: I will challenge you to a game.'],
  ['Run', 'The only runs I do without checking the logs.'],
  ['Sing', 'I sing. Luckily for my team, stand-ups have a mute button.'],
  ['Dance', 'Play a good song and I’m already on the floor.'],
];
