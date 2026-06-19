from fastapi import APIRouter
from app.schemas import AboutOut

router = APIRouter(prefix="/about", tags=["about"])

ABOUT_DATA = AboutOut(
    name="김이삭 (Isaac Kim)",
    title="AI Engineer · LLM / MLOps",
    summary="5년 차 AI 엔지니어로, LLM 기반 서비스의 설계부터 운영까지 전 주기를 담당해 왔습니다. RAG 파이프라인 구축, 모델 파인튜닝, Kubernetes 기반 모델 서빙 인프라 운영에 강점이 있으며, Python 백엔드(FastAPI) 개발과 MLOps 자동화(CI/CD, 모델 레지스트리, 모니터링)를 통해 안정적이고 재현 가능한 AI 시스템을 구축하는 데 집중합니다.",
    contact={
        "email": "isaac.kim.ai@gmail.com",
        "phone": "010-2345-6789",
        "github": "https://github.com/isaac-kim-ai",
        "blog": "https://isaac-ai.dev",
    },
    work_experiences=[
        {
            "company": "㈜뉴럴웍스",
            "role": "AI Engineer (Senior)",
            "period": "2023.04 ~ 현재",
            "team": "AI 플랫폼팀 · LLM 기반 사내 지식 검색 서비스",
            "technologies": ["Python", "FastAPI", "LangChain", "vLLM", "Qdrant", "Kubernetes"],
            "achievements": [
                "사내 문서 30만 건 대상 RAG 파이프라인 설계 및 구축 (검색 정확도 78% → 91% 개선)",
                "FastAPI + LangChain 기반 LLM 게이트웨이 구축, 일 평균 12만 요청 처리",
                "vLLM 기반 모델 서빙 최적화로 추론 지연 시간(p95) 2.1s → 0.7s 단축",
                "Prometheus / Grafana 기반 LLM 응답 품질 및 비용 모니터링 대시보드 구축",
            ],
        },
        {
            "company": "데이터브릿지㈜",
            "role": "Machine Learning Engineer",
            "period": "2021.01 ~ 2023.03",
            "team": "ML 플랫폼팀 · 추천 시스템 및 모델 운영",
            "technologies": ["PyTorch", "MLflow", "Airflow", "Docker", "AWS SageMaker"],
            "achievements": [
                "이커머스 상품 추천 모델(CF + 딥러닝) 개발 및 A/B 테스트로 CTR 14% 향상",
                "MLflow 기반 모델 레지스트리 및 실험 추적 환경 구축, 팀 재현성 확보",
                "Airflow를 활용한 일 단위 배치 학습 파이프라인 자동화",
                "모델 드리프트 탐지 로직 도입으로 성능 저하 사전 대응 체계 마련",
            ],
        },
    ],
    education=[
        {
            "school": "한빛대학교 대학원",
            "degree": "인공지능학과 석사",
            "period": "2019.03 ~ 2021.02",
            "gpa": "4.1 / 4.5",
        },
        {
            "school": "한빛대학교",
            "degree": "컴퓨터공학과 학사",
            "period": "2013.03 ~ 2019.02",
            "gpa": "3.8 / 4.5",
        },
    ],
    skills={
        "Language": ["Python (주력)", "SQL", "Bash", "JavaScript (기초)"],
        "AI / ML": ["PyTorch", "Hugging Face", "LangChain", "vLLM", "scikit-learn"],
        "Backend": ["FastAPI", "Flask", "Pydantic", "Celery", "REST API"],
        "MLOps / Infra": ["Docker", "Kubernetes", "MLflow", "Airflow", "GitHub Actions"],
        "Data / Vector DB": ["PostgreSQL", "Redis", "Qdrant", "Pinecone", "Elasticsearch"],
        "Cloud / Monitoring": ["AWS (SageMaker, EKS, S3)", "Prometheus", "Grafana"],
    },
    certifications=[
        {"name": "정보처리기사", "date": "2020.08"},
        {"name": "AWS Certified ML – Specialty", "date": "2022.05"},
        {"name": "SQLD (SQL 개발자)", "date": "2021.03"},
        {"name": "TOEIC 920", "date": "2023.09"},
    ],
    awards=[
        {"name": "전국 AI 해커톤 대상", "date": "2022.11"},
        {"name": "사내 기술혁신상 (RAG 프로젝트)", "date": "2024.02"},
        {"name": "Kaggle NLP 대회 상위 3%", "date": "2021.07"},
    ],
    training=[
        {"name": "LLMOps 실전 부트캠프", "provider": "패스트캠퍼스", "date": "2024.03"},
        {"name": "Deep Learning Specialization", "provider": "Coursera (DeepLearning.AI)", "date": "2020.02"},
        {"name": "Kubernetes 운영 실무 과정", "provider": "인프런", "date": "2023.06"},
    ],
)


@router.get("", response_model=AboutOut)
def get_about():
    return ABOUT_DATA
