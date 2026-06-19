# 포트폴리오 풀스택 웹앱 구현 계획

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task.

**Goal:** 김이삭 AI 엔지니어 포트폴리오 사이트를 FastAPI + SQLite 백엔드 / React+TS Vite 프론트엔드로 구현, Playwright로 사용자·관리자 시나리오 검증

**Architecture:** 단일 모노레포 (`backend/`, `frontend/`). 백엔드는 FastAPI + SQLAlchemy + SQLite, JWT 관리자 인증. 프론트엔드는 Vite + React 18 + TS + Tailwind, TanStack Query로 서버 상태 관리. Playwright가 두 서버를 동시에 띄워 E2E 테스트.

**Tech Stack:** Python 3.14 · FastAPI · SQLAlchemy 2.x · Pydantic v2 · React 18 · TypeScript · Vite · Tailwind CSS · TanStack Query · React Router v6 · Playwright

## Global Constraints
- 모든 Tailwind 클래스는 `design/*.html`의 `tailwind.config` 토큰만 사용
- 폰트: Inter (Google Fonts)
- 관리자 계정: `admin@isaac-ai.dev` / `admin1234`
- 백엔드 포트: 8000 / 프론트 포트: 5173
- DB 파일: `backend/portfolio.db`

---

### Task 1: 백엔드 기반 (FastAPI + SQLite + Seed)
### Task 2: 백엔드 API 엔드포인트 (Projects CRUD + Auth + About)
### Task 3: 프론트엔드 기반 (Vite + Tailwind + Router)
### Task 4: 프론트엔드 페이지 구현 (6개 화면)
### Task 5: Playwright E2E 테스트 (사용자 + 관리자 시나리오)
