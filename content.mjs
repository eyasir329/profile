// Everything the site says. Edit here, then run: node build.mjs
const gh = (r) => `https://github.com/eyasir329/${r}`;

export const me = {
  name: 'Eyasir Ahamed',
  role: 'Software engineer',
  email: 'eyasir329@gmail.com',
  site: 'https://eyasir329.github.io/profile/',
  links: [
    ['GitHub', 'https://github.com/eyasir329'],
    ['LinkedIn', 'https://www.linkedin.com/in/eyasir329/'],
    ['Codeforces', 'https://codeforces.com/profile/eyasir329'],
    ['LeetCode', 'https://leetcode.com/u/eyasir329/'],
    ['AtCoder', 'https://atcoder.jp/users/eyasir329'],
    ['CodeChef', 'https://www.codechef.com/users/eyasir329'],
  ],
};

// line: projects | socratic | study. body blocks: [heading, paragraph | list | {rows} | {bars} | {code}]
export const stops = [
  {
    slug: 'neupc', line: 'projects', name: 'NEUPC', when: 'February to October 2026', role: 'Lead developer',
    short: 'The platform of my university’s programming club',
    blurb: 'The platform behind Netrokona University Programming Club. Six kinds of member each get their own workspace, and practice on 41+ online judges flows into one leaderboard.',
    points: ['Access rules live in PostgreSQL, so a mistake on a page can’t leak someone’s data', 'A browser extension collects results from judges that have no public API', 'An AI assistant gives hints instead of answers'],
    built: ['Next.js 16', 'React 19', 'Supabase', 'PostgreSQL', 'Auth.js', 'Tailwind CSS', 'TipTap', 'CodeMirror'],
    links: [['Visit the site', 'https://neupc.vercel.app'], ['Read the code', gh('NEUPC')]],
    img: ['neupc', 1280, 663, 'The NEUPC home page: the words Code, Compete, Create beside a globe of connected topics'],
    body: [
      ['Six roles, one club', 'A guest, a mentor and an admin need different things from the same club. Each role has its own set of pages, 98 in total, and sees only what it works with.'],
      ['', { bars: [['Admin', 24], ['Executive', 23], ['Advisor', 16], ['Member', 15], ['Mentor', 13], ['Guest', 7]], unit: 'pages', max: 24, note: 'Pages in the code for each role' }],
      ['Tracking practice', ['Submissions, ratings and contests come in from 41+ online judges', 'A Chrome and Firefox extension does the collecting, together with scheduled jobs', 'Members see a rating history, an activity heatmap, streaks and a solve count for each judge', 'The whole club shares one leaderboard']],
      ['An assistant that teaches', ['It reads a member’s solution and explains what works and what doesn’t', 'Tutor mode gives a hint and leaves the solving to the member', 'When one AI provider fails, it moves to the next one', 'Code in 10+ languages runs in the browser']],
      ['Running the club', ['Bootcamps with enrolment, protected video lessons, exams and progress tracking', 'Direct, group and support chat in real time', 'A forum with voting, threaded replies and accepted solutions', 'Mentors, session notes and weekly tasks', 'A planner that syncs both ways with Google Calendar, Google Tasks and Todoist', 'Events, blogs, a gallery, roadmaps, certificates anyone can verify, and budgets with approval']],
      ['How it stays safe', 'PostgreSQL Row-Level Security decides who can read and write each row. On top of that, every server action checks the role again, input is validated with Zod, and requests are rate limited. PostHog and Sentry watch the live site.'],
    ],
  },
  {
    slug: 'profile-system', line: 'projects', name: 'Profile System', when: 'November 2026', role: 'Developer',
    short: 'A private member register for a research lab',
    blurb: 'A private register for a research lab. Students keep their theses, papers and awards up to date, and teachers read everyone’s in one searchable sheet.',
    points: ['Sign-up by invitation only, with two-factor sign-in', 'Runs in two Docker containers, with nothing to build'],
    built: ['PHP 8.3', 'MariaDB', 'Tailwind CSS', 'Alpine.js', 'Docker'],
    links: [['Read the code', gh('profile_system')]],
    body: [
      ['Three roles', { rows: [['Student', 'Fills in lab details, and adds theses, publications and awards'], ['Teacher', 'Reads every student in one searchable sheet, and keeps the lab’s templates, open data and code'], ['Admin', 'Invites people, assigns roles, and deactivates or restores accounts']] }],
      ['', 'One person can hold several roles and switch between them from the top bar. What they may do follows the role they are acting as.'],
      ['It follows how the lab already works', 'The lab kept its records in workbooks. The fields and sheets of the site are laid out like those workbooks, including Japanese names and enrolment months, so nobody has to learn a new form.'],
      ['Accounts and safety', ['Two-factor sign-in with backup codes', 'Limits on repeated sign-in attempts, and protection against forged requests (CSRF)', 'A deactivated account can come back within 30 days', 'Light and dark themes']],
    ],
  },
  {
    slug: 'surveillance-car', line: 'projects', name: 'Surveillance Car', when: '2024 to 2025', role: 'Builder',
    short: 'A camera car you drive from a web page',
    blurb: 'A Wi-Fi car with a camera that pans and tilts. You drive it from a web page by touch, mouse or keyboard.',
    points: ['Stops by itself 0.6 seconds after the connection drops', 'A simulator runs the whole system without the car'],
    built: ['ESP32-CAM', 'Arduino C++', 'Node.js', 'Python', 'Docker'],
    links: [['Read the code', gh('surveillanceCar_using_esp32')]],
    img: ['surveillance-car', 900, 912, 'The finished car: a four-wheel chassis with lit headlights, an ESP32 camera on a pan-tilt mount and a large antenna'],
    img2: ['car-dashboard', 900, 909, 'The dashboard in a browser: a live view of a road, with camera controls and drive controls below it'],
    body: [
      ['How it fits together', 'The browser talks only to a small Node.js server. The server checks each command, passes it to the car over Wi-Fi, and passes the live video back. It uses no npm packages.'],
      ['Stopping safely', 'Holding a drive button repeats the command about every 200 ms, and letting go sends a stop. Commands go one at a time, so an old “forward” can’t arrive after a “stop”. If commands stop coming because a tab was closed or Wi-Fi was lost, the car stops its motor after 600 ms.'],
      ['Driving without the car', 'The simulator is written in Python and speaks the same protocol as the car. It draws a road that follows the steering, speed and camera angle. The picture of the dashboard on this page was taken with it.'],
      ['Parts', ['ESP32-CAM board with an external antenna', 'L298N motor driver and a DC motor', 'Three servos: steering, camera pan and camera tilt', 'Four-wheel chassis with battery and headlights']],
      ['What it can’t do', 'One person can watch the video at a time, and the car doesn’t drive itself. It started as a third-year microcontroller lab project, and the repository keeps five earlier versions of the driving code.'],
    ],
  },
  {
    slug: 'contest-env', line: 'projects', name: 'contest_env', when: '2025', role: 'Maintainer',
    short: 'Turns lab computers into contest machines',
    blurb: 'One command turns a lab computer into a contest machine: the judge’s website opens, and everything else is closed. Maintained for the club and based on the open-source MDPC project.',
    points: ['Blocks other sites, AI tools, USB sticks and Bluetooth', 'A verify command proves each rule before the contest starts'],
    built: ['Bash', 'Squid', 'nftables', 'systemd', 'polkit', 'GitHub Actions'],
    links: [['Read the code', gh('contest_env')], ['See MDPC, the project it’s based on', 'https://github.com/ShazidMashrafi/MDPC']],
    body: [
      ['One command on, one command off', { code: `$ sudo cmanager restrict      # contest mode on
$ sudo cmanager verify        # prove it works
  PASS  allowed site reachable (https://codeforces.com)
  PASS  other site blocked (https://example.com)
  PASS  AI blocked (https://chatgpt.com)
  PASS  direct connection blocked (https://1.1.1.1)
$ sudo cmanager unrestrict    # back to normal` }],
      ['What a contestant sees', { rows: [['The contest site', 'Opens as usual: log in, read the problems, submit'], ['Any other website', 'Doesn’t load'], ['AI in the browser or the editor', 'Switched off, and unable to reach its servers'], ['A USB stick or a phone', 'Nothing shows up'], ['C++, Python and Java', 'Compile, run and debug as usual, offline']] }],
      ['Between contestants', 'A clean copy of the home folder is saved at setup. One command puts it back, so files, browser history and logins from the last person are gone.'],
      ['It repairs itself', 'Contest mode survives a restart, and a background check every minute puts back any rule that has broken.'],
    ],
  },
  {
    slug: 'doc-to-markdown', line: 'projects', name: 'doc-to-markdown', when: '2026', role: 'Developer',
    short: 'Any document to clean Markdown, on a free GPU',
    blurb: 'Turns PDFs, scans, photos of book pages and Office files into clean Markdown, using a free Kaggle GPU. It grew into Parseora.',
    points: ['A model’s change is kept only if no word or number is lost', 'Reads Bangla, Hindi, Arabic, Chinese and many other scripts'],
    built: ['Python', 'Marker', 'Surya OCR', 'Qwen3-VL', 'llama.cpp', 'Kaggle'],
    links: [['Read the code', gh('doc-to-markdown')]],
    body: [
      ['No GPU of your own', 'The heavy work runs in a free Kaggle session with two T4 graphics cards. Your computer needs Python and one file that uses only the standard library.'],
      ['Nothing quietly lost', 'A vision model checks each page, but its corrections have to pass a test: no word or number may disappear, and nothing may be invented. Where a page has its own printed text, that text has the final say.'],
      ['Three levels', { rows: [['Express', 'No vision model at all'], ['Standard', 'The model reads only the pages that need it'], ['Precise', 'Every page gets every check']] }],
      ['More than text', ['Tables, equations in LaTeX, and code', 'Figures are cut out, read and described', 'Flowcharts and UML diagrams become Mermaid charts', 'A photo of two facing book pages is split into its two pages', 'A long book that is interrupted goes on where it stopped']],
    ],
  },
  {
    slug: 'tourmate', line: 'projects', name: 'Tourmate', when: '2024', role: 'Developer',
    short: 'A hotel booking site',
    blurb: 'A hotel booking site where guests sign in with Google, choose dates and manage their reservations. Inspired by Jonas Schmedtmann’s React course.',
    points: [], built: ['Next.js 14', 'Supabase', 'Auth.js', 'Tailwind CSS'],
    links: [['Read the code', gh('tourmate')]],
    img: ['tourmate', 1280, 800, 'The Tourmate home page: Welcome to paradise, over a wooden cabin on a lake at dusk'],
    body: [
      ['What guests can do', ['Browse cabins and see which dates are free', 'Sign in with Google', 'Book, change and cancel a stay', 'Keep their own guest profile']],
      ['What I learned', 'It began with server-side rendering by hand, using React and plain Node.js, before moving to the Next.js App Router. The repository keeps that path as a written history: server components, streaming, server actions, caching and protected routes.'],
    ],
  },
  {
    slug: 'eduflow329', line: 'projects', name: 'Eduflow329', when: '2023 to 2024', role: 'Developer',
    short: 'A school management system',
    blurb: 'A school management system built for my university database course, with a portal for each person in a school.',
    points: [], built: ['React', 'Redux Toolkit', 'Material UI', 'Express.js', 'MySQL', 'JWT'],
    links: [['Read the code', gh('eduflow329')]],
    img: ['eduflow329', 971, 1211, 'The database diagram of Eduflow329, with its tables joined by lines'],
    body: [
      ['A portal for each person', { rows: [['Admin', 'School, staff, students, attendance, results and notices'], ['Registrar', 'Academic records, subjects and teachers'], ['Teacher', 'Attendance, homework and results for their students'], ['Student and parent', 'Attendance and results'], ['Accountant, librarian, publisher', 'Their own work areas']] }],
      ['The database came first', 'The course was about databases, so the project started from the relational schema in the picture. A REST API in Express sits on top of it, and the token a person signs in with decides which portal they can open.'],
    ],
  },

  {
    slug: 'socraticstep', line: 'socratic', name: 'SocraticStep', when: 'December 2026 to today', role: 'Founder and software engineer',
    short: 'An AI tutor for teaching yourself', big: true,
    blurb: 'My EdTech startup: a place to teach yourself almost anything. The tutor asks before it explains, checks its own answers, and brings back what you’re about to forget. It’s in development, with an early version online.',
    points: ['866 subjects in 23 fields, from school mathematics to chip design', 'Lessons in English, Bangla or Banglish', 'Code checks every number, and a second model checks the rest'],
    built: ['Next.js', 'React', 'TypeScript', 'Supabase', 'PostgreSQL', 'OpenRouter', 'MCP'],
    links: [['Try the early version', 'https://socraticstep.com']],
    img: ['socraticstep', 1200, 630, 'Teach yourself any of 866 subjects, one question at a time, over a staircase drawn from small squares'],
    body: [
      ['A lesson that asks first', 'Every lesson begins with something to try. Then it explains, works through an example, shows a mistake that looks right, and asks questions. A tutor sits beside the lesson and knows your answers in it.'],
      ['Starting at your level', 'A short start test finds the units you already know and skips them. The 866 subjects stand in one reading order with 16 paths through them, and each says what to know before it and where it leads.'],
      ['Answers you can trust', ['Code works out every numeric answer', 'A second model answers the other questions without seeing the key. If it disagrees, the question isn’t shown', 'Programs run in your browser against tests', 'Each lesson has a place to report a mistake, because a model wrote it and it can be wrong']],
      ['Remembering', 'What you learned comes back for review after 1, 3, 7, 21 and 60 days. You can also set a goal and get an order of subjects that leads to it.'],
      ['How it’s built', 'The rules about access and money live in the database, so the website and the server for AI agents can’t disagree. A lesson is written once and kept, so the next person who opens it waits for nothing.'],
      ['Around it', 'I also build a family of supporting products under SocraticStep. They are the other stops on this line.'],
    ],
  },
  {
    slug: 'joborx', line: 'socratic', name: 'Joborx', when: '2026', role: 'Designer and developer',
    short: 'An agent that looks for a job for you',
    blurb: 'An agent that looks for a job for you. It reads 48 sources every day, marks each ad against your own facts, and drafts the CV and the letter.',
    built: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'OpenRouter', 'MCP'],
    links: [['Visit Joborx', 'https://joborx.socraticstep.com']],
    img: ['joborx', 1200, 630, 'Joborx: Let the agent read the ads, you choose the job. Two lines of an ad are marked with what you have and what you lack'],
    body: [
      ['What it does', ['Goes out one to four times a day and leaves out jobs closed to people in Bangladesh', 'Marks the ad itself: green under what you have, red under what you lack, amber under what to ask first', 'Writes a CV and a letter from facts you confirmed, and nothing else', 'Warns about tricks, such as a fee before the work starts', 'Remembers what you sent and when to ask again, and helps you prepare for the interview']],
      ['What it won’t do', 'It never applies in your name, so you press Send yourself. It doesn’t read sites that don’t allow it, and it keeps the facts from your CV but not the file.'],
      ['Two languages', 'The whole site works in Bangla and in English.'],
    ],
  },
  {
    slug: 'assist', line: 'socratic', name: 'Assist', when: '2026', role: 'Designer and developer',
    short: 'A voice assistant for people who can’t read',
    blurb: 'A voice assistant for people who can’t read, or who are new to phones. They press a bird called Moyna and speak. Bangla first, English second.',
    built: ['Next.js', 'TypeScript', 'Supabase', 'OpenRouter', 'Vercel Sandbox', 'MCP'],
    links: [['Visit Assist', 'https://assist.socraticstep.com']],
    img: ['assist', 1200, 630, 'Moyna the bird beside nine painted picture tiles, with the words: Say it, and Moyna does it'],
    body: [
      ['Pictures instead of menus', 'Fourteen programs, each a painted tile: reminders, money, papers, weather, news, help and more. Every row on the screen has an ear that reads it aloud.'],
      ['What Moyna does', ['Answers aloud, sentence by sentence', 'Rings for reminders, even when the page is closed', 'Reads and explains a paper held in front of the camera', 'Compares prices, finds an office and says what to bring', 'Fills in forms on websites in a browser of her own, while you watch']],
      ['Set up from far away', 'A son or daughter makes a link, and their parent’s phone opens without an email address or a password.'],
      ['What needs a yes', 'Anything that sends, buys or deletes waits for the person’s own press. Moyna never types a password, a PIN or a card number.'],
    ],
  },
  {
    slug: 'veyro', line: 'socratic', name: 'Veyro', when: '2026', role: 'Designer and developer',
    short: 'Make a film from an idea, shot by shot',
    blurb: 'Make a film from an idea, one shot at a time. A model writes the script, video models film the shots, and you choose the takes.',
    built: ['Next.js', 'TypeScript', 'Supabase', 'Cloudflare R2', 'OpenRouter', 'Python', 'MCP'],
    links: [['Visit Veyro', 'https://veyro.socraticstep.com']],
    img: ['veyro', 1280, 789, 'Veyro: the script of a film about an old boat builder on the left, and the film with three takes of a shot on the right'],
    body: [
      ['What you can make', ['Films, ads and drama series that keep the same people and places in every episode', 'Shorts cut from a long video, with captions', 'Lectures from slides, where the voice marks the line it speaks about', 'Lessons with boards, charts and code that move at the word you choose', 'The same film or lesson in another language']],
      ['Fair by design', 'The price stands on the button, and what fails costs nothing. Every file says inside that a model made it.'],
      ['Put together in your browser', 'The browser assembles the film and saves it as MP4. When it cuts shorts from a long video, that video never leaves your computer.'],
      ['What it won’t do', 'It doesn’t swap faces, make photos speak or copy voices.'],
    ],
  },
  {
    slug: 'airdesk', line: 'socratic', name: 'Airdesk', when: '2026', role: 'Designer and developer',
    short: 'Plan one post for nine platforms',
    blurb: 'Plan a post once for nine platforms. Airdesk shows what each one will make of it, publishes it on time, and says why when a platform refuses.',
    built: ['Next.js', 'TypeScript', 'Supabase', 'Cloudflare R2', 'MCP'],
    links: [['Visit Airdesk', 'https://airdesk.socraticstep.com']],
    img: ['airdesk', 1280, 789, 'Airdesk: a week drawn as seven strips of sky from night to day, with posts placed at their times'],
    body: [
      ['The platforms', 'YouTube, Facebook Pages, Instagram, Threads, X, LinkedIn, TikTok, Telegram and Discord.'],
      ['A week you can see', 'Each day is a strip of sky, from night to day to night. Drag a post to another hour, or press an empty place to write one.'],
      ['Nothing goes out twice', 'When a platform’s answer gets lost, Airdesk looks at the account before it sends anything again.'],
      ['After it’s out', ['Comments from seven platforms in one inbox', 'Numbers for each account, with what to do next', 'Trends in your niche, up to a year back', 'An optional autopilot that drafts posts and asks before it publishes']],
      ['Who it’s for', 'Airdesk is SocraticStep’s own tool, so accounts are by invitation.'],
    ],
  },
  {
    slug: 'coder', line: 'socratic', name: 'Coder', when: '2026', role: 'Designer and developer',
    short: 'One coding agent over all your AI plans',
    blurb: 'One coding agent on top of the AI plans you already pay for. Start with Claude, go on with ChatGPT, and keep the same conversation.',
    built: ['TypeScript', 'Node.js', 'Next.js', 'Supabase', 'MCP'],
    links: [['Visit Coder', 'https://coder.socraticstep.com']],
    img: ['coder', 1280, 800, 'The Coder window: files on the left, the conversation in the middle and the changes to a file on the right'],
    body: [
      ['What it does', ['Works with Claude, ChatGPT and Gemini subscriptions, or with any API key', 'Moves to the next agent when a plan is used up', 'Shows every change or command and asks in the same way, whichever agent is working', 'Takes back any turn, including what a command did to your files']],
      ['Three ways to use it', 'In the terminal, in a window with an editor, search, git and terminals, and in a browser on any device. When you work from your phone, what passes is sealed, so the website can’t read it.'],
      ['What it won’t do', 'It doesn’t read your sign-in or get around a plan’s limits. It starts the official programs unchanged, and you sign in there.'],
    ],
  },
  {
    slug: 'parseora', line: 'socratic', name: 'Parseora', when: '2026', role: 'Designer and developer',
    short: 'Documents to Markdown you can check',
    blurb: 'Turns PDFs, scans, photos and Office files into Markdown you can check. Where a word or number is in doubt, it marks the place and shows the original beside it.',
    built: ['Next.js', 'TypeScript', 'Supabase', 'OpenRouter', 'MCP'],
    links: [['Visit Parseora', 'https://parseora.socraticstep.com']],
    img: ['parseora', 1280, 917, 'Parseora: a scanned receipt beside its copy, asking which of two readings of a number is right'],
    body: [
      ['How a page is read', { rows: [['From the file itself', 'When a page’s own text is good enough. This costs nothing'], ['Now', 'By one model that can see, with a backup'], ['Twice', 'By two models. Where they differ, the place is marked'], ['Later', 'In a queue, within a day, at half the cost']] }],
      ['You keep the file', 'Your browser opens the document and sends only what a model has to look at. If a tab closes halfway, the work goes on where it stopped.'],
      ['Where it came from', 'It grew out of doc-to-markdown, my open-source tool for the same job on a free GPU. The idea carried over: a model’s page counts only after it has been compared with what the file itself says.'],
    ],
  },
  {
    slug: 'deepframe', line: 'socratic', name: 'DeepFrame', when: '2026', role: 'Designer and developer',
    short: 'A recorded lecture to slides and notes',
    blurb: 'Turns a recorded lecture into its slides and notes. It finds every slide, writes down what was said while it was up, and sums up the whole with chapters.',
    built: ['Next.js', 'TypeScript', 'Python', 'Supabase', 'OpenRouter', 'MCP'],
    links: [['Visit DeepFrame', 'https://deepframe.socraticstep.com']],
    img: ['deepframe', 960, 540, 'A slide from the DeepFrame sample lecture: High tide comes every 12 h 25 min, with a wave chart'],
    body: [
      ['Your video stays with you', 'The browser compares small frames every two seconds to find the slides, and cuts the sound into minutes at a pause. Only those pieces are sent, never the video itself.'],
      ['What you get', ['Every slide as a picture, with what was said about it', 'A summary with chapters', 'Notes you can search and download']],
      ['Two ways to use it', 'There is a website, and a command-line tool for your own computer or a free Kaggle GPU. Both give the same files.'],
    ],
  },
  {
    slug: 'scoutbox', line: 'socratic', name: 'Scoutbox', when: '2026', role: 'Developer',
    short: 'Web research that keeps its sources',
    blurb: 'Ask a question from your terminal and get back a cited report, every source as Markdown, and the pictures. The model runs on a free Kaggle GPU.',
    built: ['Python', 'llama.cpp', 'Qwen', 'Kaggle', 'MCP'],
    links: [['Visit Scoutbox', 'https://scoutbox.socraticstep.com']],
    img: ['scoutbox', 1280, 640, 'Scoutbox: plan, search, read, choose, write and check, beside a terminal running a research question'],
    body: [
      ['How it works', ['A language model plans the searches', 'Several search engines run at once, and their results are merged', 'Each page is read and saved as clean Markdown', 'The model checks what is still missing and searches again', 'You get a report with numbered citations, and a list of what couldn’t be read']],
      ['Light on your side', 'Your computer needs Python and one file. The model runs in a free Kaggle session.'],
    ],
  },
  {
    slug: 'cyber29xai', line: 'socratic', name: 'Cyber29XAi', when: '2026', role: 'Designer and developer',
    short: 'The watch over all the other apps',
    blurb: 'Watches over the other SocraticStep apps from one place: whether they are up, what goes wrong in them, who attacks them, and what is weak before somebody uses it.',
    built: ['Next.js', 'TypeScript', 'PostgreSQL', 'Supabase', 'MCP'],
    links: [['See the status page', 'https://cyber29xai.socraticstep.com/status']],
    body: [
      ['From outside and from inside', 'The database asks every site every five minutes. A small sensor inside each app reports errors, slow requests, crashes and changes.'],
      ['When something looks wrong', ['It notices what isn’t usual, such as one account in two countries', 'Whoever attacks one app is shut out of all of them, for a day at most', 'It compares every package with published security holes twice a day', 'It tells me on Telegram or Discord']],
      ['A model that can’t touch anything', 'An AI analyst explains what an incident means and writes a briefing every morning. It can read and suggest, and it can change nothing.'],
      ['Who can see it', 'The status page is open to everyone. The rest is for the owners of the apps.'],
    ],
  },
  {
    slug: 'play', line: 'socratic', name: 'Play', when: '2026', role: 'Designer and developer',
    short: 'Browser games set in open cities',
    blurb: 'Games that run in the browser. In Dhaka Fanktal you slip through Dhaka’s traffic on a scooter, a motorbike, a CNG or a rickshaw.',
    built: ['Three.js', 'TypeScript', 'Vite', 'Supabase', 'Vitest', 'Playwright'],
    links: [['Play the games', 'https://play.socraticstep.com']],
    img: ['play', 1280, 800, 'Dhaka Fanktal: a rider in a blue helmet on a red scooter in a Dhaka side street, with the choice of scooter, motorbike, CNG or rickshaw'],
    body: [
      ['The games', { rows: [['Dhaka Fanktal', 'Ride through the traffic of real Dhaka neighbourhoods, from Pallabi to Farmgate'], ['Stacks City', 'An open city: drive, walk, take the metro or the ferry, and earn a living'], ['The Quays and World', 'Two more places built on the same work']] }],
      ['Under the hood', 'Everything is 3D in the browser with Three.js, with no download. Tests start the real engine and play a little of the game before each release.'],
      ['Where it’s going', 'These are in development. I’m building Dhaka step by step, one neighbourhood at a time.'],
    ],
  },

  {
    slug: 'dop-net', line: 'study', name: 'DOP-Net', when: 'September 2026', role: 'Author, B.Sc. thesis',
    short: 'Detecting driver fatigue from brain signals',
    blurb: 'My thesis: a small neural network that detects driver fatigue from a wearable brain-signal sensor, tested on people it had never seen.',
    points: [], built: ['Python', 'PyTorch', 'EEG signal processing', 'Statistics'],
    links: [],
    body: [
      ['The problem', 'A sensor that could warn a tired driver has to be something people will wear. Headbands and earpieces sit differently on every head, and that changes the signal from one person to the next.'],
      ['The idea', 'Most models look at how strong each brain rhythm is. DOP-Net also looks at how much that strength moves up and down. A badly seated electrode scales the whole signal, and that scaling cancels out of the movement, so the feature doesn’t depend on how well the sensor sits.'],
      ['The result', { bars: [['DOP-Net', 62.21], ['ShallowConvNet', 60.25], ['EEGNet', 58.60], ['Band-power SVM', 52.29]], unit: '%', from: 50, max: 65, hero: 0, note: 'Balanced accuracy on unseen people. The bars start at 50%, which is what guessing gives' }],
      ['How it was tested', ['84 people from three public datasets', 'Always tested on a person the model hadn’t trained on', 'Four sensor positions and five random starts, so 1,680 evaluations for each model', 'The gain over EEGNet is 3.6 points, far beyond what chance explains (p = 4.3 × 10⁻¹⁹)']],
      ['Where it stops working', 'On two datasets it had never seen, every model fell close to guessing, and DOP-Net lost its lead. Around a quarter of people never rose above 55%. The result holds for new people in the datasets I studied, and it says nothing sure about a new sensor setup.'],
      ['Supervisor', 'Abdullah Al Shiam, Assistant Professor, Netrokona University.'],
    ],
  },
];

// when, contest, team, rank, standings, highlight
export const contests = [
  ['June 2026', 'NSUCEC Cybernauts', 'Rebooters_NEU', '64th', ''],
  ['February 2026', 'BUET CSE Fest', 'Rebooters_NEU', '75th', 'https://toph.co/c/inter-university-buet-cse-fest-2026'],
  ['December 2025', 'ICPC Asia Dhaka Regional', 'Rebooters_NEU', '112th', 'https://bapsoj.org/contests/icpc-dhaka-onsite-2025', true],
  ['November 2025', 'MU CSE Fest', 'Rebooters_NEU', '40th', 'https://toph.co/c/inter-university-mu-cse-fest-2025'],
  ['June 2025', 'Uttara University IUPC', 'Rebooters_NEU', '57th', 'https://toph.co/c/uttara-university-inter-university-2025/standings?start=0'],
  ['May 2025', 'DUET IUPC', 'Rebooters_NEU', '80th', 'https://toph.co/c/duet-inter-university-iupc-2025/standings?start=0'],
  ['January 2025', 'UIU IUPC', 'Rebooters', '87th', 'https://bapsoj.org/contests/uiu-inter-university-programming-contest-2025/standings'],
  ['January 2025', 'KUET IUPC', 'Rebooters', '118th', 'https://bapsoj.org/contests/miaki-presents-kuet-iupc-onsite-2025/standings'],
  ['April 2024', 'IUT National ICT Fest', 'Rebooters_SHU', '92nd', 'https://toph.co/c/iut-11th-national-ict-fest-2024/standings'],
  ['January 2024', 'CUET CodeStorm 1.0', 'Rebooters_SHU', '57th', 'https://toph.co/c/cuet-inter-university-codestorm-1-0/standings'],
];
export const contestMap = ['CUET', 'IUT', 'KUET', 'UIU', 'DUET', 'Uttara', 'MU', 'ICPC', 'BUET', 'NSUCEC'];

export const study = [
  { id: 'zilla-school', name: 'Jamalpur Zilla School', place: ['জামালপুর', 'Jamalpur'], when: '2017 to 2018', text: 'Secondary School Certificate, GPA 5.00 of 5.00.' },
  { id: 'ashek-mahmud', name: 'Govt. Ashek Mahmud College', place: ['জামালপুর', 'Jamalpur'], when: '2019 to 2020', text: 'Higher Secondary Certificate, GPA 5.00 of 5.00.' },
  { id: 'university', name: 'Netrokona University', place: ['নেত্রকোণা', 'Netrokona'], when: '2022 to September 2026', text: 'B.Sc. in Computer Science and Engineering, CGPA 3.52 of 4.00.' },
  { id: 'secretary', name: 'Programming Secretary', place: ['নেত্রকোণা', 'Netrokona'], when: 'August 2025 to August 2026', text: 'I looked after competitive programming in the Netrokona University Programming Club for a year.', points: ['Designed the training syllabus', 'Ran practice contests and training sessions', 'Started the club’s Discord community', 'Led the development of [NEUPC], the club’s platform'] },
  { id: 'dop-net', slug: 'dop-net' },
];

export const certificates = [
  ['Claude Code in Action', 'Anthropic Academy, 2026', 'Plan mode, hooks, git worktrees and automated review on GitHub', 'https://academy.claude.com/verify/82a9f0f8d8e42a89e6a57a320f39f3b9'],
  ['Claude Code 101', 'Anthropic Academy, 2026', 'Working with coding agents, subagents, custom skills and MCP', 'https://academy.claude.com/verify/04de0da24edfe196b13a6aeb4c0c855e'],
  ['AI/ML Expert', 'Phitron, 2025', 'Supervised and unsupervised learning, deep learning and applied projects', ''],
  ['Responsive Web Design', 'Creative IT Institute, Dhaka, 2021', '48 lectures and 10+ projects in HTML, CSS, JavaScript and jQuery', 'https://certificate.citsmp.com/?certificate_id=ESRWD+21050529'],
];

export const early = [
  ['CoWork', 'July 2026', 'Hackathon preliminary. We were given a booking API full of faults. I found and fixed 21 of them, from sign-in tokens to double bookings, and wrote tests for each rule.', []],
  ['QueueStorm Investigator', 'June 2026', 'Hackathon preliminary. An API for a mobile-money helpdesk that compares a complaint with the customer’s transactions before it drafts a reply. It never asks for a PIN and never promises a refund.', []],
  ['CP Archive', '', 'My solutions and notes for competitive programming: 274 programs in 20 topics, from basic maths to segment trees.', [['Read the code', gh('CP_Archive')]]],
  ['CSE notes', '2022 to 2025', 'Notes and lab work from six semesters of my degree.', [['Read the notes', gh('cse_academic_s20-21')]]],
  ['Pages from designs', '2023', 'Six landing pages I built from pictures and Photoshop files to practise layout.', [['Farm Fresh', 'https://eyasir329.github.io/img-to-html/farm-fresh/'], ['Fund Pro', 'https://eyasir329.github.io/img-to-html/fund-pro/'], ['Organto', 'https://eyasir329.github.io/img-to-html/organto/'], ['Active Box', 'https://eyasir329.github.io/phd-to-html/active-box/'], ['Appon', 'https://eyasir329.github.io/phd-to-html/appon/'], ['Tindog', 'https://eyasir329.github.io/rwd/tindog/']]],
  ['Image processing', '2023', 'Java programs that extract texture patterns from photos and train a random forest to tell them apart.', [['Read the code', gh('image_processing_using_java')]]],
  ['ExamBD', '2023', 'First-year project by a team of three. A C program that marks answer sheets against a key and works out each student’s total.', [['Read the code', gh('exambd')]]],
  ['Parking lot manager', '2023', 'A C program that places cars by size on four sides of a car park and keeps a waiting list.', [['Read the code', gh('parking_lot_management')]]],
];

export const skills = [
  ['Languages', 'TypeScript, JavaScript, Python, C++, C, Java, PHP, SQL, Bash', ['neupc', 'surveillance-car', 'contest-env']],
  ['Frontend', 'React, Next.js, Tailwind CSS, Three.js, Alpine.js, Bootstrap', ['neupc', 'play', 'airdesk']],
  ['Backend', 'Node.js, Express.js, FastAPI, REST APIs, OAuth 2.0, JWT', ['neupc', 'joborx', 'eduflow329']],
  ['Data', 'PostgreSQL with Row-Level Security, Supabase, MySQL, MariaDB, MongoDB', ['neupc', 'socraticstep', 'profile-system']],
  ['AI products', 'LLM integration, AI agents, MCP servers, speech and vision models, OCR', ['socraticstep', 'assist', 'parseora']],
  ['Machine learning', 'PyTorch, scikit-learn, NumPy, Pandas, EEG signal processing', ['dop-net']],
  ['Running it', 'Docker, Linux, GitHub Actions, Vercel, Cloudflare R2, Sentry, PostHog', ['cyber29xai', 'contest-env', 'profile-system']],
  ['Testing', 'Playwright, Vitest, pytest, ESLint', ['play', 'socraticstep', 'scoutbox']],
];
