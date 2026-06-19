# Isaac Kim — AI Engineer Portfolio

<div align="center">

### 🔗 [라이브 데모 (Vercel)](https://frontend-plum-mu-26.vercel.app)　|　🔗 [API 문서 (Railway)](https://portfolio-backend-production-d228.up.railway.app/docs)

</div>

---

## 프로젝트 소개

김이삭(AI Engineer · LLM / MLOps) 의 1인 포트폴리오 풀스택 웹앱입니다.  
방문자는 프로젝트와 경력을 열람하고, 관리자는 로그인 후 프로젝트를 CRUD할 수 있습니다.

## 화면 구성

| 경로 | 설명 |
|------|------|
| `/` | 홈 — 히어로, 통계, 주요 프로젝트 |
| `/projects` | 프로젝트 목록 |
| `/projects/:id` | 프로젝트 상세 (문제·해결·성과) |
| `/about` | 경력·학력·기술스택 |
| `/admin/login` | 관리자 로그인 (JWT) |
| `/admin/dashboard` | 프로젝트 CRUD 대시보드 |

> **관리자 테스트 계정** `admin@isaac-ai.dev` / `admin1234`  
> (프로덕션 사용 시 비밀번호 변경 권장)

## 기술 스택

| 레이어 | 기술 |
|--------|------|
| 프론트엔드 | React 18 · TypeScript · Vite · Tailwind CSS · TanStack Query · React Router v6 |
| 백엔드 | Python · FastAPI · SQLAlchemy 2.x · Pydantic v2 · PyJWT · bcrypt |
| DB (개발) | SQLite3 |
| DB (배포) | PostgreSQL (Railway) |
| 테스트 | Playwright E2E (사용자·관리자 시나리오 17개) |
| 배포 | 프론트: Vercel / 백엔드: Railway |

## 로컬 실행

### 백엔드

```bash
cd backend
python3 -m venv venv
source venv/bin/activate          # Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
# → http://localhost:8000/docs
```

### 프론트엔드

```bash
cd frontend
npm install
npm run dev
# → http://localhost:5173
```

> 개발 환경에서 프론트의 `/api` 요청은 Vite proxy를 통해 `localhost:8000`으로 전달됩니다.

### 환경변수

| 변수 | 설명 | 기본값 |
|------|------|--------|
| `DATABASE_URL` | DB 연결 문자열 | `sqlite:///./portfolio.db` |
| `SECRET_KEY` | JWT 서명 키 | 개발용 fallback (프로덕션 필수 변경) |
| `CORS_ORIGINS` | 허용 프론트 도메인 (콤마 구분) | `http://localhost:5173` |
| `VITE_API_URL` | 프론트 API base URL | `""` (개발 프록시 사용) |

### E2E 테스트

```bash
cd frontend
npx playwright test        # 전체 실행
npx playwright test --ui   # UI 모드
```

## 디자인 시스템

`design/` 폴더의 Google Stitch HTML 목업을 기준으로 구현했습니다.  
디자인 토큰(컬러·타이포·스페이싱)은 `design/architect_portfolio/DESIGN.md`를 참조하세요.

## 배포 구성

```
Frontend (Vercel)  ──API 요청──▶  Backend (Railway)
                                       │
                                  PostgreSQL (Railway)
```
