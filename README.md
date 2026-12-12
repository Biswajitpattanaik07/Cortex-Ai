<p align="center">
  <img src="assets/banner.svg" alt="CortexAI" width="100%">
</p>

<p align="center">
  <a href="https://cortex-ai-rose.vercel.app"><img src="https://img.shields.io/badge/Live_Demo-Open_CortexAI-7c3aed?style=for-the-badge" alt="Live demo"></a>
  <a href="https://github.com/Biswajitpattanaik07/Cortex-Ai"><img src="https://img.shields.io/badge/GitHub-Source_Code-181717?style=for-the-badge&logo=github" alt="GitHub"></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB" alt="React">
  <img src="https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite">
  <img src="https://img.shields.io/badge/Redux-764ABC?style=flat-square&logo=redux&logoColor=white" alt="Redux">
  <img src="https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white" alt="Node.js">
  <img src="https://img.shields.io/badge/Express-000000?style=flat-square&logo=express&logoColor=white" alt="Express">
  <img src="https://img.shields.io/badge/MongoDB-47A248?style=flat-square&logo=mongodb&logoColor=white" alt="MongoDB">
  <img src="https://img.shields.io/badge/Redis-DC382D?style=flat-square&logo=redis&logoColor=white" alt="Redis">
  <img src="https://img.shields.io/badge/Firebase-FFCA28?style=flat-square&logo=firebase&logoColor=black" alt="Firebase">
  <img src="https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white" alt="Docker">
  <img src="https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel&logoColor=white" alt="Vercel">
  <img src="https://img.shields.io/badge/Render-46E3B7?style=flat-square&logo=render&logoColor=black" alt="Render">
</p>

<p align="center">
  <b>An AI assistant for chat, coding, PDF, PPT, image generation and web search,<br>
  built as a microservices project with a premium React interface.</b>
</p>

<p align="center">
  <a href="#-about">About</a> ·
  <a href="#-features">Features</a> ·
  <a href="#-system-architecture">Architecture</a> ·
  <a href="#-getting-started">Getting started</a> ·
  <a href="#-deployment">Deployment</a> ·
  <a href="#-roadmap">Roadmap</a>
</p>

<img src="assets/divider.svg" alt="" width="100%">

## ✨ About

**CortexAI** is a full-stack AI assistant. You sign in with Google, pick a mode (Chat, Coding, PDF, PPT, Image or Search), and a **LangGraph agent** chooses the right model and tools to answer. Usage is credit based, with plans and Razorpay checkout.

The backend is split into five small services behind one API gateway, so each part (login, chat history, AI, billing) can be developed, deployed and scaled on its own.

> 🌐 **Live demo:** https://cortex-ai-rose.vercel.app
> The demo runs on free hosting. If nobody has used it for a while, the first request can take about a minute while the services wake up. Payments are in Razorpay **test mode**.

## 📸 Screenshots

Add your images to a `screenshots` folder and keep these names, or edit the paths.

| Home | Chat | Mobile |
|:---:|:---:|:---:|
| <img src="screenshots/home.png" alt="Home" width="300"> | <img src="screenshots/chat.png" alt="Chat" width="300"> | <img src="screenshots/mobile.png" alt="Mobile" width="140"> |

<img src="assets/divider.svg" alt="" width="100%">

## 🚀 Features

| | Feature | Details |
|---|---|---|
| 💬 | **Smart chat** | Conversations are saved and listed in the sidebar |
| 💻 | **Coding mode** | Writes and explains code |
| 📄 | **PDF and PPT** | Creates documents and presentations from a prompt |
| 🖼️ | **Image generation** | FLUX model on Cloudflare Workers AI |
| 🔎 | **Web search** | Live answers with Tavily |
| 🧠 | **Auto mode** | A LangGraph router picks the best agent for the prompt |
| 🔐 | **Google login** | Firebase Authentication with a secure login cookie |
| 💳 | **Credits and plans** | Razorpay checkout, per-agent credit cost and rate limits |
| 🎨 | **Premium UI** | Animated preloader, responsive layout, Terms, Privacy and Developer pages |

## 🏗️ System architecture

```mermaid
flowchart TB
  subgraph Client["Client"]
    U["User browser"]
  end

  subgraph Vercel["Vercel"]
    FE["React + Vite frontend"]
  end

  subgraph Render["Render"]
    GW["API Gateway :8000<br/>CORS, login check, proxy"]
    AU["Auth service :8001"]
    CH["Chat service :8002"]
    AG["Agent service :8003<br/>LangGraph agents"]
    BI["Billing service :8004"]
    RD[("Redis<br/>rate limits")]
  end

  subgraph External["Data and third-party services"]
    MG[("MongoDB Atlas")]
    FB["Firebase Auth"]
    RP["Razorpay"]
    AI["Google AI, Groq,<br/>Tavily, Cloudflare AI"]
  end

  U --> FE
  FE -->|"/api/*"| GW
  GW --> AU
  GW --> CH
  GW --> AG
  GW --> BI
  GW --> RD
  AU --> MG
  AU --> FB
  CH --> MG
  AG --> CH
  AG --> MG
  AG --> RD
  AG --> AI
  BI --> MG
  BI --> RP
```

The gateway checks the login cookie, then forwards each request to the right service together with the user's details.

### 🔑 Login flow

```mermaid
sequenceDiagram
  actor User
  participant FE as Frontend
  participant FB as Firebase
  participant GW as Gateway
  participant AU as Auth service
  participant DB as MongoDB

  User->>FE: Click Continue with Google
  FE->>FB: Open Google sign-in popup
  FB-->>FE: ID token
  FE->>GW: POST /api/auth with the token
  GW->>AU: Forward request
  AU->>FB: Verify token with Admin SDK
  AU->>DB: Find or create the user
  AU-->>FE: Set login cookie
  FE->>GW: GET /api/me
  GW-->>FE: Current user, plan and credits
```

### 🤖 AI request flow

```mermaid
sequenceDiagram
  actor User
  participant FE as Frontend
  participant GW as Gateway
  participant AG as Agent service
  participant RD as Redis
  participant AI as AI providers
  participant DB as MongoDB
  participant CH as Chat service

  User->>FE: Send a prompt
  FE->>GW: POST /api/agent with cookie
  GW->>GW: protect checks the cookie
  GW->>AG: Forward with user details
  AG->>RD: Check the agent rate limit
  AG->>AG: LangGraph picks the agent
  AG->>AI: Call the model or tool
  AI-->>AG: Result
  AG->>DB: Deduct credits after success
  AG->>CH: Save the messages
  AG-->>FE: Answer, files or image link
```

### 💳 Payment flow

```mermaid
sequenceDiagram
  actor User
  participant FE as Frontend
  participant GW as Gateway
  participant BI as Billing service
  participant RP as Razorpay
  participant DB as MongoDB

  User->>FE: Choose a plan
  FE->>GW: POST /api/billing to create an order
  GW->>BI: Forward request
  BI->>RP: Create order
  RP-->>FE: Open checkout
  User->>RP: Pay
  FE->>GW: Send payment result
  GW->>BI: Verify the payment signature
  BI->>DB: Add credits and update plan
  BI-->>FE: Updated credits
```

> The diagrams show the design of the project. If you change how a service works, update the matching diagram.

<img src="assets/divider.svg" alt="" width="100%">

## 🧰 Tech stack

| Layer | Technology |
|---|---|
| Frontend | React, Vite, Redux, React Router |
| Gateway | Express, express-http-proxy, Helmet, Morgan, cookie-parser, CORS |
| Services | Node.js and Express (auth, chat, agent, billing) |
| AI | LangGraph, Google AI, Groq, Tavily, Cloudflare Workers AI (FLUX) |
| Database | MongoDB Atlas |
| Cache and limits | Redis with ioredis |
| Authentication | Firebase Authentication and Admin SDK |
| Payments | Razorpay |
| DevOps | Docker, Docker Compose, Vercel, Render |

## 🤖 Agents

| Agent | What it does |
|---|---|
| Chat | General conversation and answers |
| Coding | Writes, explains and fixes code |
| Vision | Understands uploaded images |
| Image | Improves the prompt, then generates an image with FLUX |
| PDF | Builds a PDF document |
| PPT | Builds a presentation |
| Search | Searches the web with Tavily and summarises |

## 🔌 API routes (through the gateway)

| Route | Protected | Goes to |
|---|:---:|---|
| `/api/auth` | No | Auth service |
| `/api/me` | Yes | Gateway, current user |
| `/api/chat` | Yes | Chat service |
| `/api/agent` | Yes | Agent service |
| `/api/billing` | Yes | Billing service |
| `/uploads` | No | Static files |

## 💎 Plans

| Plan | Price | Credits |
|---|---|---|
| Free | ₹0 | 100 |
| Starter | ₹199 | 500 |
| Pro | ₹499 | 1000 |

## 📁 Project structure

```
Cortex-Ai
├── assets/                 README banner and divider
├── frontend/
│   ├── src/
│   │   ├── components/     Preloader and UI parts
│   │   ├── features/       App features
│   │   ├── hooks/          useCurrentUser and more
│   │   ├── pages/          Home, Terms, Privacy, Developer
│   │   ├── redux/          Store and slices
│   │   └── utils/
│   └── vercel.json         Forwards /api to the gateway
└── backend/
    ├── gateway/            Entry point, CORS, login check, proxy
    ├── services/
    │   ├── auth/           Login and users
    │   ├── chat/           Conversations and messages
    │   ├── agent/          LangGraph agents, limits, credits
    │   └── billing/        Plans and Razorpay
    ├── shared/redis/       Shared Redis client
    └── docker-compose.yml
```

<img src="assets/divider.svg" alt="" width="100%">

## 🏁 Getting started

**You need:** Node.js 20 or newer, a MongoDB database, a Redis server, a Firebase project, and API keys for the AI providers.

```bash
git clone https://github.com/Biswajitpattanaik07/Cortex-Ai.git
cd Cortex-Ai
```

**1. Backend.** Create the `.env` files below, then start each service:

```bash
cd backend/gateway && npm install && node index.js
cd backend/services/auth && npm install && node index.js
cd backend/services/chat && npm install && node index.js
cd backend/services/agent && npm install && node index.js
cd backend/services/billing && npm install && node index.js
```

Or run everything with Docker:

```bash
cd backend
docker compose up --build
```

**2. Frontend.**

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173.

## 🔐 Environment variables

Never commit real values. Keep every `.env` file and `serviceAccount.json` out of Git.

<details>
<summary><b>frontend/.env</b></summary>

```env
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
VITE_SERVER_URL=http://localhost:8000
VITE_RAZORPAY_KEY=
```
</details>

<details>
<summary><b>backend/gateway/.env</b></summary>

```env
PORT=8000
REDIS_URL=redis://localhost:6379
AUTH_SERVICE=http://localhost:8001
CHAT_SERVICE=http://localhost:8002
AGENT_SERVICE=http://localhost:8003
BILLING_SERVICE=http://localhost:8004
FRONTEND_URL=http://localhost:5173
```
</details>

<details>
<summary><b>backend/services/auth/.env</b></summary>

```env
PORT=8001
MONGODB_URL=
REDIS_URL=
FRONTEND_URL=
FIREBASE_PROJECT_ID=
FIREBASE_CLIENT_EMAIL=
FIREBASE_PRIVATE_KEY=
```
</details>

<details>
<summary><b>backend/services/chat/.env</b></summary>

```env
PORT=8002
MONGODB_URL=
```
</details>

<details>
<summary><b>backend/services/agent/.env</b></summary>

```env
PORT=8003
MONGODB_URL=
REDIS_URL=
CHAT_SERVICE=http://localhost:8002
AUTH_SERVICE=http://localhost:8001
GATEWAY_URL=http://localhost:8000
AGENT_PUBLIC_URL=http://localhost:8003
GOOGLE_API_KEY=
GROQ_API_KEY=
TAVILY_API_KEY=
CF_ACCOUNT_ID=
CF_API_TOKEN=
```
</details>

<details>
<summary><b>backend/services/billing/.env</b></summary>

```env
PORT=8004
MONGODB_URL=
REDIS_URL=
AUTH_SERVICE=http://localhost:8001
RAZORPAY_KEY_ID=
RAZORPAY_KEY_SECRET=
```
</details>

## ☁️ Deployment

```mermaid
flowchart LR
  Dev["Developer"] -->|"git push"| GH["GitHub"]
  GH -->|"auto deploy"| VE["Vercel<br/>frontend"]
  GH -->|"auto deploy"| R1["Render<br/>gateway"]
  GH -->|"auto deploy"| R2["Render<br/>auth"]
  GH -->|"auto deploy"| R3["Render<br/>chat"]
  GH -->|"auto deploy"| R4["Render<br/>agent"]
  GH -->|"auto deploy"| R5["Render<br/>billing"]
  R1 --- KV[("Render Key Value<br/>Redis")]
  R2 --- DB[("MongoDB Atlas")]
```

**Backend on Render.** Create one Web Service per service from this repo.

| Setting | Value |
|---|---|
| Root Directory | `backend` |
| Build Command | `npm install && npm install --prefix services/<name>` |
| Start Command | `cd services/<name> && node index.js` |

For the gateway, use `gateway` instead of `services/<name>`. Create a Render Key Value instance for Redis, and replace every `localhost` link with the matching Render URL. The auth service also needs `serviceAccount.json` as a Render Secret File.

**Frontend on Vercel.**

1. Set the Root Directory to `frontend`.
2. Add all `VITE_` variables.
3. Set `VITE_SERVER_URL` to your Vercel URL, and let `frontend/vercel.json` forward `/api` calls to the gateway. This keeps the login cookie on one site.

**Last steps.** Add your Vercel domain to Firebase under Authentication, Authorized domains, and set `FRONTEND_URL` on the gateway and auth services.

## 🛡️ Security notes

- Secrets live in environment variables and are never committed
- The login uses a cookie, and the gateway checks it before any private route
- Helmet and CORS are enabled on the gateway
- Each agent has a rate limit, and credits are charged only after a successful result
- Rotate any key that was ever shown in public

## ⚠️ Known limitations

- Free Render services sleep when idle, so the first request is slow
- Generated images are saved on the service disk and are lost when it restarts
- Payments use Razorpay test mode only

## 🗺️ Roadmap

- [x] Google login and saved chat history
- [x] Chat, coding, PDF, PPT, image and search agents
- [x] Credit plans with Razorpay
- [x] Animated preloader and premium pages
- [ ] Permanent cloud storage for generated files
- [ ] Streaming responses
- [ ] Usage dashboard for each user
- [ ] Automated tests and CI

## 🤝 Contributing

Issues and pull requests are welcome. For a large change, please open an issue first.

1. Fork the repo
2. Create a branch: `git checkout -b feature/my-feature`
3. Commit and push your changes
4. Open a pull request

## 📄 License

Add a `LICENSE` file, for example the MIT license, before others reuse your code.

## 👨‍💻 Author

**Biswajit Pattanaik**
[GitHub](https://github.com/Biswajitpattanaik07) · [Live demo](https://cortex-ai-rose.vercel.app)

<p align="center">
  <img src="assets/divider.svg" alt="" width="100%">
  <br>
  ⭐ If you like this project, please give it a star!
</p>
