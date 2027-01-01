# Steffin Thomas: Data Engineering Portfolio

Portfolio of a data engineer: production work, data projects and skills. Built with Next.js 15, TypeScript and Tailwind CSS.

**Live website:** [www.steffinthomas.com](https://www.steffinthomas.com)

---

## ✨ Features at a Glance

* 🎨 **Modern, Responsive UI** – Optimized for all devices using Tailwind CSS & ShadCN UI
* 🤖 **AI Chatbot** – Genkit + Gemini model answers questions about my projects and skills (hidden for now, until its API key is ready)
* 📂 **Easy Content Management** – Centralized data in `data.ts` for quick updates
* 💼 **Project Showcase** – Diagrams, dashboards, details and code links for each project
* 📬 **Contact Form** – Integrated with EmailJS + validation using React Hook Form & Zod
* 🖌️ **Customizable Theme** – Simple to adjust colors and styles with CSS variables

---

## 🚀 Tech Stack

**Frontend:**

* [Next.js 15](https://nextjs.org/) (App Router)
* [Tailwind CSS](https://tailwindcss.com/)
* [ShadCN UI](https://ui.shadcn.com/)

**AI Integration:**

* [Genkit](https://firebase.google.com/docs/genkit) (Google)
* Gemini 2.5 Flash Model

**UI & Interactivity:**

* [Framer Motion](https://www.framer.com/motion/)
* [Lucide React](https://lucide.dev/)

**Forms:**

* [React Hook Form](https://react-hook-form.com/)
* [Zod](https://zod.dev/)
* [EmailJS](https://www.emailjs.com/)

**Deployment:**

* [Vercel](https://vercel.com/) (production hosting)
* Firebase Hosting (optional backup)

---

## 📂 Project Structure

```bash
/
├── public/                  # Static files (images, icons, fonts)
├── src/
│   ├── ai/                  # Genkit AI chatbot logic
│   │   ├── flows/portfolio-chatbot.ts
│   │   ├── chat-limits.ts   # Chatbot message limits
│   │   ├── rate-limit.ts
│   │   ├── genkit.ts
│   │   └── portfolio-context.ts
│   │
│   ├── app/                 # Next.js App Router setup
│   │   ├── globals.css      # Global styles & theme
│   │   ├── layout.tsx       # Root layout
│   │   └── page.tsx         # Main landing page
│   │
│   ├── components/          # UI Components
│   │   ├── common/          # Shared (Navbar, Footer, etc.)
│   │   ├── landing/         # Landing page sections
│   │   └── ui/              # ShadCN primitives
│   │
│   ├── hooks/               # Custom React hooks
│   │   └── use-toast.ts
│   │
│   └── lib/                 # Utilities & Data
│       ├── data.ts          # Centralized content (projects, skills, etc.)
│       └── utils.ts
│
├── next.config.ts           # Next.js config
├── package.json             # Dependencies
└── tsconfig.json            # TypeScript config
```

---

## 🛠️ Getting Started

Follow these steps to run the project locally:

### 1. Prerequisites

* Node.js v20.9+
* npm or yarn installed

### 2. Clone the Repository

```bash
git clone https://github.com/Steffin12-git/studio.git
cd studio
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory and add:

```env
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
GEMINI_API_KEY=your_gemini_api_key
```

*(The EmailJS IDs come from the EmailJS dashboard. Without them, the contact form opens the visitor's email app. For the AI chatbot, generate a Gemini API key.)*

### 5. Start Development Server

```bash
npm run dev
```

### 6. Visit Localhost

Open [http://localhost:9002](http://localhost:9002) in your browser.

---

## ☁️ Deployment

* Hosted on **Vercel** with GitHub integration
* Every push to `main` triggers an automatic deployment
* Custom domain connected: [steffinthomas.com](https://steffinthomas.com)
* SSL certificates managed automatically by Vercel

---

## 📬 Contact

Want to collaborate or connect? Reach me here:

* 📧 Email: [steffinthomas12@gmail.com](mailto:steffinthomas12@gmail.com)
* 💼 LinkedIn: [linkedin.com/in/steffin-thomas-b85549260](https://www.linkedin.com/in/steffin-thomas-b85549260/)

---

## 📜 License

This project is licensed for **educational and reference purposes only**.  
You are free to view and study the code to learn from it.  
However, reuse, redistribution, or modification for personal or commercial use is **not permitted**.  

All rights reserved © 2025 Steffin Thomas.

