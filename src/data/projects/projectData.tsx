import type { ProjectProps } from './types';
import { getRoleDetails, getTechDetails } from './helpers';

// TODO: Convert the art GIF screenshot (~4MB) to MP4/WebM video for ~90% size reduction
export const projects: ProjectProps[] = [
    {
        slug: 'speak2',
        title: 'Speak2',
        screenshot: '/speak2-preview.webp',
        roles: getRoleDetails(['Full-stack Developer']),
        description: `A senior living platform where residents choose their meals, activities and services through Alexa, an app or the TV, and staff have the tools to deliver them.`,
        about: `With Speak2, people in senior living communities can order meals, join events, ask for housekeeping or maintenance, and keep up with family and neighbours. They can use it through Alexa, apps, the web or TV, so they can choose whatever they find easiest. Staff manage the same menus, events and requests in one place. As a full-stack developer at beneathAtree, I build features end to end, from the React screens staff work in to the serverless AWS backend, messaging and Alexa integration behind them.`,
        livelink: 'https://www.speak2family.com/',
        isContributor: true,
        technologies: getTechDetails(['React', 'TypeScript', 'Redux', 'Node.js', 'AWS Lambda', 'AWS SQS', 'MongoDB', 'Alexa for Hospitality (A4H)']),
        features: [
            'Voice requests through Alexa for Hospitality, so residents can ask for what they need from their rooms, without a phone or an app',
            'Group text announcements rebuilt on a queued delivery system that retries failed sends, so important messages reach residents reliably',
            'A redesigned request calendar with role-based permissions, so staff can see the work ahead and take ownership of it',
            `A QR sign-up flow for shared tablets, co-built for residents who don't use a phone or email`
        ]
    },
    {
        slug: 'uli',
        title: 'Uli',
        screenshot: '/uli-preview.webp',
        roles: getRoleDetails(['Full-stack Developer']),
        description: `An open-source project by Tattle Civic Technologies that builds tools and community-led data to detect online abuse in Indian languages and make the internet safer for women and gender minorities.`,
        about: `Uli brings together a browser extension that filters abusive language, a community platform where people document that language and explain its context, and workshops on online safety for young people. As a full-stack developer, I work on the community platform in Elixir and Phoenix LiveView, taking features from requirements through data and backend logic to an accessible, tested interface. My focus is long term: adding new capabilities, improving what is already there, and keeping the platform dependable for the communities, educators and researchers who use it.`,
        livelink: 'https://uli.tattle.co.in',
        githublink: 'https://github.com/tattle-made/Uli',
        isContributor: true,
        technologies: getTechDetails(['Elixir', 'Phoenix LiveView', 'Tailwind CSS', 'Figma'])
    },
    {
        slug: 'dramas-of-discrimination',
        title: 'Dramas of Discrimination',
        screenshot: '/dramas-of-discrimination-preview.webp',
        roles: getRoleDetails(['End-to-end','Developer', 'UI Designer', 'Writer']),
        description: `An open-source website and manual for a community workshop, where people use theatre to practise stepping in against caste-based discrimination and write their own manifestos of inclusion.`,
        about: `Dramas of Discrimination is a participatory workshop by the Ambedkar Reading Circle, an anti-caste collective in Bengaluru. Through forum theatre, a community stages a scenario of caste-based discrimination, rehearses ways to step in, and writes its own manifesto of inclusion. The site introduces the workshop and shares its manual, so that any community can run it. The next step, in design and not built yet, is an app that lets groups run the whole workshop online.`,
        livelink: 'https://dod.arc-community.in/',
        githublink: 'https://github.com/ambedkar-reading-circle/dramas-of-discrimination',
        technologies: getTechDetails(['React', 'TypeScript', 'TanStack Router', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Cloudflare']),
        features: [
            'Live: a public site that introduces the workshop, its method and the people behind it',
            'Live: the facilitation manual as a flipbook you can page through in the browser',
            'Live: a narrated presentation of the approach at /approach, which visitors can play or step through themselves',
            'In design, not built yet: a shared workshop area for groups, AI-assisted manifesto drafting, and a public portal for finished manifestos'
        ]
    },
    {
        slug: 'dev-diary',
        title: 'Dev Diary',
        screenshot: '/sumit-sute-homepage.jpg',
        roles: getRoleDetails(['Product Engineer', 'System Designer', 'Writer', 'Publisher']),
        description: `A personal publishing platform for essays, short notes, live sessions and experiments in agentic software.`,
        about: `Dev Diary is the system behind sumitsute.com. I use it to write long essays, post short notes, keep a dictionary of concepts and document software experiments. I can publish from my phone through a Telegram bot or from the terminal through a CLI, and new posts go out through a Telegram channel and RSS. The codebase is kept easy to read and change, for me and for coding agents.`,
        livelink: 'https://sumitsute.com/',
        githublink: 'https://github.com/sumitsute/dev-diary',
        technologies: getTechDetails([
            'Next.js',
            'React',
            'TypeScript',
            'Tailwind CSS',
            'Framer Motion',
            'Supabase',
            'Radix UI',
            'Grammy',
            'Vitest',
            'Playwright',
            'MDX',
            'GitHub Actions'
        ]),
        features: [
            'Essays, short notes, concept entries and project pages in one publishing system, built with Next.js, MDX and Supabase',
            'Live sessions: posts that update on the site as I send notes from Telegram',
            'Interactive ASCII figures inside essays, drawn in text and explored by pointer or keyboard',
            'A Telegram bot and CLI for writing, editing and publishing, with GitHub Actions announcing new essays on Telegram',
            'View counts, claps, RSS, sitemap and structured data, with authenticated webhooks and tests in Vitest and Playwright'
        ]
    },
    {
        slug: 'art',
        title: 'art.sumitsute.com',
        screenshot: '/project1screenshot.gif',
        roles: getRoleDetails(['End-to-end','Developer', 'UI Designer', 'Writer']),
        description: `An interactive art portfolio where each body of work gets its own way of being seen.`,
        about: `art.sumitsute.com holds my lens-based work and visual narratives. I began in documentary photography, working with media, governments and NGOs, and later became a photo editor at a leading Indian news organization. My practice is rooted in photography and the feminist principle that "the personal is political." Each project on the site has an interface made for it, and visitors can sign in to like, comment and share stories of their own.`,
        livelink: 'https://www.art.sumitsute.com/',
        githublink: 'https://github.com/sumitsute/art.sumitsute.com',
        technologies: getTechDetails(['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Aceternity UI', 'Supabase', 'Radix UI', 'Grammy', 'Vitest', 'Playwright']),
        features: [
            'A page-flip photobook, a timeline synced to video, and a canvas of photographs you can drag around, each built for the work it shows',
            'Sign-in by email or phone code, with profiles, likes, comments and story submissions',
            'Telegram alerts that tell me, as the owner, about visits, likes, comments, sign-ins and new stories'
        ]
    }
]
