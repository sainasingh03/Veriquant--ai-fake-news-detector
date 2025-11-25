<user_request>VERIQUANT (Editorial × Futuristic theme, full project)

Project name: VERIQUANT — AI Fake News Detector
Theme: Editorial Aether — a newspaper-inspired UI with a futuristic animated background and polished UI/UX</user_request>

<todo_list>
1. Create Editorial Aether design system: implement CSS tokens, typography (Libre Baskerville + Inter), animated background with paper-fiber particles, and core UI components (Masthead, HeadlineTicker, PaperCard, VerdictBanner, EvidenceRail)
2. Build analyzer flow: create /analyze page with text/URL/image input, implement /result/[id] page with two-column editorial layout (article view + evidence rail), add fold-open and scan-beam animations with Framer Motion
3. Implement backend API with Prisma + PostgreSQL: auth endpoints (register/login/JWT), analysis endpoints (text/url/image), history, admin approval, GDPR data download/delete, include seed data with 12 sample analyses
4. Create Python FastAPI ML microservice with baseline TF-IDF + LogisticRegression model for fake news detection, return verdict JSON with confidence/features/explanation, provide train.ipynb notebook
5. Build remaining pages: homepage with animated hero and ticker, /team page auto-populated from team data, /history with archived clippings UI, /admin dashboard with review queue, generate logo.svg and Lottie animations, add docker-compose.yml for full stack deployment
</todo_list>