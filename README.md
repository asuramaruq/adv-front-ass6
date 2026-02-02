# Project Board SSR - Next.js Migration

This project is a migration of the React SPA (project-board) to Next.js with Server-Side Rendering (SSR), fulfilling Assignment 6 requirements.

### 1. SSR/SSG Configuration
- **App Router**: Uses Next.js 14 App Router for modern SSR
- **Server Components**: Page layout is server-rendered for optimal performance
- **Client Components**: Interactive components marked with `'use client'` directive
- **Suspense Boundaries**: Loading states prevent layout shift during hydration

### 2. Hydration Mismatch Resolution
- **Deterministic Initial State**: Server and client render with the same initial state
- **Deferred localStorage Access**: localStorage is only accessed after hydration via `useEffect`
- **isHydrated Flag**: Tracks hydration status to manage client-specific rendering
- **Dynamic Imports**: Stepper component loaded client-side only with `ssr: false`

### 3. Lighthouse Optimization (LCP/CLS)
- **Font Optimization**: Using `next/font/google` with display: swap
- **CSS Modules**: Scoped CSS prevents style conflicts
- **Fixed Dimensions**: Components have explicit min-heights to prevent CLS
- **Loading Skeletons**: Reserve space during loading
- **Preconnect**: DNS prefetch for external resources

### 4. API Routes
- `GET /api/projects` - Fetch all projects
- `POST /api/projects` - Create new project
- `PUT /api/projects` - Sync project state
- `DELETE /api/projects/[id]` - Delete project
- `POST /api/projects/[id]/tasks` - Create task
- `DELETE /api/projects/[id]/tasks/[taskId]` - Delete task
- `POST /api/projects/[id]/tasks/[taskId]` - Move task


### Prerequisites
- Node.js 18.17 or later
- npm or yarn

### Installation

```bash
cd project-board-ssr
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```

### Lighthouse Audit

1. Run production build: `npm run build && npm start`
2. Open Chrome DevTools → Lighthouse
3. Run Performance audit

obtained score is 100

## 📁 Project Structure

```
project-board-ssr/
├── src/
│   ├── app/
│   │   ├── layout.tsx         # Root layout with font optimization
│   │   ├── page.tsx           # Server-rendered home page
│   │   ├── loading.tsx        # Loading skeleton (prevents CLS)
│   │   ├── error.tsx          # Error boundary
│   │   ├── not-found.tsx      # 404 page
│   │   ├── globals.css        # Global styles
│   │   └── api/               # API routes
│   │       └── projects/
│   │           ├── route.ts
│   │           └── [id]/
│   │               ├── route.ts
│   │               └── tasks/
│   │                   ├── route.ts
│   │                   └── [taskId]/
│   │                       └── route.ts
│   ├── components/
│   │   ├── MainApp.tsx        # Client component (navigation)
│   │   ├── Board/             # Kanban board components
│   │   │   ├── Board.tsx
│   │   │   ├── Column.tsx
│   │   │   └── Task.tsx
│   │   └── Stepper/           # Multi-step form components
│   │       ├── index.ts
│   │       ├── Stepper.tsx
│   │       ├── Step.tsx
│   │       ├── Steps.tsx
│   │       ├── Progress.tsx
│   │       ├── Navigation.tsx
│   │       └── StepperDemo.tsx
│   ├── context/
│   │   ├── projectContexts.ts
│   │   └── ProjectContext.tsx
│   ├── hooks/
│   │   ├── useProjectContext.ts
│   │   └── useProjectManager.ts
│   ├── reducers/
│   │   └── projectReducer.ts
│   └── types/
│       └── project.ts
├── next.config.js             # Next.js configuration
├── tsconfig.json              # TypeScript configuration
└── package.json
```

## 📊 Performance Features

| Feature | Implementation |
|---------|---------------|
| **LCP** | Font preloading, optimized critical CSS |
| **CLS** | Fixed dimensions, loading skeletons |
| **FID** | Code splitting, client-side hydration |
| **SEO** | Metadata API, semantic HTML |


## 📝 Migration Notes

### Changes from SPA to SSR:

1. **Router**: React Router → Next.js App Router
2. **State Management**: Context API preserved with SSR-safe patterns
3. **CSS**: Plain CSS → CSS Modules for better scoping
4. **Build**: Vite → Next.js bundler
5. **Rendering**: Client-only → Server + Client hybrid

### Preserved Features:
- All board functionality (CRUD operations)
- Stepper component with compound pattern
- LocalStorage persistence
- Keyboard accessibility
- ARIA support

## 📚 References

- [Next.js Documentation](https://nextjs.org/docs)
- [App Router Migration](https://nextjs.org/docs/app/building-your-application/upgrading/app-router-migration)
- [Hydration Errors](https://nextjs.org/docs/messages/react-hydration-error)
- [Core Web Vitals](https://web.dev/vitals/)
