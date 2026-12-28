# VERIQUANT - AI Fake News Detector

**Editorial Aether Theme** - A newspaper-inspired UI with futuristic animated background and polished UX

## 🎯 Project Overview

VERIQUANT is a comprehensive fake news detection platform that combines journalistic integrity with cutting-edge AI technology. The platform features an editorial-style interface inspired by traditional newspapers, enhanced with modern animations and a sophisticated verification system.

## ✨ Features

### Design System - Editorial Aether
- **Typography**: Libre Baskerville (serif) + Inter (sans-serif)
- **Animated Background**: Paper-fiber particle system with subtle motion
- **Color Palette**: Editorial ink, paper, red, blue, and gold accents
- **UI Components**: 
  - Masthead navigation
  - Headline ticker with auto-scrolling news
  - Paper cards with elevated and bordered variants
  - Verdict banners (verified, disputed, unverified, mixed)
  - Evidence rail with source tracking

### Core Functionality
1. **Analysis Flow**
   - Text, URL, and image input support
   - Real-time analysis with loading states
   - Fold-open and scan-beam animations (Framer Motion)
   - Two-column editorial layout (article + evidence rail)

2. **Backend API** (Next.js + Turso/SQLite)
   - User authentication (JWT-based)
   - Analysis endpoints (text/URL/image)
   - User history with pagination
   - Admin review queue
   - GDPR compliance (data download/delete)
   - 12 sample analyses with evidence pre-seeded

3. **ML Microservice** (Python FastAPI)
   - Baseline TF-IDF + Logistic Regression model
   - Verdict classification (verified/disputed/unverified/mixed)
   - Confidence scoring
   - Feature extraction and explanation
   - Training notebook included

4. **Additional Pages**
   - Homepage with animated hero
   - Team page with editorial board
   - History/archives with search and filtering
   - Admin dashboard with review workflow

## 🚀 Quick Start

### Prerequisites
- Node.js 20+ and npm/bun
- Python 3.11+
- Docker (optional, for containerized deployment)

### Frontend Setup

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Visit `http://localhost:3000`

### ML Service Setup

```bash
cd ml-service

# Create virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Train the model (optional - service works with mock predictions)
python train.py

# Run the service
uvicorn main:app --reload --port 8000
```

Visit `http://localhost:8000/docs` for API documentation

### Docker Deployment

```bash
# Build and run all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

## 📁 Project Structure

```
veriquant/
├── src/
│   ├── app/                      # Next.js app router
│   │   ├── page.tsx             # Homepage
│   │   ├── analyze/             # Analysis input page
│   │   ├── result/[id]/         # Analysis results
│   │   ├── team/                # Editorial board
│   │   ├── history/             # Archives
│   │   ├── admin/               # Admin dashboard
│   │   ├── api/                 # Backend API routes
│   │   │   ├── auth/            # Authentication
│   │   │   ├── analyze/         # Analysis endpoints
│   │   │   ├── analysis/        # Get analysis by ID
│   │   │   ├── history/         # User history
│   │   │   ├── admin/           # Admin operations
│   │   │   └── gdpr/            # GDPR compliance
│   │   └── globals.css          # Editorial Aether styles
│   ├── components/
│   │   ├── editorial/           # Custom editorial components
│   │   │   ├── Masthead.tsx
│   │   │   ├── HeadlineTicker.tsx
│   │   │   ├── PaperCard.tsx
│   │   │   ├── VerdictBanner.tsx
│   │   │   └── EvidenceRail.tsx
│   │   ├── ui/                  # Shadcn components
│   │   └── PaperFiberBackground.tsx
│   ├── db/
│   │   ├── schema.ts            # Database schema
│   │   ├── index.ts             # DB connection
│   │   └── seeds/               # Sample data
│   └── lib/                     # Utilities
├── ml-service/                   # Python ML microservice
│   ├── main.py                  # FastAPI application
│   ├── train.py                 # Model training script
│   ├── train.ipynb              # Training notebook
│   ├── requirements.txt         # Python dependencies
│   ├── Dockerfile               # ML service container
│   └── models/                  # Trained models (generated)
├── public/
│   └── logo.svg                 # VERIQUANT logo
├── docker-compose.yml           # Full stack deployment
├── Dockerfile                   # Frontend container
└── README.md
```

## 🗄️ Database Schema

### Users
- Authentication with bcrypt password hashing
- Role-based access (user/admin)
- JWT token generation

### Analyses
- Multi-type support (text/URL/image)
- Verdict classification with confidence scores
- Status workflow (pending → approved/rejected)
- Admin notes for review process

### Evidence
- Linked to analyses (CASCADE delete)
- Multiple types (source/claim/fact/contradiction)
- Reliability scoring
- Author and date tracking

## 🤖 ML Model

### Current Implementation
- **Algorithm**: TF-IDF vectorization + Logistic Regression
- **Features**: Unigrams and bigrams, 5000 max features
- **Labels**: 4 classes (verified, disputed, unverified, mixed)
- **Performance**: ~70-80% baseline accuracy on sample data

### Production Recommendations
1. Use real datasets (LIAR, FakeNewsNet, FEVER)
2. Implement transformer models (BERT, RoBERTa, GPT)
3. Add multi-modal analysis (text + images + metadata)
4. Integrate external fact-checking APIs
5. Implement active learning pipeline

## 📚 API Documentation

### Authentication Endpoints
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login and get JWT token
- `GET /api/auth/me` - Get current user

### Analysis Endpoints
- `POST /api/analyze/text` - Analyze text content
- `POST /api/analyze/url` - Analyze URL
- `POST /api/analyze/image` - Analyze image
- `GET /api/analysis/:id` - Get specific analysis
- `GET /api/history` - Get user's analysis history

### Admin Endpoints (Requires admin role)
- `GET /api/admin/analyses` - Get all analyses for review
- `PUT /api/admin/analyses/:id/approve` - Approve analysis
- `PUT /api/admin/analyses/:id/reject` - Reject analysis

### GDPR Endpoints
- `GET /api/gdpr/download` - Download all user data
- `DELETE /api/gdpr/delete` - Delete all user data

### ML Service Endpoints
- `POST /analyze` - Analyze text with ML model
- `POST /batch-analyze` - Batch analyze multiple texts
- `GET /health` - Health check

## 🧪 Testing Credentials

Pre-seeded users for testing:

**Admin User:**
- Email: `admin@veriquant.ai`
- Password: `Admin123!`

**Regular Users:**
- Email: `john.doe@example.com` / `jane.smith@example.com`
- Password: `User123!`

## 📊 Sample Data

The database is pre-seeded with 12 sample analyses covering topics like COVID-19 conspiracies, climate change, moon landing hoaxes, and more. Each analysis includes 3-7 evidence items with sources and fact-checks.

## 🚢 Deployment

### Vercel (Frontend)
```bash
vercel --prod
```

### Railway/Render (ML Service)
Push to GitHub and connect your repository.

### Docker Compose (Full Stack)
```bash
docker-compose up -d
```

## 📄 License

MIT License

---

**Built with ❤️ for truth and transparency in digital media**
