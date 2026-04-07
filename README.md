# ContentForge – Smart Content & SEO SaaS Platform

ContentForge is a production-ready Full-Stack SaaS application designed to automate high-quality content creation. It integrates advanced AI models to generate SEO-optimized articles, provide real-time SEO scoring, and create visual assets, all managed through a credit-based subscription system.

### 1. AI ContentForge

- **Smart Generator:** Leverages Google Gemini Pro / OpenAI GPT-4 to create long-form blogs, emails, and social media posts.
- **Streaming UI:** Real-time text generation (word-by-word) for a seamless user experience.
- **Modular Prompts:** Context-aware prompting for different content tones and industries.

### 2. SEO & Editor Suite

- **Interactive Editor:** A custom-built rich text editor (TipTap/Quill) for post-generation fine-tuning.
- **SEO Analysis:** A proprietary logic engine that calculates keyword density, readability, and structural health (H1-H3 tags).
- **Live Score Gauge:** Dynamic visual feedback on content quality.

### 3. AI Image Studio

- **Visual Assets:** Integrated DALL-E 3 / Stable Diffusion for generating featured images based on article topics.
- **Cloud Storage:** Automated image optimization and hosting via Cloudinary.

### 4. SaaS Infrastructure

- **Secure Auth:** Multi-factor authentication via NextAuth (Google, GitHub, and Credentials).
- **Credit System:** A robust backend logic that manages user balances and restricts access based on usage.
- **Payment Gateway:** Secure checkout flow with Stripe/SSLCommerz, featuring automated Webhooks for instant credit top-ups.

## 🛠️ Technical Stack

- **Frontend:** Next.js 14 (App Router), TypeScript, Tailwind CSS, Shadcn UI.
- **Backend:** Next.js Serverless Functions, Node.js.
- **Database:** MongoDB (Mongoose ODM).
- **State Management:** TanStack Query (React Query).
- **Animations:** Framer Motion.
- **Payments:** Stripe / SSLCommerz API.
- **AI Integration:** Google Generative AI SDK, OpenAI API, Vercel AI SDK.

## 📂 Project Structure

```text
├── src/
│   ├── app/              # Routes: Auth, Dashboard, Billing, Editor
│   ├── components/       # Atomic UI, AI Forms, SEO Gauges, Sidebar
│   ├── lib/              # DB Config, AI Clients, Shared Utilities
│   ├── models/           # Mongoose Schemas (User, Content, Payment)
│   ├── services/         # Business Logic: SEO Scoring, Prompt Engineering
│   ├── hooks/            # Custom React hooks for AI streaming
│   └── middleware.ts     # Route protection & Auth guards
```

## ⚙️ Installation & Setup

2. **Install dependencies:**
   npm install

3. **Environment Variables:**
   Create a `.env.local` file and add the following:

   ```env
   DATABASE_URL=
   NEXTAUTH_SECRET=
   GOOGLE_CLIENT_ID=
   GOOGLE_CLIENT_SECRET=
   GEMINI_API_KEY=
   STRIPE_SECRET_KEY=
   STRIPE_WEBHOOK_SECRET=
   ```

4. **Run the development server:**
   npm run dev

## 🛡️ Security Features

- **Webhook Validation:** Ensures payment data cannot be spoofed.
- **Rate Limiting:** Prevents API abuse.
- **Input Sanitization:** Protects against XSS in the rich text editor.
