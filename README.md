# MyPortfolio — Full-Stack Portfolio (COMP 229 Assignment 3)

A React front end connected to Node.js + Express REST APIs over MongoDB, with
sign up, sign in, JWT authentication and **user / admin roles**. Built on top of
Assignment 2 (backend) and Assignment 1 (React front end).

**Charles Shalua** · Centennial College · Fall 2026

---

## 1. What it does

| Who | Can do |
|---|---|
| Visitor (not signed in) | View every page, send a message through the Contact form, sign up, sign in |
| **User** (signed up through the site) | Everything a visitor can do. Read-only: no create, edit or delete |
| **Admin** (hardcoded into MongoDB by `npm run seed:admin`) | Full CRUD on **Projects**, **Education (qualifications)** and **Contact messages** directly from the site |

All entries made from the front end are saved in MongoDB. The UI hides the
admin controls from non-admins, but the real enforcement is on the server:
every write checks the JWT **and** the role, so a user calling the API directly
still gets `403`.

## 2. Project layout

```
MyPortfolio/
├── server.js                  connect to MongoDB, then listen on 3000
├── server/
│   ├── express.js             middleware + routes
│   ├── config/config.js       every .env value (incl. ADMIN_*) in one place
│   ├── models/                contact, project, qualification, user (+ role)
│   ├── controllers/
│   │   ├── crud.factory.js    the six CRUD handlers, written once
│   │   ├── auth.controller.js signin / signout / me + guards:
│   │   │                      requireSignin, isAdmin, isOwnerOrAdmin
│   │   └── user.controller.js never lets "role" be set through the API
│   ├── routes/                one file per resource
│   ├── seed.js                creates the admin (+ optional sample content)
│   └── seed-data.js           sample projects / qualifications / contact
├── client/                    React 19 + Vite front end
│   └── src/
│       ├── api/               fetch wrapper + one object per resource
│       ├── context/           AuthProvider (useReducer) + useAuth()
│       ├── hooks/             useForm (controlled forms), useCollection (CRUD state)
│       ├── components/        FormField, ProtectedRoute, AdminPanel, ConfirmButton,
│       │                      ProjectForm, QualificationForm, ContactForm, ...
│       └── pages/             Signin, Signup, Projects, Education, Contact, Messages, ...
├── tools/smoke-test.mjs       54 automated API checks incl. role rules
└── postman/                   Postman collection
```

## 3. Setup

```bash
npm install                    # backend
cd client && npm install       # front end
cd ..
copy .env.example .env         # Windows (cp on macOS/Linux), then edit it
```

`.env` keys:

| Key | Purpose |
|---|---|
| `MONGODB_URI` | local `mongodb://127.0.0.1:27017/Portfolio` or your Atlas `mongodb+srv://...` string |
| `JWT_SECRET` | any long random string |
| `ADMIN_NAME`, `ADMIN_EMAIL`, `ADMIN_PASSWORD` | the admin account written into MongoDB |
| `PORT`, `CLIENT_ORIGIN`, `NODE_ENV` | defaults: 3000, http://localhost:5173, development |

**Create the admin** (the "hardcoded admin credentials in MongoDB"):

```bash
npm run seed:admin     # creates/resets ONLY the admin account
npm run seed           # admin + REPLACES projects, qualifications, contacts with sample data
```

> On MongoDB Atlas, your current IP must be on the cluster's *Network Access*
> list or every connection fails with "Could not connect to any servers".

## 4. Running it

```bash
cd client
npm run dev            # Vite on http://localhost:5173 + Express on :3000 (nodemon)
```

Open <http://localhost:5173>. Vite proxies `/api` and `/auth` to Express, so
the front end uses relative URLs.

## 5. The REST API

| Method | URL | Who |
|---|---|---|
| GET | `/api/projects`, `/api/projects/:id` | anyone |
| POST, PUT, DELETE | `/api/projects`, `/api/projects/:id` | **admin** |
| GET | `/api/qualifications`, `/api/qualifications/:id` | anyone |
| POST, PUT, DELETE | `/api/qualifications`, `/api/qualifications/:id` | **admin** |
| POST | `/api/contacts` | anyone (the Contact form) |
| GET, PUT, DELETE | `/api/contacts`, `/api/contacts/:id` | **admin** (messages hold personal data) |
| POST | `/api/users` | anyone (sign up; always role `user`) |
| GET | `/api/users`, `/api/users/:id` | anyone (no passwords returned) |
| PUT, DELETE | `/api/users/:id` | that user, or admin |
| DELETE | `/api/users` | **admin** |
| POST | `/auth/signin` | returns `{ token, user: { name, email, role } }` |
| GET | `/auth/signout` | clears the token cookie |
| GET | `/auth/me` | the signed-in user (used to restore a session on refresh) |
| GET | `/api/protected` | any signed-in user (demo) |

Send the token as `Authorization: Bearer <token>`. Errors are `{ "error": "..." }`
with 400 (validation), 401 (no/bad token), 403 (wrong role / not owner), 404.

## 6. Testing

With the server running:

```bash
node tools/smoke-test.mjs
```

It signs up a user, signs in as the admin from `.env`, and checks every
endpoint for visitor, user and admin, including that a sign-up sending
`role: "admin"` is still a `user`. Everything it creates is deleted.

Lint and build the front end:

```bash
cd client
npm run lint
npm run build
```

## 7. Design notes

- **Roles live in the token and the database.** `role` is in the JWT payload
  so guards need no DB call; `/auth/me` re-reads it from MongoDB on page load,
  so a stale browser session can't keep admin rights.
- **Role can never be set through the API.** `user.controller` strips `role`
  from every create/update body; only `seed.js` creates the admin.
- **State management.** Auth state is a `useReducer` behind React Context
  (`AuthProvider`). Each list page uses `useCollection`, which updates local
  state only after the server confirms, so the screen always matches MongoDB.
  Every form is a controlled form built on `useForm` (values, errors,
  submitting, server error).
- **One CRUD factory** on the server, mirrored by one `resource()` helper on
  the client.
- **Password storage.** PBKDF2 (SHA-512, 10,000 iterations, per-user salt);
  the hash and salt are never returned.
