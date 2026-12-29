// The skill search: what I've used, what's close to it, and how a typed keyword finds either.
// Every claim here comes from my résumés or the public KitchenIQ code. Add a skill only with a story.
type Star = [situation: string, task: string, action: string, result: string];
export const stories: Record<string, {title: string; where: string; star: Star}> = {
  pipeline: {title: 'Interactive board', where: 'Vitelis', star: ['Business users need to see their work and change it in the same place.', 'Build a screen that feels direct, not like filling in a form.', 'I built an interactive board in Next.js and TypeScript, with items people can move and edit.', 'A change shows up right where the person made it.']},
  cache: {title: 'Fast, fresh pages', where: 'Vitelis', star: ['A fast page can also be an out-of-date page.', 'Make moving around quicker without hiding a change someone just made.', 'I used caching and prefetching, and made sure a person’s own latest change always wins.', 'Pages came back quickly, and people still saw their own work.']},
  staging: {title: 'Safe testing', where: 'Vitelis', star: ['New work needs a safe place to be tried.', 'Keep testing well away from live data.', 'I helped separate the test and live environments, with private settings kept off the browser.', 'The team can try a change without touching live data.']},
  privacy: {title: 'Right people, right details', where: 'Vitelis', star: ['Different people use the same product and shouldn’t all see the same things.', 'Show each person only what’s meant for them.', 'I reviewed what each view showed and removed details that didn’t belong there.', 'Views show what their audience needs, and no more.']},
  crm: {title: 'System integration', where: 'Vitelis', star: ['Two business systems rarely describe the same record in the same way.', 'Plan an exchange that wouldn’t mix records up.', 'I worked with the customer to map the fields, and designed a step where a person checks unclear matches.', 'The mapping was checked on a small sample. This was design work, not a live integration.']},
  portal: {title: 'Prototype', where: 'Vitelis', star: ['Requirements are hard to discuss when nobody can see them.', 'Turn a conversation into something people could react to.', 'I built a working prototype from customer and product requirements.', 'The discussion moved from ideas to a screen everyone could point at.']},
  onboarding: {title: 'Customer onboarding', where: 'Vitelis', star: ['A new enterprise customer was coming on board.', 'Keep both sides aligned as the single point of contact.', 'I communicated with stakeholders on both sides and kept everyone working from the same plan.', 'My manager, Stefan Kaltenegger, wrote that I “delivered every milestone on time.”']},
  spec: {title: 'Customer settings', where: 'NC State EnBiSys Lab', star: ['Each customer has its own rules for the same kind of product.', 'Let every customer keep its own settings.', 'I built the React and Express screens and a PostgreSQL migration, and wrote the steps for running it safely.', 'Customers can differ without needing separate copies. I addressed every point raised in code review.']},
  dashboards: {title: 'Quality dashboards', where: 'NC State EnBiSys Lab', star: ['Live numbers can mislead when there’s too little data behind them.', 'Build dashboards people can trust at a glance.', 'I built React and Node.js dashboards on live camera data, which hide a metric until both belts have at least 100 scans.', 'The dashboards serve 65 researchers and stakeholders.']},
  farm: {title: 'Planning tool', where: 'NC State EnBiSys Lab', star: ['A planning tool fit one farm, and another farm worked differently.', 'Support both without keeping two copies.', 'I moved each farm’s fields, cameras and sizing rules into shared configuration, and checked it against 3.2 million camera records.', 'It matched 98.9% of the records in a five-day sample. It’s tested locally, and not rolled out yet.']},
  sql: {title: 'Safer AI queries', where: 'NC State EnBiSys Lab', star: ['An AI assistant that queries data has to be trusted before it’s useful.', 'Make it stricter without breaking the questions people really ask.', 'I rebuilt the Python validator with scope-aware CTE checks and a PostgreSQL function allowlist.', 'It blocked all 47 restricted test queries and accepted all 35 valid ones.']},
  load: {title: 'Load study', where: 'NC State EnBiSys Lab, team study', star: ['The lab wanted to size hardware for running its own language model.', 'Create realistic load and find where the time goes.', 'I built the vLLM backend and a Python runner that simulates ten users, then matched all 4,585 requests to the server logs with a teammate.', 'The GPU used at most 8% of its memory. The development database was the bottleneck.']},
  azure: {title: 'Apps on Azure', where: 'NC State EnBiSys Lab', star: ['The lab’s web apps and database are hosted on Azure.', 'Ship features that work there, not only on my laptop.', 'I build and debug against that setup, and wrote the steps for a database change.', 'My dashboard work runs on Azure. A teammate leads the infrastructure itself.']},
  voice: {title: 'Voice agent', where: 'Tailon Labs', star: ['Long forms are tiring, and people explain things better out loud.', 'Hold a natural conversation and still collect complete information.', 'I built a voice agent with WebSockets and Web Audio, and gave the language model only what it needed at each turn.', 'The agent could hold a longer conversation and return structured answers.']},
  plaid: {title: 'Plaid', where: 'Tailon Labs', star: ['A React and Express app needed to connect to people’s bank data.', 'Add a third-party service without disrupting existing users.', 'I integrated Plaid into the app.', 'The app served over 500 users.']},
  pos: {title: 'Offline orders', where: 'MahiTech', star: ['Shop staff had to take orders even when the internet dropped.', 'Build a point-of-sale app that keeps working offline.', 'I wrote it in Java for Android, storing orders on the device with Room and syncing them with Firebase.', 'Staff could record orders offline and sync them later.']},
  mobile: {title: 'Phone app', where: 'KitchenIQ, personal project', star: ['Typing groceries into an app is slow, so people give up.', 'Turn one photo into a pantry list people can correct.', 'I’m building a React Native and Expo app, with AI coding assistance, for camera input, scan review, pantry edits and meal plans.', '96 mobile checks pass. It’s in development, with real iPhone testing still ahead.']},
  vision: {title: 'Photo scans', where: 'KitchenIQ, personal project', star: ['A photo model can guess wrong, and a wrong guess shouldn’t become someone’s pantry.', 'Use AI recognition but keep the person in charge.', 'I built a FastAPI service around OpenAI vision. Pydantic checks every result, and anything under 80% confidence is marked for review.', 'Nothing is saved until the user confirms. I also compared whole and cropped photos on four images and found a flaw in how results were scored.']},
  saves: {title: 'Safe saves', where: 'KitchenIQ, personal project', star: ['A phone can lose its connection right after saving, then try again.', 'Make sure a retry never creates duplicates.', 'I wrote PostgreSQL transactions with row locks, so a batch saves once or not at all.', 'Tests cover confirmation, rollback and keeping each household’s data separate.']},
  tests: {title: '184 checks', where: 'KitchenIQ, personal project', star: ['The app, service and database can each break the others.', 'Catch that before it reaches a release.', 'I tested the app with Jest, the service with pytest, and the database rules against a local PostgreSQL.', '184 automated checks pass: 96 mobile, 65 service and 23 database.']},
  ci: {title: 'Release checks', where: 'KitchenIQ, personal project', star: ['Checks only help if they run every time.', 'Make every change prove itself before it merges.', 'I set up GitHub Actions to check the branch route, then run linting, type checks and tests on pull requests.', 'The release branch passes the full pipeline.']},
  docker: {title: 'Service image', where: 'KitchenIQ, personal project', star: ['The Python vision service has to behave the same on any machine.', 'Package it so setup never depends on my laptop.', 'I wrote a Docker image with locked dependencies and a non-root user that starts the API.', 'The service is ready to run as a container. It isn’t in production yet.']},
  aitools: {title: 'AI tools', where: 'Vitelis, NC State and KitchenIQ', star: ['AI coding tools are fast, but a confident suggestion can still be wrong.', 'Get the speed without lowering the bar.', 'I use Cursor and Claude Code to trace unfamiliar code, plan small changes and propose tests, then review and run everything myself.', 'One example is the SQL safety work: 82 test queries decided whether the change was good, not the tool.']},
};

export type Skill = {name: string; words: string[]; level: 'Everyday work' | 'Used on the job' | 'Personal project'; headline: string; story: string; also?: string[]};
const D = 'Everyday work', J = 'Used on the job', P = 'Personal project';
export const skills: Skill[] = [
  {name: 'React', words: ['react', 'reactjs', 'frontend', 'front end', 'ui development'], level: D, headline: 'I use React in both of my current jobs, and used it in my 2025 internship', story: 'dashboards', also: ['pipeline', 'spec']},
  {name: 'Next.js', words: ['nextjs', 'next', 'server side rendering', 'ssr'], level: D, headline: 'Next.js is what I build with at Vitelis', story: 'cache', also: ['pipeline']},
  {name: 'TypeScript', words: ['typescript', 'ts'], level: D, headline: 'TypeScript is my main language at Vitelis, and KitchenIQ’s app is built in it', story: 'pipeline', also: ['mobile']},
  {name: 'JavaScript', words: ['javascript', 'js', 'es6', 'ecmascript'], level: D, headline: 'JavaScript runs through all my web work, from browser to server', story: 'dashboards', also: ['voice']},
  {name: 'Python', words: ['python', 'python3'], level: D, headline: 'I use Python at NC State for AI and SQL safety work, and in KitchenIQ’s service', story: 'sql', also: ['load', 'vision']},
  {name: 'SQL and PostgreSQL', words: ['sql', 'postgresql', 'postgres', 'psql', 'relational database', 'rdbms', 'database', 'databases', 'database design', 'data modeling'], level: D, headline: 'I’ve worked with PostgreSQL in both current jobs and my own project', story: 'spec', also: ['saves', 'sql']},
  {name: 'Node.js', words: ['nodejs', 'node', 'backend', 'back end', 'server side'], level: D, headline: 'Node.js is the backend for my dashboard work at NC State', story: 'dashboards', also: ['spec']},
  {name: 'Express', words: ['express', 'expressjs', 'mern'], level: J, headline: 'I’ve built Express APIs at NC State and worked in an Express app at Tailon Labs', story: 'spec', also: ['plaid']},
  {name: 'REST APIs', words: ['rest', 'rest api', 'restful', 'restful api', 'api', 'apis', 'api design', 'api development', 'web services'], level: D, headline: 'I build and connect APIs in every role I’ve had since 2025', story: 'spec', also: ['load', 'vision']},
  {name: 'FastAPI', words: ['fastapi', 'pydantic'], level: P, headline: 'I built KitchenIQ’s whole vision service in FastAPI', story: 'vision'},
  {name: 'Full-stack development', words: ['full stack', 'fullstack', 'full stack development', 'web development', 'web'], level: D, headline: 'I work from database to screen in both current jobs', story: 'spec', also: ['pipeline']},
  {name: 'React Native', words: ['react native', 'expo', 'mobile', 'mobile development', 'mobile app', 'ios', 'cross platform'], level: P, headline: 'I’m building an iOS app with React Native and Expo', story: 'mobile', also: ['pos']},
  {name: 'Java', words: ['java', 'j2ee', 'core java'], level: J, headline: 'I used Java for five months as an Android engineering intern', story: 'pos'},
  {name: 'Android', words: ['android', 'android development', 'room', 'firebase'], level: J, headline: 'I built an offline Android app during a five-month internship', story: 'pos'},
  {name: 'Supabase', words: ['supabase', 'row level security', 'rls'], level: D, headline: 'Supabase is the backend for my own app, and I’ve used it at work', story: 'staging', also: ['saves']},
  {name: 'Azure', words: ['azure', 'microsoft azure', 'cloud', 'cloud computing', 'cloud platform'], level: J, headline: 'The apps I build at NC State run on Azure', story: 'azure', also: ['spec']},
  {name: 'Docker', words: ['docker', 'dockerfile', 'container', 'containers', 'containerization', 'containerisation', 'docker compose'], level: P, headline: 'I packaged KitchenIQ’s service with Docker', story: 'docker'},
  {name: 'CI/CD', words: ['cicd', 'ci', 'cd', 'github actions', 'continuous integration', 'continuous delivery', 'continuous deployment', 'devops'], level: P, headline: 'I set up the automated release checks for KitchenIQ', story: 'ci', also: ['staging']},
  {name: 'Automated testing', words: ['testing', 'test', 'tests', 'unit testing', 'unit tests', 'integration testing', 'automated testing', 'test automation', 'jest', 'pytest', 'qa', 'debugging'], level: P, headline: 'I back my own project with 184 automated checks', story: 'tests', also: ['sql']},
  {name: 'LLMs and AI', words: ['llm', 'llms', 'ai', 'genai', 'gen ai', 'generative ai', 'artificial intelligence', 'large language models', 'applied ai', 'ai agents', 'ai agent', 'agents', 'agentic', 'prompt engineering', 'chatbot', 'text to sql', 'gpt', 'ai engineering'], level: D, headline: 'I’ve built around language models at a lab, an internship and at home', story: 'sql', also: ['voice', 'load', 'vision']},
  {name: 'OpenAI and computer vision', words: ['openai', 'openai api', 'computer vision', 'vision', 'image recognition', 'ocr'], level: P, headline: 'KitchenIQ reads grocery photos with OpenAI vision', story: 'vision'},
  {name: 'vLLM and model serving', words: ['vllm', 'ollama', 'open webui', 'openwebui', 'model serving', 'inference', 'self hosted llm', 'gpu'], level: J, headline: 'I built the vLLM backend for a hardware study at NC State', story: 'load'},
  {name: 'AI coding tools', words: ['cursor', 'claude code', 'claude', 'copilot', 'github copilot', 'ai coding tools', 'ai assisted development', 'codex'], level: D, headline: 'I work with Cursor and Claude Code, and I check what they write', story: 'aitools'},
  {name: 'WebSockets and real-time', words: ['websocket', 'websockets', 'real time', 'realtime', 'web audio', 'voice', 'voice ai', 'speech'], level: J, headline: 'I built a live voice agent with WebSockets during an internship', story: 'voice'},
  {name: 'Third-party integrations', words: ['integration', 'integrations', 'third party apis', 'plaid', 'fintech', 'system integration'], level: J, headline: 'I’ve connected outside services and planned a CRM integration', story: 'plaid', also: ['crm']},
  {name: 'CRM integration', words: ['crm'], level: J, headline: 'I designed how records should move between two business systems', story: 'crm', also: ['portal']},
  {name: 'Multi-tenant SaaS', words: ['saas', 'multi tenant', 'multitenant', 'multi tenancy', 'b2b', 'b2b saas', 'enterprise saas'], level: D, headline: 'I build features for a multi-tenant enterprise product', story: 'pipeline', also: ['privacy', 'staging']},
  {name: 'Caching and performance', words: ['caching', 'cache', 'performance', 'performance optimization', 'scalability', 'optimization', 'prefetching'], level: J, headline: 'I’ve made pages quicker at Vitelis and traced a load bottleneck at NC State', story: 'cache', also: ['load']},
  {name: 'Load testing', words: ['load testing', 'stress testing', 'performance testing', 'benchmarking', 'concurrency', 'log analysis'], level: J, headline: 'I built the load runner that found our bottleneck at NC State', story: 'load'},
  {name: 'Data pipelines and large datasets', words: ['data pipeline', 'data pipelines', 'etl', 'data engineering', 'big data', 'data analysis', 'data analytics', 'data processing', 'data'], level: J, headline: 'I’ve turned millions of packing-line records into planning answers', story: 'farm', also: ['dashboards']},
  {name: 'Dashboards and data visualization', words: ['dashboard', 'dashboards', 'data visualization', 'data visualisation', 'charts', 'reporting', 'highcharts', 'analytics', 'business intelligence', 'bi'], level: D, headline: 'My dashboards serve 65 researchers and stakeholders', story: 'dashboards', also: ['portal']},
  {name: 'Privacy and security', words: ['security', 'privacy', 'data privacy', 'access control', 'application security'], level: J, headline: 'I think about who should see what, and test it', story: 'privacy', also: ['sql', 'staging']},
  {name: 'HTML, CSS and Tailwind', words: ['html', 'css', 'html5', 'css3', 'html css', 'tailwind', 'tailwind css', 'tailwindcss', 'responsive design'], level: D, headline: 'HTML and CSS are part of my daily work, with Tailwind at Vitelis', story: 'pipeline', also: ['portal']},
  {name: 'Git and code review', words: ['git', 'github', 'version control', 'code review', 'code reviews', 'pull requests', 'teamwork', 'collaboration'], level: D, headline: 'I work through reviewed pull requests in both current jobs', story: 'spec', also: ['ci']},
  {name: 'Working with customers', words: ['customer facing', 'client facing', 'customer', 'customers', 'stakeholder', 'stakeholders', 'stakeholder management', 'communication', 'communication skills', 'forward deployed', 'forward deployed engineer', 'fde', 'solutions engineering', 'customer success', 'requirements gathering', 'leadership', 'ownership'], level: D, headline: 'I’ve been a major customer’s single point of contact', story: 'onboarding', also: ['portal', 'dashboards']},
  {name: 'Prototyping', words: ['prototype', 'prototyping', 'product', 'product engineering', 'product development', 'mvp', 'product thinking'], level: J, headline: 'I turn customer requirements into prototypes people can try', story: 'portal', also: ['farm']},
];

// Not on my résumé, but close to something that is. `base` names a skill above.
export type Related = {name: string; words: string[]; base: string; bridge: string; next: string};
export const related: Related[] = [
  {name: 'AWS', words: ['aws', 'amazon web services', 'ec2', 's3', 'rds', 'lambda', 'aws lambda', 'cloudfront', 'ecs', 'amazon'], base: 'Azure', bridge: 'Both host apps, databases and files. Azure App Service and hosted PostgreSQL do the jobs that Elastic Beanstalk and RDS do on AWS.', next: 'AWS’s own names, permissions and tools'},
  {name: 'Google Cloud', words: ['gcp', 'google cloud', 'google cloud platform', 'cloud run'], base: 'Azure', bridge: 'Both host apps and managed PostgreSQL, so deploying, configuring and debugging in the cloud carries over.', next: 'Google’s own services and permissions'},
  {name: 'Kubernetes', words: ['kubernetes', 'k8s', 'helm', 'openshift', 'eks', 'aks'], base: 'Docker', bridge: 'Kubernetes runs containers, and I already build them.', next: 'running many containers together, and keeping them healthy'},
  {name: 'Terraform', words: ['terraform', 'infrastructure as code', 'iac', 'ansible', 'pulumi', 'cloudformation'], base: 'CI/CD', bridge: 'Both describe setup in files that are reviewed and repeatable, like my GitHub Actions checks.', next: 'describing cloud resources the same way'},
  {name: 'Jenkins and other CI tools', words: ['jenkins', 'circleci', 'gitlab ci', 'gitlab', 'travis', 'azure devops', 'bamboo'], base: 'CI/CD', bridge: 'The steps are the same ones I set up in GitHub Actions: lint, check types, test, then allow the merge.', next: 'that tool’s setup format'},
  {name: 'Angular', words: ['angular', 'angularjs'], base: 'React', bridge: 'Both build pages from components, state and events, and Angular uses TypeScript, which I write daily.', next: 'Angular’s services and templates'},
  {name: 'Vue', words: ['vue', 'vuejs', 'nuxt', 'svelte', 'sveltekit', 'solidjs'], base: 'React', bridge: 'Components, props and state work in a similar way.', next: 'its own templates and way of tracking changes'},
  {name: 'Redux', words: ['redux', 'zustand', 'mobx', 'state management', 'react query'], base: 'React', bridge: 'I’ve handled tricky state in React, where fast pages still had to show the latest change.', next: 'the library’s own patterns'},
  {name: 'Django or Flask', words: ['django', 'flask', 'django rest framework'], base: 'FastAPI', bridge: 'All three build web services in Python, with routes, validation and tests.', next: 'the framework’s own conventions'},
  {name: 'Spring Boot', words: ['spring', 'spring boot', 'springboot', 'hibernate', 'jpa'], base: 'Java', bridge: 'I’ve built an app in Java, and I build APIs in Node.js and Python.', next: 'bringing the two together the Spring way'},
  {name: 'Kotlin', words: ['kotlin', 'jetpack compose'], base: 'Android', bridge: 'Kotlin runs beside Java on Android, using the same platform I built on.', next: 'Kotlin’s syntax and coroutines'},
  {name: 'Swift', words: ['swift', 'swiftui', 'objective c', 'xcode'], base: 'React Native', bridge: 'I’m already building for iOS, so the platform’s permissions, camera and testing are familiar.', next: 'writing native Swift screens'},
  {name: 'Flutter', words: ['flutter', 'dart'], base: 'React Native', bridge: 'Both build phone apps from one codebase with components.', next: 'Dart and Flutter’s widgets'},
  {name: 'C# and .NET', words: ['csharp', 'dotnet', 'asp dotnet', 'dotnet core', 'c sharp'], base: 'TypeScript', bridge: 'TypeScript and C# share a designer and many ideas about types, and I’ve also written Java.', next: '.NET’s libraries and tools'},
  {name: 'Go', words: ['go', 'golang'], base: 'Node.js', bridge: 'I already build and load-test backend services, and that thinking doesn’t depend on the language.', next: 'Go’s syntax and concurrency'},
  {name: 'C++ or Rust', words: ['cplusplus', 'c', 'rust', 'c programming'], base: 'Java', bridge: 'I’ve used a typed, compiled language in Java, so types and structure carry over.', next: 'managing memory directly, which is a real step up'},
  {name: 'Ruby on Rails', words: ['ruby', 'rails', 'ruby on rails'], base: 'Express', bridge: 'Routes, controllers and database models work the same way in the APIs I build.', next: 'Rails conventions'},
  {name: 'PHP or Laravel', words: ['php', 'laravel', 'wordpress'], base: 'Express', bridge: 'Both handle web requests on a server and talk to a SQL database.', next: 'PHP itself and its frameworks'},
  {name: 'MySQL and SQL Server', words: ['mysql', 'sql server', 'mssql', 'oracle database', 'oracle', 'sqlite', 'mariadb', 'pl sql', 't sql'], base: 'SQL and PostgreSQL', bridge: 'Tables, joins, transactions and migrations carry over almost entirely.', next: 'small differences in syntax and tools'},
  {name: 'MongoDB', words: ['mongodb', 'mongo', 'nosql', 'dynamodb', 'cassandra', 'firestore', 'cosmos db'], base: 'Android', bridge: 'I’ve synced app data through Firebase, which also isn’t built around SQL tables.', next: 'designing documents and queries for it'},
  {name: 'Redis', words: ['redis', 'memcached'], base: 'Caching and performance', bridge: 'I’ve handled the hard part of caching, which is knowing when saved data is out of date.', next: 'running a shared cache on a server'},
  {name: 'Elasticsearch', words: ['elasticsearch', 'elastic search', 'opensearch', 'solr'], base: 'SQL and PostgreSQL', bridge: 'I’ve built search and filters into tools people use at work.', next: 'search indexes and ranking'},
  {name: 'Snowflake and BigQuery', words: ['snowflake', 'bigquery', 'redshift', 'databricks', 'data warehouse', 'dbt'], base: 'SQL and PostgreSQL', bridge: 'They’re queried in SQL, which I use in both jobs.', next: 'how warehouses store data and charge for queries'},
  {name: 'Spark and Airflow', words: ['spark', 'pyspark', 'apache spark', 'airflow', 'apache airflow', 'hadoop'], base: 'Data pipelines and large datasets', bridge: 'I’ve worked in Python and SQL with millions of records and looked closely at missing data.', next: 'spreading that work over many machines'},
  {name: 'Kafka', words: ['kafka', 'apache kafka', 'rabbitmq', 'message queue', 'event driven', 'sqs', 'pub sub', 'kinesis'], base: 'WebSockets and real-time', bridge: 'I’ve handled live streams of messages, where order and lost connections matter.', next: 'durable queues shared between services'},
  {name: 'Microservices', words: ['microservices', 'microservice', 'distributed systems', 'system design', 'service oriented architecture'], base: 'REST APIs', bridge: 'KitchenIQ already splits the app, a Python service and the database behind clear APIs.', next: 'running many services at a larger scale'},
  {name: 'GraphQL', words: ['graphql', 'apollo', 'trpc', 'grpc'], base: 'REST APIs', bridge: 'The same questions apply: what data to expose, to whom, and how to check it.', next: 'its schemas and tools'},
  {name: 'RAG and LangChain', words: ['rag', 'retrieval augmented generation', 'langchain', 'langgraph', 'llamaindex', 'vector database', 'pinecone', 'embeddings', 'pgvector', 'mcp'], base: 'LLMs and AI', bridge: 'I’ve given models the right context at the right time, and checked what they return.', next: 'retrieval with embeddings and vector search'},
  {name: 'PyTorch and machine learning', words: ['pytorch', 'tensorflow', 'machine learning', 'ml', 'deep learning', 'scikit learn', 'keras', 'fine tuning', 'nlp', 'hugging face', 'data science', 'pandas', 'numpy'], base: 'vLLM and model serving', bridge: 'I’ve run, load-tested and evaluated models built by others, in Python.', next: 'training models, which I haven’t done at work'},
  {name: 'Anthropic and Gemini APIs', words: ['anthropic', 'anthropic api', 'claude api', 'gemini', 'bedrock', 'azure openai', 'mistral', 'llama'], base: 'OpenAI and computer vision', bridge: 'Prompts, structured results and confidence checks carry over from my OpenAI work.', next: 'each provider’s API details'},
  {name: 'Salesforce and HubSpot', words: ['salesforce', 'hubspot', 'apex', 'dynamics 365', 'sap', 'erp', 'servicenow', 'workday'], base: 'CRM integration', bridge: 'Accounts, opportunities, field mapping and messy matches are problems I’ve already worked through for a CRM integration.', next: 'that platform’s own setup and APIs'},
  {name: 'Stripe and payments', words: ['stripe', 'payments', 'paypal', 'braintree', 'twilio', 'sendgrid'], base: 'Third-party integrations', bridge: 'I’ve integrated Plaid, another service where errors and sensitive data need care.', next: 'that service’s events and edge cases'},
  {name: 'Tableau and Power BI', words: ['tableau', 'power bi', 'powerbi', 'looker', 'grafana', 'd3', 'd3js', 'excel'], base: 'Dashboards and data visualization', bridge: 'I’ve built dashboards from scratch, including deciding when not to show a number.', next: 'the tool’s own editor'},
  {name: 'Datadog and Sentry', words: ['datadog', 'sentry', 'new relic', 'splunk', 'prometheus', 'cloudwatch', 'opentelemetry', 'observability', 'monitoring'], base: 'Load testing', bridge: 'I’ve matched client and server logs by hand to find a slowdown, so I know what these tools are for.', next: 'setting up the tool and its alerts'},
  {name: 'Cypress and Playwright', words: ['cypress', 'playwright', 'selenium', 'junit', 'vitest', 'mocha', 'e2e', 'end to end testing', 'testng'], base: 'Automated testing', bridge: 'I already write automated tests with Jest and pytest.', next: 'that tool’s way of driving a browser or running tests'},
  {name: 'Test-driven development', words: ['tdd', 'test driven development', 'bdd'], base: 'Automated testing', bridge: 'I write automated tests as part of building, though I don’t always write them first.', next: 'the discipline of starting with the test'},
  {name: 'Login and identity', words: ['oauth', 'oauth2', 'sso', 'saml', 'jwt', 'authentication', 'auth0', 'okta', 'rbac', 'authorization'], base: 'Supabase', bridge: 'I’ve used Supabase’s login and access rules to keep each household’s data separate.', next: 'connecting company-wide sign-in'},
  {name: 'Linux and shell', words: ['linux', 'unix', 'bash', 'shell', 'shell scripting', 'powershell'], base: 'Docker', bridge: 'My Docker images run on Linux, and the command line is part of my day.', next: 'deeper server administration'},
  {name: 'Agile', words: ['agile', 'scrum', 'kanban', 'jira', 'agile development', 'sprint'], base: 'Git and code review', bridge: 'I work in small, reviewed changes with both of my teams.', next: 'your team’s own rhythm'},
  {name: 'Figma and UX design', words: ['figma', 'ux', 'ui ux', 'user experience', 'accessibility', 'a11y', 'wcag', 'sketch'], base: 'Prototyping', bridge: 'I prototype interfaces in code and shape them around what people need.', next: 'dedicated design tools and research methods'},
];

// Questions a keyword box shouldn't answer.
const personal = ['visa', 'sponsorship', 'h1b', 'opt', 'stem opt', 'green card', 'citizenship', 'citizen', 'clearance', 'security clearance', 'salary', 'compensation', 'relocation', 'notice period', 'age'];
// Everyday words: trust these only when the search is short.
const everyday = new Set(['go', 'c', 'rest', 'express', 'next', 'node', 'spring', 'swift', 'rust', 'room', 'voice', 'vision', 'web', 'data', 'product', 'test', 'tests', 'customer', 'customers', 'cursor', 'cd', 'ci', 'shell', 'ts', 'js', 'agents', 'ownership', 'oracle', 'performance', 'opt', 'age', 'excel', 'spark', 'sketch', 'reporting', 'integration', 'mobile', 'monitoring', 'optimization', 'bi', 'llama']);
const filler = new Set('a an the and or of in with for to my your you have has do does did is are any some good strong software tool tools tooling technology technologies tech skill skills experience experienced knowledge expertise developer development engineer engineering programming programmer language languages framework library platform service services proficiency proficient familiar familiarity hands on using used use work worked working years year basic advanced senior junior'.split(' '));

export const tidy = (text: string) => ` ${text.toLowerCase()
  .replace(/c\+\+/g, 'cplusplus').replace(/c#/g, 'csharp').replace(/(^|[^a-z])\.net\b/g, '$1dotnet').replace(/\bci\s*\/\s*cd\b/g, 'cicd')
  .replace(/\.js\b/g, 'js').replace(/\b(node|react|next|vue|express|angular) js\b/g, '$1js').replace(/[’']/g, '').replace(/[^a-z0-9]+/g, ' ').trim()} `;

const distance = (a: string, b: string) => {
  const d = Array.from({length: a.length + 1}, (_, i) => [i, ...Array(b.length).fill(0)] as number[]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) {
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
  }
  return d[a.length][b.length];
};

export type Hit = {kind: 'have'; skill: Skill} | {kind: 'near'; skill: Related} | {kind: 'ask'; name: string} | {kind: 'new'; name: string};
const entries = [
  ...skills.flatMap(skill => skill.words.map(w => ({word: tidy(w).trim(), hit: {kind: 'have', skill} as Hit}))),
  ...related.flatMap(skill => skill.words.map(w => ({word: tidy(w).trim(), hit: {kind: 'near', skill} as Hit}))),
  ...personal.map(w => ({word: tidy(w).trim(), hit: {kind: 'ask', name: w} as Hit})),
].sort((a, b) => b.word.length - a.word.length);
const label = (h: Hit) => 'skill' in h ? h.skill.name : h.kind;

function findIn(part: string): Hit[] {
  let text = tidy(part);
  const isShort = text.trim().split(' ').length <= 4;
  const found: {at: number; hit: Hit}[] = [];
  const add = (at: number, hit: Hit) => { if (!found.some(f => label(f.hit) === label(hit))) found.push({at, hit}); };
  // Longest phrases first, each used once, so "react native" isn't also read as "react".
  for (const {word, hit} of entries) {
    if (!isShort && everyday.has(word)) continue;
    const at = text.indexOf(` ${word} `);
    if (at < 0) continue;
    add(at, hit);
    text = text.replaceAll(` ${word} `, ` ${'_'.repeat(word.length)} `);
  }
  // A small typo is fine: "kuberntes", "postgress".
  if (!found.length && isShort) {
    const joined = text.trim().replaceAll(' ', '');
    for (const token of new Set([joined, ...text.trim().split(' ')])) {
      if (token.length < 5 || filler.has(token)) continue;
      const allowed = token.length < 8 ? 1 : 2;
      const best = entries.filter(e => e.word.length >= 5 && e.word[0] === token[0] && !e.word.includes(' '))
        .map(e => ({e, d: distance(token, e.word)})).filter(x => x.d <= allowed).sort((a, b) => a.d - b.d)[0];
      if (best) { add(0, best.e.hit); break; }
    }
  }
  return found.sort((a, b) => a.at - b.at).map(f => f.hit);
}

export function lookup(query: string): Hit[] {
  const out: Hit[] = [];
  for (const part of query.split(/[,;\n|]|\s(?:and|or|&)\s/i)) {
    if (!part.trim()) continue;
    const hits = findIn(part);
    if (hits.length) hits.forEach(h => { if (!out.some(o => label(o) === label(h))) out.push(h); });
    else {
      const kept = part.trim().split(/\s+/).filter(w => !filler.has(w.toLowerCase().replace(/[^a-z]/g, '')) || /[+#.\d]/.test(w));
      // Unknown words count as a new skill only when they read like one, not like a sentence.
      if (kept.length && kept.length <= 3 && /[\p{L}]/u.test(kept.join(''))) out.push({kind: 'new', name: kept.join(' ').slice(0, 40)});
    }
  }
  return out.slice(0, 12);
}

// Skills people often ask about.
export const popular = ['React', 'TypeScript', 'Python', 'SQL', 'AWS', 'Docker', 'LLMs', 'REST APIs', 'Kubernetes', 'Java', 'CI/CD', 'Customer facing'];
