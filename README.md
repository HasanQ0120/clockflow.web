# CloakFlow - Zero-Leak Hybrid AI Workspace

Live App: https://vercel.app

CloakFlow is a privacy-first hybrid AI workspace built for the Google #BuildHybridAI 2026 Hackathon. It intercepts sensitive credentials, personal names, phone numbers, API keys, and payment details locally in your browser using Chrome's on-device Gemini Nano (`firebase/ai` with `InferenceMode.PREFER_ON_DEVICE`) before sending sanitized prompts to Cloud Gemini (`InferenceMode.ONLY_IN_CLOUD`), then restores your real details locally in the final answer.

## Key Features
- Local-First Secret Firewall (0 raw secret bytes sent to external servers)
- Use Fake Names (Synthetic persona mode for natural cloud replies)
- Cloak & Use Anywhere (Copy safe prompts to use anywhere and restore replies locally)
- Custom Whitelist / Blacklist Rules, File Uploads (.txt, .csv, .json, .env, .md), and Downloadable Privacy Receipts
- 100% Offline Mode powered by Chrome Built-in Gemini Nano

## Local Setup
1. Clone the repository: `git clone https://github.com`
2. Install dependencies: `npm install`
3. Copy `.env.example` to `.env` and add your Firebase project credentials.
4. Run locally: `npm run dev`
