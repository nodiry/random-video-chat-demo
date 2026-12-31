# Hello, Stranger.

> Anonymous random video chat — a portfolio demonstrator by [glasscube.uz](https://glasscube.uz)

Live at **[stranger.glasscube.uz](https://stranger.glasscube.uz)**  
Source: [github.com/nodiry/random-video-chat-demo](https://github.com/nodiry/random-video-chat-demo)

---

## What it does

Users visit the site, pick a nickname, and are matched with a random stranger for a live video call. Everything is anonymous and ephemeral — no accounts, no history, no database. When you leave, your name is freed and your session is gone.

## How it works

```
User A visits                         User B visits
     │                                      │
     ▼                                      ▼
 Pick nickname                         Pick nickname
     │                                      │
     └──────► Socket.IO signaling ◄─────────┘
                     │
              Matchmaking queue
                     │
         Both users get "matched"
                     │
        WebRTC offer/answer exchange
                     │
        ┌────────────────────────────┐
        │  Direct peer-to-peer video │
        └────────────────────────────┘
```

- **Signaling** is handled by the backend via Socket.IO
- **Video** streams directly browser-to-browser over WebRTC (no server relay)
- **Nicknames** are held in server memory for the duration of the session
- Disconnect → name is freed, session ends

## Project structure

```
hellostranger/
├── api/          Bun + Socket.IO signaling server
│   ├── main.ts
│   ├── services/socket.ts
│   └── utils/cache.ts
├── ui/           React + Vite frontend
│   └── src/
│       ├── components/
│       │   ├── LandingScreen.tsx
│       │   ├── ChatScreen.tsx
│       │   └── HowItWorksModal.tsx
│       └── hooks/
│           ├── socket.ts
│           └── webrtc.ts
└── README.md
```

## Running locally

**Backend** (runs on port 8888):
```bash
cd api
bun install
bun dev
```

**Frontend** (runs on port 5173):
```bash
cd ui
bun install
cp .env.example .env   # set VITE_API_URL=http://localhost:8888
bun dev
```

## Make it yours

1. Clone it and copy `ui/.env.example` to `ui/.env`. On Vercel, add the same names in the project settings.
2. Fill in the values. They are read at build time, so rebuild after a change:

| Variable | What it changes |
|---|---|
| `VITE_API_URL` | Address of your API |
| `VITE_APP_NAME` | Product name, in the header and the page title |
| `VITE_COMPANY_NAME` | Name before the product name and in the footer. Empty hides the footer |
| `VITE_COMPANY_URL` | Link to your main site. Empty hides it |
| `VITE_REPO_URL` | GitHub link in the header. Empty hides it |
| `VITE_LOGO_URL` | Logo and tab icon. Empty uses `ui/public/logo.svg` |
| `VITE_SITE_URL` | Public address of the UI, for search engines and link previews |
| `VITE_ANALYTICS_URL` | Address of an analytics script. Empty loads nothing |

In `api/.env`, `ORIGINS` is the list of UI addresses that may connect.

`cd ui && bun run check:brand` builds the app as "Acme" and fails if the original brand is still in it.

## Deployment

| Service  | URL                       |
| -------- | ------------------------- |
| Frontend | stranger.glasscube.uz     |
| Backend  | wsv.glasscube.uz          |

The frontend is a static Vite build. The backend is a single Bun process.

## Tech stack

| Layer       | Tech                         |
| ----------- | ---------------------------- |
| Runtime     | Bun                          |
| Backend     | Socket.IO 4                  |
| Frontend    | React 19 + Vite 7            |
| Styling     | Tailwind CSS v4              |
| Animations  | Framer Motion                |
| Icons       | Lucide React                 |
| P2P video   | WebRTC (browser native)      |
| Signaling   | Socket.IO over WebSocket     |
| State       | In-memory (Map)              |

## Known limitations

- No TURN server — connections may fail on restrictive NATs/firewalls
- Single-server only — no horizontal scaling
- In-memory state — restart clears all users
- No moderation, no abuse protection

For a production deployment you'd add STUN/TURN infrastructure, persistent sessions, and auth. This project intentionally keeps none of that.

## License

MIT
