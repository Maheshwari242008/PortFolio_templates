// Edit these once. Empty values render as "coming soon" instead of a dead link.
export const site = {
  brand: 'Webora Studio',
  instagram: '', // e.g. 'https://instagram.com/yourhandle'
  email: '',     // e.g. 'hello@weborastudio.com'
  phone: '',     // e.g. '+91 00000 00000'
}
export const categories = ['All', 'Students', 'Developers', 'Designers', 'Minimal', 'Dark Mode', 'Creative']
// To add a template: add an entry to scripts/build_templates.py, run `npm run templates`,
// then add a matching entry here (slug must match).
export const templates = [
  { slug: 'minimal-student', name: 'Minimal Student Portfolio', desc: 'Clean, light layout for showcasing coursework, projects and skills.', tags: ['HTML', 'CSS', 'Responsive'], cats: ['Students', 'Minimal'] },
  { slug: 'modern-developer', name: 'Modern Developer Portfolio', desc: 'Code-inspired design with project cards and a tech stack grid.', tags: ['HTML', 'CSS', 'Dev'], cats: ['Developers'] },
  { slug: 'dark-mode', name: 'Dark Mode Portfolio', desc: 'Sleek dark theme with neon accents that is easy on the eyes.', tags: ['Dark', 'Glow', 'Modern'], cats: ['Dark Mode', 'Developers'] },
  { slug: 'creative-designer', name: 'Creative Designer Portfolio', desc: 'Bold colours and large type to spotlight visual work.', tags: ['Bold', 'Visual', 'Gradient'], cats: ['Designers', 'Creative'] },
  { slug: 'job-seeker', name: 'Professional Job Seeker Portfolio', desc: 'Resume-first structure with experience, skills and contact CTA.', tags: ['Resume', 'Corporate', 'Clean'], cats: ['Students', 'Minimal'] },
  { slug: 'animated', name: 'Animated Portfolio', desc: 'Floating shapes, gradient motion and scroll-in reveals.', tags: ['Animation', 'Gradient', 'Fun'], cats: ['Creative', 'Dark Mode'] },
  { slug: 'one-page', name: 'One-Page Portfolio', desc: 'Everything on a single page with a sticky section menu.', tags: ['One-page', 'Sticky nav', 'Simple'], cats: ['Students', 'Developers', 'Minimal'] },
  { slug: 'elegant-personal', name: 'Elegant Personal Portfolio', desc: 'Refined serif typography for a calm, personal brand.', tags: ['Serif', 'Elegant', 'Personal'], cats: ['Designers', 'Minimal', 'Creative'] },
]
