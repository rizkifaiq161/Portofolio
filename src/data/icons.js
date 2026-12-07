// Logos for tools, shown instead of plain text.
// Icons are served by Iconify (https://icon-sets.iconify.design) — free, no install needed.
// Key = the tool name exactly as written in profile.js (skills, project stack, design tools).
// Names without an entry here are shown as a normal text tag.
//
// To add one: find the logo on icon-sets.iconify.design, then add  'Name': L('set/icon-name')
// invertDark: true → for black logos, so they stay visible in dark mode.

const L = (id, extra = {}) => ({ src: `https://api.iconify.design/${id}.svg${extra.color ? `?color=${encodeURIComponent(extra.color)}` : ''}`, ...extra })

const vue = L('logos/vue')
const tailwind = L('logos/tailwindcss-icon')
const gemini = L('simple-icons/googlegemini', { color: '#8E75B2' })

export const icons = {
  HTML: L('logos/html-5'),
  CSS: L('logos/css-3'),
  JavaScript: L('logos/javascript'),
  Vue: vue,
  'Vue 3': vue,
  'Vue Router': vue,
  Nuxt: L('logos/nuxt-icon'),
  'Tailwind CSS': tailwind,
  'Tailwind CSS v4': tailwind,
  Vite: L('logos/vitejs'),
  Git: L('logos/git-icon'),
  'Node.js': L('logos/nodejs-icon'),
  Leaflet: L('simple-icons/leaflet', { color: '#199900' }),
  'Chart.js': L('logos/chartjs'),
  'GitHub Actions': L('logos/github-actions'),
  Vercel: L('logos/vercel-icon', { invertDark: true }),
  'Cloudflare Workers': L('logos/cloudflare-workers-icon'),
  Python: L('logos/python'),
  Excel: L('vscode-icons/file-type-excel'),
  Gemini: gemini,
  'Gemini API': gemini,
  Figma: L('logos/figma'),
  'Spring Boot': L('logos/spring-icon'),
  Java: L('logos/java'),
  JUnit: L('simple-icons/junit5', { color: '#25A162' }),
  k6: L('simple-icons/k6', { color: '#7D64FF' }),
  Docker: L('logos/docker-icon'),
  'GitLab CI/CD': L('logos/gitlab'),
  GitLab: L('logos/gitlab'),
  'AWS EC2': L('logos/aws-ec2'),
  Prometheus: L('logos/prometheus'),
  Grafana: L('logos/grafana'),
  Keycloak: L('simple-icons/keycloak', { color: '#2C8EBB' }),
  Odoo: L('simple-icons/odoo', { color: '#875A7B' }),
}

export const iconFor = (name) => icons[name] || null
