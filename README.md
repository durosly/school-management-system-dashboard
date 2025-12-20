# 🎓 School Management System Dashboard

![Next.js](https://img.shields.io/badge/Next.js-000000?logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-06B6D4?logo=tailwindcss&logoColor=white)
![DaisyUI](https://img.shields.io/badge/DaisyUI-5A0EF8?logo=daisyui&logoColor=white)
![Open Source](https://img.shields.io/badge/Open%20Source-Contributions%20Welcome-brightgreen)

A **modern School Management Dashboard UI** built with **Next.js, TypeScript, Tailwind CSS, and DaisyUI**.

This project is designed for:

- 🧠 Learning modern frontend architecture
- ⚡ Hackathons & rapid prototyping
- 🌱 Beginner-friendly open-source contributions
- 🎨 UI experimentation with real-world layouts

---

## 🚀 Why This Project Exists

Most beginners struggle to find **clean, real-world dashboard projects** to contribute to.

This repository aims to:

- Provide a **production-style dashboard UI**
- Encourage **first-time open-source contributors**
- Serve as a **hackathon-ready starter**
- Showcase best practices with **Next.js App Router + TypeScript**

---

## 🎨 Design Inspiration & Credit

The UI layout is inspired by the following dashboard concept:

> **School Management Dashboard**  
> Designed by **Amir Baghian**
>
> 🔗 Original Tweet:  
> https://twitter.com/amirbaqian/status/2000550748694986783

All credit goes to the original designer.  
This project is an **educational frontend implementation**, not a commercial clone.

---

## 🧰 Tech Stack

- **Framework:** Next.js (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **UI Components:** DaisyUI

---

## 📁 Project Structure

```
school-management-system-dashboard/
├── app/                          # Next.js App Router
│   ├── globals.css              # Global styles
│   ├── layout.tsx               # Root layout
│   └── (dashboard)/             # Dashboard route group
│       ├── layout.tsx           # Dashboard layout
│       ├── page.tsx             # Dashboard page
│       └── __components/        # Dashboard-specific components
│           └── calender.tsx     # Calendar component
├── types/                        # TypeScript type definitions
│   └── calendar-dates.d.ts      # Calendar dates type definitions
├── public/                       # Static assets
│   ├── file.svg
│   ├── globe.svg
│   ├── next.svg
│   ├── vercel.svg
│   └── window.svg
├── eslint.config.mjs            # ESLint configuration
├── next.config.ts               # Next.js configuration
├── postcss.config.mjs           # PostCSS configuration
├── tsconfig.json                # TypeScript configuration
├── tailwind.config.ts           # Tailwind CSS configuration
├── package.json                 # Dependencies and scripts
├── package-lock.json            # Dependency lock file
├── CONTRIBUTING.md              # Contribution guidelines
└── README.md                     # Project documentation
```

---

## ⚡ Getting Started

### 1️⃣ Clone the repository

```bash
git clone https://github.com/durosly/school-management-system-dashboard.git
cd school-management-system-dashboard

```

### 2️⃣ Install dependencies

```bash
npm install

```

### 3️⃣ Run the dev server

```bash
npm run dev
```

Visit 👉 http://localhost:3000
