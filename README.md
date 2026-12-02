<div align="center">

# Daily Glimmers ✨

**A calm space to capture the small good moments of everyday life.**

**[Try Daily Glimmers →](https://daily-glimmers.lovable.app/)** · [Explore the landing page](https://daily-glimmers.lovable.app/landing) · [Get started](#get-started)

Free to use · Works in your browser · No streaks, no pressure

</div>

[![Daily Glimmers: notice the good, one glimmer a day. An illustrative journal card reads: A quiet walk after a busy day.](docs/preview.svg)](https://daily-glimmers.lovable.app/)

A kind message. A good cup of coffee. A quiet win. Daily Glimmers helps you save these moments in a personal journal and return to them later. One sentence is enough.

## A little space for the good

| Capture | Revisit | Reflect |
| :--- | :--- | :--- |
| Write a short note and choose a tag. | Browse your calendar, select a day or date range, and filter by tag. | Explore **Insights** for the last 7 days, 30 days, or all time. |

Organize moments into **Sport, Connection, Leisure, Work, Nutrition,** and **Living**. Edit or delete entries whenever you need. Insights shows which themes appear most often and brings back a random saved moment.

## Get started

1. [Open Daily Glimmers](https://daily-glimmers.lovable.app/) and create an account with email or Google.
2. Choose a day, write something good that happened, select a tag, and press **Add**.
3. Come back whenever you like. Browse past entries or open **Insights** to see your collection grow.

Your journal is linked to your account, so you can access it across devices. Use a phone, tablet, or desktop browser. Missing a day is fine.

<details>
<summary><strong>Run your own copy</strong></summary>

Built with React, TypeScript, Vite, Tailwind CSS, shadcn/ui, and Supabase / Lovable Cloud.

```sh
git clone https://github.com/anna-saklakova/daily-glimmers.git
cd daily-glimmers
npm ci
```

Copy `.env.example` to `.env` and set your own Supabase project values. Set up the database using [`supabase/migrations`](supabase/migrations), deploy the functions in [`supabase/functions`](supabase/functions), and configure authentication and redirect URLs for your domain. Google sign-in also uses Lovable Cloud.

```sh
npm run dev
```

Open `http://localhost:8080` for the journal or `http://localhost:8080/landing` for the landing page. Use `npm run build` to create a production build.

</details>

---

Created by [Anna Saklakova](https://github.com/anna-saklakova) · [Explore more projects](https://github.com/anna-saklakova#selected-projects).
