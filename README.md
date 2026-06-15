# VisionPrompt AI

A professional Image-to-Prompt SaaS platform. Upload any image and instantly generate optimized prompts for **Midjourney**, **FLUX**, **SDXL**, and more — powered by a local LLaVA vision model.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16, App Router, TypeScript |
| Styling | Tailwind CSS v4, shadcn/ui components |
| Animation | Framer Motion |
| Auth | NextAuth v5 (Credentials + JWT) |
| Database | PostgreSQL + Prisma ORM v7 |
| AI | LLaVA-1.5-7B-HF (local API) |
| Validation | Zod + React Hook Form |

---

## Quick Start

### 1. Prerequisites

- Node.js 20+
- PostgreSQL database
- LLaVA API running at `http://localhost:8000/image-to-prompt`

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment

```bash
cp .env.example .env
```

Edit `.env`:
```env
DATABASE_URL="postgresql://postgres:password@localhost:5432/visionprompt"
NEXTAUTH_SECRET="your-secret-32-chars"
NEXTAUTH_URL="http://localhost:3000"
LLAVA_API_URL="http://localhost:8000/image-to-prompt"
```

Generate a strong secret:
```bash
openssl rand -base64 32
```

### 4. Set up the database

```bash
npx prisma migrate dev --name init
```

### 5. Run the development server

```bash
npm run dev
```

Open [http://localhost:3002](http://localhost:3002).

---

## LLaVA API

The app expects a local service at `LLAVA_API_URL` that accepts:

```
POST /image-to-prompt
Content-Type: multipart/form-data

field: image (file)
```

Response:
```json
{
  "description": "A detailed description of the image...",
  "prompt": "A raw AI prompt suggestion..."
}
```

The Prompt Builder Engine then transforms this into 5 professional formats.

---

## Project Structure

```
visionprompt-ai/
├── app/
│   ├── (marketing)/        # Landing page
│   ├── (dashboard)/        # Protected app pages
│   │   ├── dashboard/      # Upload + generate
│   │   ├── history/        # Generation history
│   │   └── account/        # Profile + usage
│   ├── api/
│   │   ├── generate/       # POST — run generation
│   │   ├── history/        # GET — list generations
│   │   ├── history/[id]/   # GET/DELETE — single generation
│   │   ├── account/        # GET — account info
│   │   └── usage/          # GET — monthly usage stats
│   ├── login/
│   ├── register/
│   └── forgot-password/
├── components/
│   ├── ui/                 # Base shadcn/ui components
│   ├── dashboard/          # Upload zone, prompt results, modals
│   └── landing/            # Hero, features, pricing, FAQ, CTA
├── lib/
│   ├── ai/                 # LLaVA client + Prompt Builder Engine
│   ├── auth.ts             # NextAuth config
│   ├── db.ts               # Prisma client (PrismaPg adapter)
│   ├── usage.ts            # Plan limit logic
│   ├── rate-limit.ts       # In-memory rate limiter
│   └── validations.ts      # Zod schemas
├── prisma/
│   └── schema.prisma
├── public/uploads/         # Local image storage
├── proxy.ts                # Auth proxy (Next.js 16)
├── Dockerfile
└── docker-compose.yml
```

---

## Features

- **Image Analysis** — LLaVA vision AI analyzes subjects, composition, lighting, mood
- **5 Prompt Formats** — General, Midjourney (`--ar 16:9 --stylize 250 --quality 2`), FLUX, SDXL, JSON
- **Generation History** — Search, paginate, copy, delete, download JSON
- **Free Plan** — 20 generations/month with upgrade prompt
- **Pro Plan** — Unlimited (Stripe-ready architecture)
- **Rate Limiting** — 10 req/min per user on generate endpoint
- **Security** — bcrypt passwords, JWT sessions, server-side auth checks, file validation

---

## Docker

```bash
cp .env.example .env
# fill in NEXTAUTH_SECRET and other vars

docker-compose up -d

# Run migrations inside the container
docker-compose exec app npx prisma migrate deploy
```

---

## Database Migrations

```bash
# Create a migration
npx prisma migrate dev --name <migration-name>

# Apply in production
npx prisma migrate deploy

# Open Prisma Studio
npx prisma studio
```

---

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `DATABASE_URL` | PostgreSQL connection string | ✅ |
| `NEXTAUTH_SECRET` | JWT signing secret (32+ chars) | ✅ |
| `NEXTAUTH_URL` | App base URL | ✅ |
| `LLAVA_API_URL` | LLaVA service endpoint | ✅ |

---

## Roadmap

- [ ] Stripe integration for Pro plan payments
- [ ] S3/R2 image storage
- [ ] Batch image processing
- [ ] API key access
- [ ] Prompt history CSV export
