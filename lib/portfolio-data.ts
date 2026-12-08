export const profile = {
  name: 'ABDULREHMAN',
  role: 'Frontend Developer, Graphic Designer & AI Video Editor',
  availability: 'Available for remote AI and creative work',
  tagline: 'I build responsive web interfaces, design posters, flyers and banners, and make engaging AI videos.',
  intro:
    'I build fast, responsive websites with React, Next.js and Tailwind CSS. I design posters, flyers and banners in Canva, Photoshop and Illustrator, and I create AI videos and YouTube content edited in CapCut.',
  email: 'abdulrehmancreative6@gmail.com',
  
  socials: [
    { label: 'GitHub', href: 'https://github.com/A786Rehman' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/abdul-rehman-004856438/' },
    { label: 'YouTube-1', href: 'https://youtube.com/@moneyscribehq?si=hLmUKKAvfEC-8rYo' },
    { label: 'YouTube-2', href: 'https://youtube.com/@duskmarrowtales-01?si=dReIBZ2y-31dmaU0' },
  ],
}

export type NavLink = {
  href: string
  label: string
}

export const navLinks: NavLink[] = [
  { href: '#top', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#website-development-projects', label: 'Website Development Project' },
  { href: '#graphic-design', label: 'Graphic Design' },
  { href: '#video-editing', label: 'Video Editing' },
  { href: '#contact', label: 'Contact' },
]

export type Service = {
  title: string
  description: string
  tools: string[]
}

export const services: Service[] = [
  {
    title: 'Frontend Development',
    description: 'Responsive, accessible interfaces built with modern React and Next.js tooling.',
    tools: ['React.js', 'Next.js', 'Node.js', 'Tailwind CSS', 'Aceternity UI','Visual Studio Code (VS Code)','Google Chrome','Node.js','Git','GitHub','Figma','Postman','GitHub Desktop','Vercel'],
  },
  {
    title: 'Graphic Design',
    description: 'Posters, flyers and banners that read clearly at a glance, ready for print or social media.',
    tools: ['Canva', 'Adobe Photoshop', 'Adobe Illustrator','Adobe InDesign','Adobe Express','Adobe Lightroom','Adobe Fresco'],
  },
  {
    title: 'AI Video & Editing',
    description: 'AI-generated video, short-form edits and YouTube automation workflows.',
    tools: ['AI video creation', 'CapCut', 'YouTube automation'],
  },
]

export type ProjectCategory = 'Web Development' | 'Graphic Design' | 'Video Editing'

export type Project = {
  id: string
  title: string
  category: ProjectCategory
  description: string
  tools: string[]
  image: string
  imageAlt: string
}

export const projects: Project[] = [
  {
    id: 'creator-landing',
    title: 'Creator Landing Page',
    category: 'Web Development',
    description: 'A responsive landing page for a creator brand, built with Next.js and Tailwind CSS.',
    tools: ['Next.js', 'React.js', 'Tailwind CSS'],
    image: '/projects/web-landing.png',
    imageAlt: 'Laptop displaying a minimal landing page with a geometric cobalt and yellow hero section',
  },
  {
    id: 'event-posters',
    title: 'Event Poster Series',
    category: 'Graphic Design',
    description: 'A bold poster set for social media and print, built on one consistent colour system.',
    tools: ['Photoshop', 'Illustrator', 'Canva', 'InDesign', 'Adobe Express', 'Adobe Lightroom', 'Adobe Fresco'],
    image: '/projects/poster.png',
    imageAlt: 'Vertical event poster with cobalt and yellow colour blocks and geometric shapes',
  },
  {
    id: 'promo-flyers',
    title: 'Promo Flyer & Banner Pack',
    category: 'Graphic Design',
    description: 'Flyers and web banners for a launch campaign, designed in Canva and finished in Photoshop.',
    tools: ['Canva', 'Photoshop', 'Illustrator', 'InDesign', 'Adobe Express', 'Adobe Lightroom', 'Adobe Fresco'],
    image: '/projects/flyer-banner.png',
    imageAlt: 'Flyer and banner layouts with cobalt and yellow geometric shapes on a light background',
  },
  {
    id: 'social-posts',
    title: 'Social Media Post Set',
    category: 'Graphic Design',
    description: 'Square posts for a brand launch, built on the same cobalt and yellow system as the poster and flyer work.',
    tools: ['Canva', 'Photoshop', 'Illustrator', 'InDesign', 'Adobe Express', 'Adobe Lightroom', 'Adobe Fresco'],
    image: '/projects/social-posts.png',
    imageAlt: 'Grid of four square social media posts with cobalt and yellow geometric shapes',
  },
  {
    id: 'ai-video',
    title: 'AI Video for YouTube',
    category: 'Video Editing',
    description: 'An AI-generated video edited in CapCut with motion text, transitions and captions.',
    tools: ['AI video creation', 'CapCut'],
    image: '/projects/ai-video.png',
    imageAlt: 'Video editing timeline beside a cinematic AI-generated frame in a dark studio',
  },
  {
    id: 'reel-edit',
    title: 'Short-Form Reel Edit',
    category: 'Video Editing',
    description: 'A vertical reel cut in CapCut with beat-synced transitions, captions and an AI-generated opening shot.',
    tools: ['CapCut', 'AI video creation'],
    image: '/projects/reel-edit.png',
    imageAlt: 'Vertical phone mockup showing a video editing timeline with a cinematic frame and yellow captions',
  },
  {
  id: 'ai-video-1',
  title: 'AI Video for YouTube-1',
  category: 'Video Editing',
  description: 'An AI-generated video edited in CapCut with motion text, transitions and captions.',
  tools: ['AI video creation', 'CapCut'],
  image: '/projects/ai-video-1.mp4',
  imageAlt: 'AI-generated video',
},
  {
    id: 'ai-video-2',
    title: 'AI Video for YouTube-2',
    category: 'Video Editing',
    description: 'An AI-generated video edited in CapCut with motion text, transitions and captions.',
    tools: ['AI video creation', 'CapCut'],
    image: '/projects/ai-video-2.mp4',
    imageAlt: 'AI-generated video',
  },
  {
    id: 'ai-video-3',
    title: 'AI Video for YouTube-3',
    category: 'Video Editing',
    description: 'An AI-generated video edited in CapCut with motion text, transitions and captions.',
    tools: ['AI video creation', 'CapCut'],
    image: '/projects/ai-video-3.mp4',
    imageAlt: 'AI-generated video',
  },
  {
    id: 'ai-video-4',
    title: 'AI Video for YouTube-4',
    category: 'Video Editing',
    description: 'An AI-generated video edited in CapCut with motion text, transitions and captions.',
    tools: ['AI video creation', 'CapCut'],
    image: '/projects/ai-video-4.mp4',
    imageAlt: 'AI-generated video',
  },
  {
    id: 'ai-video-5',
    title: 'AI Video for YouTube-5',
    category: 'Video Editing',
    description: 'An AI-generated video edited in CapCut with motion text, transitions and captions.',
    tools: ['AI video creation', 'CapCut'],
    image: '/projects/ai-video-5.mp4',
    imageAlt: 'AI-generated video',
  },
  {
    id: 'Short-Form Reel Edit-1',
    title: 'Short-Form Reel Edit-1',
    category: 'Video Editing',
    description: 'A vertical reel cut in CapCut with beat-synced transitions, captions and an AI-generated opening shot.',
    tools: ['CapCut', 'AI video creation'],
    image: '/projects/short-1.mp4',
    imageAlt: 'Vertical phone mockup showing a video editing timeline with a cinematic frame and yellow captions',
  },
  {
    id: 'Short-Form Reel Edit-2',
    title: 'Short-Form Reel Edit-2',
    category: 'Video Editing',
    description: 'A vertical reel cut in CapCut with beat-synced transitions, captions and an AI-generated opening shot.',
    tools: ['CapCut', 'AI video creation'],
    image: '/projects/short-2.mp4',
    imageAlt: 'Vertical phone mockup showing a video editing timeline with a cinematic frame and yellow captions',
  },
  {
    id: 'Short-Form Reel Edit-3',
    title: 'Short-Form Reel Edit-3',
    category: 'Video Editing',
    description: 'A vertical reel cut in CapCut with beat-synced transitions, captions and an AI-generated opening shot.',
    tools: ['CapCut', 'AI video creation'],
    image: '/projects/short-3.mp4',
    imageAlt: 'Vertical phone mockup showing a video editing timeline with a cinematic frame and yellow captions',
  },
{
    id: 'Short-Form Reel Edit-4',
    title: 'Short-Form Reel Edit-4',
    category: 'Video Editing',
    description: 'A vertical reel cut in CapCut with beat-synced transitions, captions and an AI-generated opening shot.',
    tools: ['CapCut', 'AI video creation'],
    image: '/projects/short-4.mp4',
    imageAlt: 'Vertical phone mockup showing a video editing timeline with a cinematic frame and yellow captions',
  },
  {
    id: 'Short-Form Reel Edit-5',
    title: 'Short-Form Reel Edit-5',
    category: 'Video Editing',
    description: 'A vertical reel cut in CapCut with beat-synced transitions, captions and an AI-generated opening shot.',
    tools: ['CapCut', 'AI video creation'],
    image: '/projects/short-5.mp4',
    imageAlt: 'Vertical phone mockup showing a video editing timeline with a cinematic frame and yellow captions',
  },
  {
    id: 'Short-Form Reel Edit-6',
    title: 'Short-Form Reel Edit-6',
    category: 'Video Editing',
    description: 'A vertical reel cut in CapCut with beat-synced transitions, captions and an AI-generated opening shot.',
    tools: ['CapCut', 'AI video creation'],
    image: '/projects/short-6.mp4',
    imageAlt: 'Vertical phone mockup showing a video editing timeline with a cinematic frame and yellow captions',
  },
  {
    id: 'Short-Form Reel Edit-7',
    title: 'Short-Form Reel Edit-7',
    category: 'Video Editing',
    description: 'A vertical reel cut in CapCut with beat-synced transitions, captions and an AI-generated opening shot.',
    tools: ['CapCut', 'AI video creation'],
    image: '/projects/short-7.mp4',
    imageAlt: 'Vertical phone mockup showing a video editing timeline with a cinematic frame and yellow captions',
  },
  {
    id: 'Short-Form Reel Edit-8',
    title: 'Short-Form Reel Edit-8',
    category: 'Video Editing',
    description: 'A vertical reel cut in CapCut with beat-synced transitions, captions and an AI-generated opening shot.',
    tools: ['CapCut', 'AI video creation'],
    image: '/projects/short-8.mp4',
    imageAlt: 'Vertical phone mockup showing a video editing timeline with a cinematic frame and yellow captions',
  },
]

export function getProject(id: string): Project {
  const project = projects.find((item) => item.id === id)
  if (!project) {
    throw new Error(`Unknown project: ${id}`)
  }
  return project
}
