# 포트폴리오 풀스택 웹앱

## 프로젝트 개요
AI 엔지니어(김이삭) 1인 포트폴리오 사이트. 관리자가 프로젝트를 CRUD하고, 방문자가 열람하는 구조.

## 스택
| 레이어 | 기술 |
|--------|------|
| 프론트엔드 | TypeScript + React 18 + Vite + Tailwind CSS |
| 백엔드 | Python + FastAPI + Pydantic v2 |
| DB (개발) | SQLite3 (aiosqlite) via SQLAlchemy 2.x |
| DB (배포) | PostgreSQL (asyncpg) via SQLAlchemy 2.x |
| 인증 | JWT (관리자 전용) |
| 배포 | 프론트: Vercel / 백엔드: Railway |

## 화면 구성
| 경로 | 설명 | 디자인 참조 |
|------|------|------------|
| `/` | 홈 (히어로 + 프로젝트 미리보기) | design/_2 기반 |
| `/projects` | 프로젝트 목록 | design/_2 |
| `/projects/:id` | 프로젝트 상세 | design/_1 |
| `/about` | About 페이지 | design/about |
| `/admin/login` | 관리자 로그인 | design/_4 |
| `/admin/dashboard` | 프로젝트 관리 CRUD | design/_3 |

## 디자인 시스템 (design/architect_portfolio/DESIGN.md)
- **폰트**: Inter 전용
- **컬러**: Primary `#002045` · Secondary `#4b41e1` (Indigo) · Tertiary `#002522` (Teal)
- **Tailwind config**: design/*.html 내 `tailwind.config` 객체를 `tailwind.config.ts`에 이식
- **컴포넌트 규칙**: 버튼·카드·배지·폼·네비·대시보드는 design/ HTML 코드를 기준으로 구현

## 개발 원칙 (Karpathy 4원칙)
1. **가정 명시** — 불확실하면 코딩 전에 물어볼 것. 조용히 선택 금지.
2. **단순함 우선** — 요청된 것만 구현. 미래 유연성·미사용 추상화 없음.
3. **외과적 수정** — 변경 라인은 요청에 직접 연결. 인접 코드 손대지 않음.
4. **검증 루프** — 성공 기준 먼저 정의 → 구현 → 검증 반복.

## 워크플로우 규칙
- **라이브러리 문법**: context7 MCP로 확인 후 사용 (`resolve-library-id` → `query-docs`)
- **UI 점검**: playwright MCP로 스크린샷 → `design/*.png`와 비교
- **신규 기능**: `/test-driven-development` 스킬로 TDD 진행
- **버그 발생 시**: `/systematic-debugging` 스킬 사용
- **완료 주장 전**: `/verification-before-completion` 스킬 실행

## DB 전략
`DATABASE_URL` 환경변수 하나로 SQLite ↔ PostgreSQL 전환, 코드 분기 없음:
- 개발: `sqlite+aiosqlite:///./portfolio.db`
- 배포: `postgresql+asyncpg://user:pass@host/db`

## 디렉터리 구조
- `frontend/` — React Vite SPA (Vercel 배포)
- `backend/` — FastAPI 앱 (`app/api`, `app/models`, `app/schemas`, `app/core`)
- `backend/tests/` — pytest + httpx 테스트
- `design/` — 구글 스티치 원본 **(수정 금지)**

## 환경변수
| 변수 | 용도 |
|------|------|
| `DATABASE_URL` | DB 연결 문자열 |
| `SECRET_KEY` | JWT 서명 키 |
| `CORS_ORIGINS` | 허용 프론트 도메인 (콤마 구분) |
| `VITE_API_URL` | 프론트 API base URL |

## 답변 언어
모든 답변은 한국어.
