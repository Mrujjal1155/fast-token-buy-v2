## লক্ষ্য

GitHub repo `Mrujjal1155/kind-connections-3b54738a` (একটা credit/top-up e-commerce site, Vite + React Router + Supabase Edge Functions stack-এ বানানো) কে Lovable workspace-এ আনা, যাতে Lovable এর মধ্যেই edit করা যায় এবং Supabase backend (database + edge functions) সম্পূর্ণ চালু থাকে।

## কেন এই path

- ঐ repo Lovable দিয়েই বানানো — তাই stack (Vite + React Router + `src/pages/`) সরাসরি compatible।
- এই বর্তমান project TanStack Start template — different stack, migration costly।
- নতুন project বানালে stack mismatch নেই, সব file as-is কাজ করবে।

## সীমাবদ্ধতা (গুরুত্বপূর্ণ)

Lovable এখনো existing GitHub repo সরাসরি import করতে পারে না। তাই workflow হবে: **নতুন project বানাও → GitHub-এ connect করো (Lovable নতুন repo তৈরি করবে) → পুরোনো repo এর সব file নতুন project-এ copy করো → Supabase migrations চালাও → secrets সেট করো।**

## ধাপসমূহ

### ১. নতুন Lovable project তৈরি (তোমাকে করতে হবে)
- Lovable dashboard-এ যাও → "New Project" → একটা blank project বানাও।
- Project এর ভিতরে গিয়ে Plus (+) menu → GitHub → Connect project → "Create Repository"। Lovable একটা নতুন GitHub repo বানাবে।

### ২. পুরোনো repo এর code নতুন project-এ আনা
দুটো option:
- **A. Local clone + push (recommended):** তোমার laptop-এ পুরোনো repo clone করো, নতুন Lovable repo এর remote সেট করো, force push করো। 2 মিনিটে সব file চলে আসবে।
- **B. Lovable-ক