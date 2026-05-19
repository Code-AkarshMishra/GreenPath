# The Green Path - AI Pollution Route Navigator

> 🌍 Find the cleanest routes. Breathe healthier. Navigate smarter.

A cutting-edge AI-powered SaaS platform that helps users find the least-polluted, most health-conscious routes through their city by analyzing real-time air quality, traffic, construction zones, and industrial emissions.

## 🎯 Vision

Transform urban navigation from being solely time/distance-based to **health and environment-focused**. Help people make conscious choices about their routes while reducing their exposure to harmful air pollutants.

## ✨ Key Features

- **🗺️ AI-Powered Route Optimization**: Analyze multiple routes and recommend the healthiest option
- **💨 Real-Time AQI Monitoring**: Live air quality index for every road segment
- **❤️ Personalized Health Score**: Routes scored based on individual health profiles
- **🚨 Smart Alerts**: Notifications for high-pollution zones and construction areas
- **📊 Analytics Dashboard**: Track exposure and health impact over time
- **🤖 AI Chat Assistant**: Ask for route recommendations in natural language
- **🌐 GIS-Based Mapping**: Interactive maps with pollution heatmaps and overlays
- **👥 Community Features**: Share routes, compare with others, collective impact tracking

## 🏗️ Architecture

### Tech Stack

**Frontend:**
- Next.js 15 (App Router) + TypeScript
- TailwindCSS + shadcn/ui for premium UI
- Framer Motion + GSAP for cinematic animations
- Zustand for state management
- React Query for data fetching
- Mapbox GL for GIS visualization
- Three.js for 3D effects

**Backend:**
- Node.js + Next.js API Routes
- Supabase PostgreSQL for data
- Redis for real-time caching
- JWT + NextAuth for authentication

**AI/ML:**
- OpenAI GPT-4 API for conversational AI
- Embeddings for semantic search
- Custom route optimization algorithms
- AQI prediction models

**GIS & Data:**
- Mapbox API
- OpenStreetMap
- Google Maps API
- Real-time environmental data sources

## 📁 Project Structure

```
the-green-path-project/
├── app/                          # Next.js App Router
│   ├── api/                      # API routes
│   ├── (auth)/                   # Auth pages
│   ├── (dashboard)/              # Dashboard pages
│   ├── layout.tsx                # Root layout
│   ├── page.tsx                  # Landing page
│   └── providers.tsx             # Context providers
├── components/
│   ├── ui/                       # shadcn/ui components
│   ├── animations/               # Animation components
│   ├── dashboard/                # Dashboard components
│   └── map/                      # Map/GIS components
├── lib/
│   ├── ai/                       # AI services
│   ├── gis/                      # GIS utilities
│   ├── db/                       # Database queries
│   └── utils.ts                  # Utility functions
├── hooks/                        # React hooks
├── store/                        # Zustand stores
├── types/                        # TypeScript types
├── styles/                       # Global CSS
├── database/                     # Database schema & migrations
└── public/                       # Static assets
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ & npm/yarn
- Supabase account
- Mapbox API key
- OpenAI API key
- Google Maps API key

### Installation

1. **Clone and setup:**
```bash
cd the-green-path-project
npm install
```

2. **Configure environment:**
```bash
cp .env.local.example .env.local
# Edit .env.local with your API keys
```

3. **Run development server:**
```bash
npm run dev
```

Visit `http://localhost:3000`

## 🔐 Security

- JWT-based authentication
- Row-level security in PostgreSQL
- Input validation and sanitization
- Rate limiting on API endpoints
- Secure password hashing with bcrypt
- HTTPS enforced in production

## 📊 Core Features Roadmap

- [x] Landing page with premium design
- [x] Project structure and configuration
- [ ] Authentication system (login/signup)
- [ ] Dashboard layout
- [ ] Map experience with Mapbox integration
- [ ] Route optimization engine
- [ ] Health score calculation
- [ ] AI route assistant
- [ ] Analytics dashboard
- [ ] User settings and preferences
- [ ] Admin dashboard
- [ ] Mobile-responsive design

## 🌟 Production Features

All components include:
- ✨ Premium glassmorphism design
- 🎬 Cinematic animations and transitions
- 🎨 Gradient text and glowing effects
- 📱 Full responsive design
- ♿ Accessibility features
- ⚡ Performance optimizations
- 🔒 Security best practices

## 📄 License

MIT License - see LICENSE file

---

**Making cities healthier, one route at a time.** 🌍💚

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
