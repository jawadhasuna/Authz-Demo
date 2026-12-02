# 🍕 Pizza Palace — Authorisation Demo (IDOR & RBAC)

A tiny Next.js site built for a class presentation on **Authorisation: broken access control, IDOR and role-based access control**.

The shop has the tastiest pizza and the worst security. A big button in the header switches between
**🔓 VULNERABLE MODE** and **🔒 SECURE MODE**, so the same URL can be shown broken and then fixed.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000 and log in as **Ali** (`ali123`), **Sara** (`sara123`) or **Boss** (`boss123`).
The passwords are printed on the login page. They are **authentication** only -- proving who you are
says nothing about what you are allowed to see, which is the whole point of this demo.
No database: everything lives in `lib/data.ts`.

## The two demos

| Demo | Mode | Logged in as | URL | What you see |
|---|---|---|---|---|
| IDOR hack | 🔓 | Ali | `/orders/2` | Sara's secret order (red banner) |
| IDOR fixed | 🔒 | Ali | `/orders/2` | 403 Forbidden |
| RBAC hack | 🔓 | Ali | `/admin` | Admin panel (red banner) |
| RBAC fixed | 🔒 | Ali | `/admin` | 403 Forbidden |
| Admin OK | 🔒 | Boss | `/admin` | Admin panel, no banner |

Presenter shortcut links (set the login + mode cookies and jump to a page):

- `/demo?user=1&mode=vulnerable&to=/orders/2`
- `/demo?user=1&mode=secure&to=/admin`
- `/demo?user=3&mode=secure&to=/admin`

## Where the important code is

- `app/orders/[id]/page.tsx` — the IDOR check: `if (order.userId !== user.id) return <Forbidden />`
- `app/admin/page.tsx` — the role check: `if (user.role !== "admin") return <Forbidden />`
- `lib/data.ts` — the fake users and orders
- `lib/auth.ts` — reads the login cookie and the mode cookie

## Presentation

- `Pizza-Palace-Authorisation.pptx` — the 15-slide deck with speaker notes
- `SLIDES.md` — slide-by-slide script, demo cheat-sheet and answers to likely questions

## Takeaway

**Never trust the URL. Check on the server. Every single time.**
