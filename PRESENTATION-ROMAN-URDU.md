# 🍕 Pizza Palace — Presentation Guide (Roman Urdu)

Deck: **`Pizza-Palace-Authorisation-FINAL.pptx`** — 28 slides.
Har slide ke **speaker notes** me poora script likha hai (kya bolna hai, kahan rukna hai, agar demo bigre to kya karna hai). PowerPoint me neeche "Click to add notes" wala hissa, ya **View → Notes Page**.

> Agar presentation ke beech me kuch bhool jao — notes khol lo, sab wahan likha hai.

---

## 1. Kal subah ka setup (5 minute)

```powershell
cd "$HOME\Documents\Authz-Demo"; npm run dev
```

Phir browser me: `http://localhost:3000` → **Ali** se login → header ka button **laal 🔓 VULNERABLE MODE** hona chahiye.

**Login passwords** (login page par bhi likhe hain, bhoolne ka dar nahi):

| User | Password |
|---|---|
| Ali | `ali123` |
| Sara | `sara123` |
| Boss | `boss123` |

> Password = **Authentication** (“tum kaun ho”). Yeh theek kaam karta hai. Presentation ka maqsad **Authorisation** hai (“tumhein kya dekhne ki ijazat hai”) — aur wohi toota hua hai.

Agar laptop ka masla ho, to live link kholo: **https://authzdemo.vercel.app** (Appendix C slide par bhi likha hai).

---

## Do concept videos (class ko pehle yeh dikhao)

Folder: `public/videos/`

| Video | Kya dikhati hai | Lambai |
|---|---|---|
| `1-website-kaise-chalti-hai.mp4` | Client, server, request, response, website ki 3 layers, status codes | ~1 min 45 sec |
| `2-api-key-aur-security.mp4` | API, API key, teen gates, data leak (IDOR), fix, role check, check server par kyun | ~2 min |

Yeh videos **deck ke andar nahi hain** — alag files hain. Slide Show se Alt+Tab kar ke chala lo.
**Kab chalani hain:** Video 1 bilkul shuru me (Slide 2 ke baad). Video 2 Slide 7 ke baad, live demo se pehle.
Dono me awaaz nahi hai — presenter saath saath bolta jaye. Har scene ke neeche caption likha hota hai, wohi parh do.

---

## 2. Kis ne kya present karna hai

| Presenter | Slides | Topic | Waqt |
|---|---|---|---|
| **1** | 1 – 9 | Kyun zaroori hai, nuksan, Authn vs Authz, OWASP #1, setup | ~6 min |
| **2** | 10 – 15 | IDOR — live hack, code, fix, live fix | ~6 min |
| **3** | 16 – 25 | RBAC — live hack, fix, developer slides, asli cases, takeaway | ~7 min |
| — | 26 – 28 | Appendix — present **nahi** karna, sirf reference | — |

**Slide 23 aur 24** par do **animations** hain — 23 par IDOR (20 second), 24 par RBAC (23 second). Dono **Slide Show mode (F5)** me khud chalti hain. Edit mode me nahi chalti — ghabrana nahi.

---

## 3. Slide-by-slide (aik line har slide)

### Presenter 1
1. **Title** — "Tum kaun ho, aur tumhein kya dekhne ki ijazat hai?"
2. **Roadmap** — teen hisse, teen presenters
3. **Kyun zaroori hai** — data sab ka aik jagah hota hai; deewar sirf code me hoti hai
4. **Kya nuksan** — privacy, paisa, data delete, company ka jurmana
5. **Authn vs Authz** — *"Login ho jana, ijazat mil jana NAHI hai."*  
   Yahan password wali baat bolni hai: *"Ali ka password `ali123` bilkul sahi hai — phir bhi thori der me wohi Ali, Sara ka order khol lega. Masla password ka nahi, authorisation ka hai."*
6. **Broken Access Control = OWASP #1** — hostel wali misaal
7. **Do shaklein** — Horizontal (IDOR) aur Vertical (RBAC)
8. **Meet Pizza Palace** — LIVE: home, login, teen users
9. **Fake database** — *Order 1 = Ali ka, Order 2 = Sara ka* (yeh zaroor bolna)

### Presenter 2
10. **IDOR kya hai** — ID URL me padi hai, badlo, doosre ka samaan
11. **LIVE HACK** 😈 — `/orders/1` → `/orders/2` → Sara ka secret note
12. **Vulnerable code** — server ke paas dono cheezein thein, compare nahi kiya
13. **Fix: aik `if`** — *"Mushkil kaam yaad rakhna hai, likhna nahi."*
14. **LIVE FIX** ✅ — button → **F5** → 403 → phir `/orders/1` theek chalta hai
15. **UUID fix nahi hai** — optional slide, agar koi poochay

### Presenter 3
16. **RBAC** — har user ka role, har page ka zaroori role
17. **LIVE HACK 2** 😈 — Ali `/admin` type kar ke andar
18. **Fix: role check** — phir SECURE + F5 → 403, phir Boss se login → khul gaya
19. **Check kahan likhte hain** — server par, shared helper, deny by default
20. **Sirf pages nahi** — API, delete, BOLA / BFLA
21. **Asli duniya** — Facebook, First American (88 crore), Peloton
22. **Developer checklist** — optional
23. **IDOR animation** — 20 second ka recap, chalne do
24. **RBAC animation** — 23 second: Ali `/admin` likhta hai → panel khul gaya → role check → 403 → Boss ke liye phir bhi khulta hai
25. **Takeaway** — *"Never trust the URL. Check on the server. Every single time."*

### Appendix (present nahi karna)
26. Mushkil sawalon ke jawab
27. Demo cheat sheet (print kar lo)
28. Code aur live link

---

## 4. Teen cheezein jo bhoolni nahi

1. **Button dabane ke baad hamesha F5.** Warna page purana dikhta rahega aur demo "fail" lagega.
2. **Slide 14 ka Step 4 aur Slide 18 ka Step 2 mat chhodna.** Yani fix ke baad yeh dikhana ke Ali ko apna order, aur Boss ko admin panel, **phir bhi theek milta hai**. Isi se sabit hota hai ke security ne website kharab nahi ki.
3. **Slide 17 par `/admin` link par click mat karna — URL TYPE karna.** Header me link dikh raha hai; notes me likha hai ke is ke baare me kya bolna hai.

---

## 5. Demo cheat sheet

| Step | Mode | Login | URL | Kya dikhega |
|---|---|---|---|---|
| IDOR hack | 🔓 VULNERABLE | Ali | `/orders/2` | Sara ka order + laal banner |
| IDOR fixed | 🔒 SECURE | Ali | `/orders/2` | 403 Forbidden |
| Apna order | 🔒 SECURE | Ali | `/orders/1` | Theek khulta hai ✅ |
| RBAC hack | 🔓 VULNERABLE | Ali | `/admin` | Admin panel + laal banner |
| RBAC fixed | 🔒 SECURE | Ali | `/admin` | 403 Forbidden |
| Admin OK | 🔒 SECURE | Boss | `/admin` | Admin panel, banner nahi ✅ |

---

## 6. Code me do important jagahein

Dono files me **BEFORE / AFTER** comments andar likhe hain, saath me "KHUD TRY KARO" wali line:

- [`app/orders/[id]/page.tsx`](app/orders/%5Bid%5D/page.tsx) — IDOR ka ownership check
- [`app/admin/page.tsx`](app/admin/page.tsx) — RBAC ka role check

GitHub par in files ko edit kar ke save karoge to Vercel khud dobara deploy kar dega — live site par farq ~1 minute me nazar aa jata hai.
