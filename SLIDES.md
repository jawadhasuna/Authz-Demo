# 🍕 Pizza Palace — Authorisation Presentation (15 slides, 3 presenters)

Rule for every slide: **one heading, max two sentences, one snippet OR one live demo.**
Keep the browser open at http://localhost:3000 the whole time. Start in 🔓 VULNERABLE MODE.

---

## PRESENTER 1 — The setup (slides 1–5)

### Slide 1 — Title
**"Who are you, and what are you allowed to see?"**
Sub: Authorisation · Broken Access Control · IDOR · RBAC
(Background idea: pizza emoji rain, red/green padlocks)

### Slide 2 — Meet Pizza Palace
"The tastiest pizza shop with the worst security."
LIVE: open http://localhost:3000, show the home page, click Login, show the three users: Ali, Sara, Boss.

### Slide 3 — Authentication vs Authorisation
- **Authentication** = *Who are you?* (the ID check at the door)
- **Authorisation** = *What are you allowed to do?* (the VIP list inside)
One line: "Logging in is NOT the same as being allowed."

### Slide 4 — Broken Access Control = #1
"OWASP Top 10, 2021: Broken Access Control is the **#1** web security risk."
Sub: It simply means the server forgot to ask "are you allowed?"

### Slide 5 — Our fake "database"
Snippet (lib/data.ts):
```ts
{ id: 1, userId: 1, pizza: "Pepperoni Party",        secretNote: "Deliver before my mom gets home" }
{ id: 2, userId: 2, pizza: "Extra Cheese Overload",  secretNote: "Do NOT tell my gym trainer" }
```
Say: "Order 1 belongs to Ali (userId 1). Order 2 belongs to Sara (userId 2). Remember that."

---

## PRESENTER 2 — IDOR (slides 6–10)

### Slide 6 — What is IDOR?
**Insecure Direct Object Reference**
= "The ID is in the URL. Change the ID, get someone else's stuff."
Picture: a URL bar with `/orders/1` and a hand changing 1 → 2.

### Slide 7 — LIVE DEMO: the hack 😈
1. Login as **Ali**. Go to My Orders. Click "Pepperoni Party" → URL is `/orders/1`.
2. Change the URL to `/orders/2`. Press Enter.
3. 😱 Red banner: you're reading Sara's "Do NOT tell my gym trainer" order.
(Pause for the laugh. Then try `/orders/3` too.)

### Slide 8 — The vulnerable code
Snippet (app/orders/[id]/page.tsx — BEFORE):
```ts
const { id } = await params;          // number from the URL
const user  = await getCurrentUser(); // who is logged in
const order = getOrder(Number(id));

return <OrderDetails order={order} />; // 😬 we never asked "is this yours?"
```
Say: "The server trusted the URL. The URL is typed by the user. Never trust the user."

### Slide 9 — The fix: ONE line
Snippet (AFTER):
```ts
const order = getOrder(Number(id));

if (order.userId !== user.id) {       // 🔒 does this order belong to YOU?
  return <Forbidden />;               // 403
}

return <OrderDetails order={order} />;
```
Say: "Authorisation is literally one `if`. The hard part is remembering to write it."

### Slide 10 — LIVE DEMO: the fix works ✅
1. Click the red 🔓 VULNERABLE MODE button → it turns green 🔒 SECURE MODE.
2. Refresh `/orders/2` as Ali → **🚫 403 Forbidden: "Order #2 is not yours, Ali."**
3. Go to `/orders/1` → still works. Ali sees only Ali's pizza.

---

## PRESENTER 3 — RBAC + wrap-up (slides 11–15)

### Slide 11 — Roles: not everyone is the Boss
**Role-Based Access Control (RBAC)**
= every user has a *role* (user / admin), every page has a *required role*.
Snippet:
```ts
{ id: 1, name: "Ali",  role: "user"  }
{ id: 3, name: "Boss", role: "admin" }
```

### Slide 12 — LIVE DEMO: the hack 😈 (part 2)
1. Switch back to 🔓 VULNERABLE MODE. Stay logged in as **Ali** (a normal user).
2. Type `/admin` in the URL.
3. 😱 Ali is inside the Admin Panel: all customers, all secret notes, Delete buttons.
Say: "Hiding the link is not security. If the page exists, someone will type the URL."

### Slide 13 — The fix: check the ROLE on the server
Snippet (app/admin/page.tsx — AFTER):
```ts
const user = await getCurrentUser();

if (user.role !== "admin") {          // 🔒 are you allowed in here?
  return <Forbidden />;               // 403
}
```
LIVE: switch to 🔒 SECURE MODE, refresh `/admin` → **403: "Ali, you are a user, not an admin."**
Login as Boss → admin panel opens. ✅

### Slide 14 — Real world: this really happens
- **Facebook (2015)**: a researcher deleted *any* photo album by changing an album ID in a request.
- **First American Financial (2019)**: ~885 million bank/mortgage documents exposed by changing a number in a URL.
- **Peloton (2021)**: anyone could read any user's private profile data by changing a user ID.
One sentence: "All of these were IDOR. All of them were missing one `if`."

### Slide 15 — Takeaway
**"Never trust the URL. Check on the server. Every. Single. Time."**
- 🔑 Authenticate: who are you?
- 🔒 Authorise: is this *yours*? (IDOR) · are you *allowed*? (RBAC)
- 🙅 Hidden ≠ secure. The client can be changed; the server cannot.
"Thanks — go check your own projects tonight 🍕"

---

## Running the site
```
cd ~/authz-demo
npm run dev
```
Open http://localhost:3000

## Demo cheat-sheet (print this)
| Step | Mode | Logged in as | URL | What you see |
|---|---|---|---|---|
| IDOR hack | 🔓 | Ali | /orders/2 | Sara's secret order (red banner) |
| IDOR fixed | 🔒 | Ali | /orders/2 | 403 Forbidden |
| RBAC hack | 🔓 | Ali | /admin | Admin panel (red banner) |
| RBAC fixed | 🔒 | Ali | /admin | 403 Forbidden |
| Admin OK | 🔒 | Boss | /admin | Admin panel, no banner |

## If someone asks a hard question
- "Isn't the cookie also fakeable?" → Yes! In real apps the cookie is a signed session token the user can't forge. We kept it simple for the demo. Authorisation check stays the same.
- "Why not just hide the admin link?" → The URL still exists. Security must be on the server, not in the menu.
- "Where does this check go in a real app?" → Same place: in the server code that loads the data, before returning it. Many teams put it in a shared function so nobody forgets.
