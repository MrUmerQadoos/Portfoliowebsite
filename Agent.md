
# 🤖 Agent Instructions — Umer Qadoos Portfolio Admin System

## WHO I AM
- Name: Umer Qadoos
- Role: Full Stack Developer & AI Automation Engineer
- Location: Islamabad, Pakistan
- Portfolio stack: React + TypeScript + Tailwind CSS + Framer Motion + Zustand + Vite

---

## WHAT YOU NEED TO BUILD
Build a complete admin dashboard at route `/admin` for my portfolio website.
The admin lets me manage my **Projects** and **Services** that are shown on the public portfolio.

---

## TECH STACK (do not change or add libraries not already installed)
- React 18 + TypeScript
- Tailwind CSS (utility classes)
- Zustand (with persist middleware) — for state that survives page reload
- Framer Motion — for animations
- Vite — bundler
- NO backend, NO database, NO API — everything is localStorage via Zustand persist

---

## DESIGN SYSTEM (follow exactly — do not invent new styles)

### Colors
- Background dark: `#0C0C0C`
- Text primary: `#D7E2EA`
- Text muted: `rgba(215,226,234,0.45)`
- Text very muted: `rgba(215,226,234,0.25)`
- Border subtle: `rgba(255,255,255,0.08)` or `border-white/10`
- Card background: `rgba(255,255,255,0.02)` or `rgba(255,255,255,0.03)`
- Danger/delete: `#f87171` with `border-red-400/20` background
- Success: `#34d399` with `border-emerald-400/20` background

### Button — Primary (matches portfolio Contact Me button)
```css
background: linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%);
outline: 2px solid white;
outline-offset: -3px;
border-radius: 9999px;
color: white;
font-weight: 600;
text-transform: uppercase;
letter-spacing: 0.2em;
border: none;
```

### Button — Ghost
```css
border: 1px solid rgba(255,255,255,0.10);
border-radius: 9999px;
background: transparent;
color: rgba(215,226,234,0.6);
font-size: 0.75rem;
font-weight: 600;
text-transform: uppercase;
letter-spacing: 0.14em;
```

### Input / Textarea
```css
border: 1px solid rgba(255,255,255,0.10);
border-radius: 12px;
background: rgba(255,255,255,0.04);
color: #D7E2EA;
padding: 12px 16px;
font-size: 0.875rem;
outline: none;
transition: border-color 0.2s;
focus → border: 1px solid rgba(255,255,255,0.20);
```

### Card / Panel
```css
border: 1px solid rgba(255,255,255,0.08);
border-radius: 20px;
background: rgba(255,255,255,0.02);
```

### Typography
- Font family: `Kanit` (already loaded in index.css)
- Headings: `font-black uppercase tracking-tight`
- Labels: `text-xs font-semibold uppercase tracking-widest`
- Body: `font-light leading-relaxed`

---

## FILE STRUCTURE TO CREATE

```
src/
├── admin/
│   ├── AdminPage.tsx          ← main admin shell with tabs + auth guard
│   ├── AdminLogin.tsx         ← password login screen
│   ├── useAdminStore.ts       ← Zustand store with persist (projects + services)
│   └── components/
│       ├── ProjectManager.tsx ← full CRUD for projects
│       └── ServiceManager.tsx ← full CRUD for services
```

---

## ROUTING (no React Router installed — use pathname check)

In `src/App.tsx`:
```tsx
const isAdmin = window.location.pathname === '/admin';
if (isAdmin) return <AdminPage />;
```

---

## AUTH SYSTEM

- Simple password check — NO JWT, NO backend
- Password is hardcoded: `umer2024`
- On success → `sessionStorage.setItem('admin-auth', 'true')`
- On page load → check `sessionStorage.getItem('admin-auth') === 'true'`
- Logout → `sessionStorage.removeItem('admin-auth')` then re-render login
- Show login screen if not authed, show dashboard if authed

---

## ZUSTAND STORE — `useAdminStore.ts`

### Project interface
```ts
interface Project {
  id: string;           // Date.now().toString() on create
  number: string;       // "01", "02" etc
  category: string;     // "AI Automation", "Full Stack", "SaaS Product"
  name: string;         // project display name
  tech: string;         // tech stack string e.g. "n8n · OpenAI · PostgreSQL"
  col1Image1: string;   // image URL — left column top image
  col1Image2: string;   // image URL — left column bottom image
  col2Image: string;    // image URL — right column large image
}
```

### Service interface
```ts
interface Service {
  id: string;
  number: string;       // "01" to "05" etc
  name: string;         // service title
  description: string;  // one paragraph description
}
```

### Store actions needed
```ts
addProject(p: Omit<Project, 'id'>): void
updateProject(id: string, p: Partial<Project>): void
deleteProject(id: string): void
addService(s: Omit<Service, 'id'>): void
updateService(id: string, s: Partial<Service>): void
deleteService(id: string): void
```

### Persist config
```ts
persist(store, { name: 'umer-admin-store' })
// persists to localStorage automatically
```

### Default seed data — Projects
```ts
[
  {
    id: '1',
    number: '01',
    category: 'AI Automation',
    name: 'WhatsApp AI Bot',
    tech: 'n8n · OpenAI · WhatsApp API · ElevenLabs · PostgreSQL',
    col1Image1: 'https://images.higgs.ai/...',
    col1Image2: 'https://images.higgs.ai/...',
    col2Image:  'https://images.higgs.ai/...',
  },
  {
    id: '2',
    number: '02',
    category: 'SaaS Product',
    name: 'Dential AI',
    tech: 'Next.js · Vapi.ai · OpenAI · Prisma · PostgreSQL · Stripe',
    col1Image1: 'https://images.higgs.ai/...',
    col1Image2: 'https://images.higgs.ai/...',
    col2Image:  'https://images.higgs.ai/...',
  },
  {
    id: '3',
    number: '03',
    category: 'Full Stack',
    name: 'ECO Survey Platform',
    tech: 'React.js · Express · MongoDB · JWT · Zustand · Multer',
    col1Image1: 'https://images.higgs.ai/...',
    col1Image2: 'https://images.higgs.ai/...',
    col2Image:  'https://images.higgs.ai/...',
  },
]
```

### Default seed data — Services
```ts
[
  { id: '1', number: '01', name: 'Full Stack Development', description: 'Building scalable web applications with React.js, Next.js, Node.js, and PostgreSQL — delivering 7+ production apps with 30% faster feature turnaround.' },
  { id: '2', number: '02', name: 'AI Automation', description: 'Designing intelligent n8n pipelines for WhatsApp bots, RAG chatbots, and email responders — eliminating 100% of manual response overhead.' },
  { id: '3', number: '03', name: 'AI Agent Development', description: 'Building agentic AI systems using OpenAI, Langchain, and Vapi.ai that handle lead capture, qualification, booking, and follow-ups autonomously 24/7.' },
  { id: '4', number: '04', name: 'API & Backend Engineering', description: 'Architecting REST and GraphQL APIs with Node.js, Express, tRPC, and secure JWT/bcrypt auth — integrated with MongoDB, PostgreSQL, and Supabase.' },
  { id: '5', number: '05', name: 'SaaS Product Development', description: 'End-to-end SaaS builds with Stripe billing, multi-role RBAC, and AI-powered features — from dental clinic platforms to e-commerce and POS systems.' },
]
```

---

## ADMIN LOGIN PAGE — `AdminLogin.tsx`

- Full screen dark background `#0C0C0C`
- Centered card `max-w-md` with `rounded-[28px]`
- Title: `Admin` — font-black uppercase
- Subtitle: `Enter password to continue` — muted
- Single password input (type=password)
- Submit button using primary gradient style
- Wrong password → show inline error message in red pill
- Correct password → call `onSuccess()` prop

---

## ADMIN PAGE SHELL — `AdminPage.tsx`

### Top bar (sticky)
- Left: `← Portfolio` link (href="/") + `Admin` label
- Right: tab switcher (Projects / Services) + Logout button
- Background: `rgba(12,12,12,0.95)` with `backdrop-filter: blur(12px)`
- Border bottom: `border-white/8`

### Tab switcher
- Pill style — both tabs in one rounded container
- Active tab: `rgba(255,255,255,0.08)` background
- Inactive tab: transparent, muted text

### Content area
- `max-w-5xl mx-auto px-6 sm:px-10 py-10 sm:py-14`
- Render `<ProjectManager />` or `<ServiceManager />` based on active tab

---

## PROJECT MANAGER — `ProjectManager.tsx`

### Layout
- Section heading `Projects` top left
- `+ Add Project` button top right
- List of existing projects below
- Add form appears above list when clicked

### Add / Edit form fields
```
Number        → text input   → placeholder "01"
Category      → text input   → placeholder "AI Automation"
Project Name  → text input   → placeholder "WhatsApp AI Bot"
Tech Stack    → text input   → placeholder "n8n · OpenAI · PostgreSQL"
Image 1 URL   → text input   → placeholder "https://cloudinary.com/..."
Image 2 URL   → text input   → placeholder "https://cloudinary.com/..."
Image 3 URL   → text input   → placeholder "https://cloudinary.com/..."
```

### Image preview
- After each image URL input show a small `h-28` preview box
- If URL is valid → show `<img>` with `object-cover`
- If URL is empty or broken → show placeholder text "No image"
- This lets me paste a Cloudinary URL and instantly see if it loaded

### Project list item (collapsed view)
- Show 3 small `56x56px` thumbnail previews side by side
- Show project number (large muted), name, category, tech
- Edit button (ghost style)
- Delete button (red ghost style)

### Delete confirmation
- Do NOT delete immediately on click
- Show inline `Sure? | Delete | No` confirmation
- Only delete when user confirms

### Edit mode
- Replace list item with inline form (same fields as add form)
- Pre-fill all current values
- Save Changes + Cancel buttons

---

## SERVICE MANAGER — `ServiceManager.tsx`

### Layout
- Same pattern as ProjectManager
- Section heading `Services` top left
- `+ Add Service` button top right

### Add / Edit form fields
```
Number      → text input    → placeholder "06"
Name        → text input    → placeholder "Service name"
Description → textarea      → 3 rows → placeholder "Short description..."
```

### Service list item
- Show number (large muted), name bold, description small muted
- Edit + Delete buttons same pattern as projects
- Delete confirmation same inline pattern

---

## HOW PORTFOLIO SECTIONS USE ADMIN DATA

Both `ServicesSection.tsx` and `ProjectsSection.tsx` must read from the store:

```tsx
// ServicesSection.tsx
import { useAdminStore } from '../admin/useAdminStore';
const { services } = useAdminStore();
// use services array instead of hardcoded const

// ProjectsSection.tsx
import { useAdminStore } from '../admin/useAdminStore';
const { projects } = useAdminStore();
// use projects array instead of hardcoded const
```

This means when I update data in `/admin`, it instantly updates on the public portfolio.

---

## IMAGE WORKFLOW (how I add images)

1. I go to Cloudinary (or any image host)
2. I upload my project screenshot
3. I copy the image URL
4. I go to `/admin` → Projects → Edit or Add
5. I paste the URL into the image field
6. The preview box shows the image immediately
7. I save — it shows on the live portfolio

Supported URL formats:
- `https://res.cloudinary.com/...`
- `https://images.higgs.ai/...`
- Any direct `.png` `.jpg` `.webp` `.gif` URL

---

## IMPORTANT RULES FOR AGENT

1. Do NOT install new npm packages
2. Do NOT use React Router — use `window.location.pathname`
3. Do NOT use any backend or API calls
4. Do NOT use localStorage directly — always use Zustand persist
5. Do NOT change `index.css` or `App.tsx` except for the admin route check
6. Keep ALL styles consistent with the portfolio design system above
7. Every button must have `type="button"` except submit buttons in forms
8. All inputs must be controlled components with `value` + `onChange`
9. Image preview must handle broken URLs gracefully with `onError`
10. Delete must always require confirmation — never delete on single click

---

## SUMMARY OF FILES TO CREATE OR MODIFY

| File | Action |
|---|---|
| `src/admin/useAdminStore.ts` | CREATE — Zustand store with persist |
| `src/admin/AdminLogin.tsx` | CREATE — password login page |
| `src/admin/AdminPage.tsx` | CREATE — shell with tabs and auth |
| `src/admin/components/ProjectManager.tsx` | CREATE — full project CRUD |
| `src/admin/components/ServiceManager.tsx` | CREATE — full service CRUD |
| `src/App.tsx` | MODIFY — add `/admin` route check |
| `src/sections/ProjectsSection.tsx` | MODIFY — use `useAdminStore` projects |
| `src/sections/ServicesSection.tsx` | MODIFY — use `useAdminStore` services |

---

## ACCESS

- Go to: `http://localhost:5173/admin`
- Password: `umer2024`
- Change password in: `src/admin/AdminLogin.tsx` → `const ADMIN_PASSWORD`
