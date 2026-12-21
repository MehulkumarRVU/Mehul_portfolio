// Personal data for Mehul Kumar Choudhary's portfolio
// Edit this file to update content across the entire website

export const personal = {
  name: {
    first: 'Mehul',
    middle: 'Kumar',
    last: 'Choudhary',
    full: 'Mehul Kumar Choudhary',
    display: ['MEHUL', 'KUMAR', 'CHOUDHARY'],
  },
  tagline: 'Building Ideas Into Technology, Businesses & Experiences.',
  intro: "I'm Mehul — a computer science student, technology entrepreneur and developer interested in turning complex ideas into useful products. My work brings together AI and machine learning, full-stack engineering, entrepreneurship and creative problem-solving.",
  subIntro: 'From first idea to working prototype — I build, test and keep learning.',
  identity: 'Technology Entrepreneur & Multidisciplinary Developer',
  location: 'Bengaluru, India',
  year: '2026',

  education: {
    degree: 'B.Tech Computer Science and Engineering',
    university: 'RV University',
    major: 'Artificial Intelligence and Machine Learning',
    minor: 'Entrepreneurship',
  },

  company: {
    name: 'Trinarix',
    role: 'Co-founder',
    founded: 'June 2025',
    coFounders: ['Mehul Kumar Choudhary', 'Dharini K H', 'Jathin Kirani Nagraj'],
  },

  contact: {
    email: 'kumarmehulchoudhary@gmail.com',
    linkedin: 'https://www.linkedin.com/in/mehul-kumar-choudhary-4987113a1/',
    github: 'https://github.com/MehulkumarRVU',
    instagram: 'https://instagram.com/kumar_.mehul',
  },

  resume: {
    onePage: '/resume/Mehul_Kumar_Choudhary_1Page.pdf',
    twoPage: '/resume/Mehul_Kumar_Choudhary_2page_resume.pdf',
  },

  about: `My journey is driven by curiosity and a desire to make ideas useful. I started by exploring how technology works, then moved from coursework and experiments into building applications, prototypes and ventures.

Today, I work across software development, AI and machine learning, product thinking and entrepreneurship. Through Trinarix, I'm helping build PocketCoach AI; alongside that, projects such as Ration Connect and ResQPulse let me explore how technology can address practical challenges in public services and emergency assistance.

I enjoy the full process: understanding a problem, shaping an idea, building the first version, learning from what doesn't work and improving it. I'm still learning, experimenting and looking for meaningful problems to solve.`,

  interests: [
    'AI and Machine Learning',
    'Full-Stack Development',
    'Software Engineering',
    'Entrepreneurship',
    'Startup Development',
    'Photography',
    'Creative Design',
    'Branding',
    'Marketing',
    'Business Strategy',
  ],

  loadingMessages: [
    'INITIALIZING EXPERIENCE',
    'LOADING DIGITAL IDENTITY',
    'BUILDING CONNECTIONS',
    'ENTERING THE UNIVERSE',
  ],
}

export type PersonalData = typeof personal
