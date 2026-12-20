import type { ProjectProps } from './types';
import { getRoleDetails, getTechDetails } from './helpers';

// TODO: Convert the art GIF screenshot (~4MB) to MP4/WebM video for ~90% size reduction
export const projects: ProjectProps[] = [
    {
        slug: 'speak2',
        title: 'Speak2',
        screenshot: '/speak2-preview.webp',
        roles: getRoleDetails(['Full-stack Developer']),
        description: `A senior living platform that gives residents more choice in their day, and gives staff the tools to deliver it.`,
        about: `Speak2 brings dining, events, service requests and community news together for senior living residents, their families and staff. Residents can use it through the web, apps, Alexa or TV. As a full-stack developer at beneathAtree, I work across the product, from the screens staff use to plan their day to the messaging and voice services behind them.`,
        livelink: 'https://www.speak2family.com/',
        isContributor: true,
        technologies: getTechDetails(['React', 'TypeScript', 'Redux', 'Node.js', 'AWS Lambda', 'AWS SQS', 'MongoDB', 'Alexa for Hospitality (A4H)']),
        features: [
            'Redesigned the request calendar so staff can see and pick up resident requests by month, by day or as a list',
            'Moved group text announcements to a queued delivery system, so large sends are more reliable',
            'Added attendance history to event boards, so staff can spot residents who have dropped out',
            `Co-built a QR sign-up flow for shared tablets, for residents who don't use a phone or email`,
            'Connected Alexa for Hospitality, so residents can make requests by voice from their rooms'
        ]
    },
    {
        slug: 'uli',
        title: 'Uli',
        screenshot: '/uli-preview.webp',
        roles: getRoleDetails(['Open-source Contributor']),
        description: `An open-source project by Tattle Civic Technologies that helps people in India respond to online gender-based violence.`,
        about: `Uli is built by Tattle Civic Technologies, which makes tools and datasets to help women and gender minorities respond to online gender-based violence in India. I contribute to its community platform, where people share what they know about abusive language online. My work turns Figma designs into Phoenix LiveView pages and makes contributing easier, including for people who navigate by keyboard.`,
        livelink: 'https://uli.tattle.co.in',
        githublink: 'https://github.com/tattle-made/Uli',
        isContributor: true,
        technologies: getTechDetails(['Elixir', 'Phoenix LiveView', 'Tailwind CSS', 'Figma']),
        features: [
            'Redesigned the contribution form from a Figma design, then refined its spacing and hover states (#1076, #1091)',
            'Added sorting to the list of your own contributions (#1090)',
            'Added search to the same list, so past contributions are easy to find (#1098)',
            `Restored keyboard scrolling across Tattle's main website (tattle-made/website #350)`
        ]
    },
    {
        slug: 'dramas-of-discrimination',
        title: 'Dramas of Discrimination',
        screenshot: '/dramas-of-discrimination-preview.webp',
        roles: getRoleDetails(['End-to-end','Developer', 'UI Designer', 'Writer']),
        description: `An open-source home for a workshop where communities rehearse responses to caste-based discrimination and write their own manifestos of inclusion.`,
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
