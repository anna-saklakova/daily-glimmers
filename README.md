# Daily Glimmers

Capture a small good moment in one sentence, then return to it whenever you need.

**[Open app →](https://daily-glimmers.lovable.app/)** · [View demo](docs/demo.md) · [Landing page](https://daily-glimmers.lovable.app/landing)

[![Daily Glimmers: notice the good. Open the journal.](docs/preview.png)](https://daily-glimmers.lovable.app/)

Free to use · Works in your browser · No streaks, no pressure

## A little space for the good

| Capture | Revisit | Reflect |
| :--- | :--- | :--- |
| Write a short note and choose a tag. | Browse your calendar, choose a date range, and filter by tag. | See themes across your week or month and rediscover a saved moment. |

Use **Sport, Connection, Leisure, Work, Nutrition,** and **Living** to organize your moments. Edit or delete entries whenever you need.

## Get started

1. [Open Daily Glimmers](https://daily-glimmers.lovable.app/) and create an account with email or Google.
2. Choose a day, write something good that happened, select a tag, and press **Add**.
3. Browse past entries or open **Insights** for the last 7 days, 30 days, or all time.

Your journal follows your account across devices. Missing a day is fine.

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

[More projects by Anna Saklakova →](https://github.com/anna-saklakova#selected-projects)
