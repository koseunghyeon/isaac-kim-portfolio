from app.models import Project, AdminUser
from app.auth import hash_password

PROJECTS = [
    {
        "title": "LLM 기반 사내 지식 검색 시스템",
        "description": "30만 건의 사내 문서를 대상으로 한 RAG 파이프라인 기반 지식 검색 서비스. LLM 게이트웨이와 벡터 검색을 결합해 임직원이 자연어로 사내 정보를 검색하고 즉각적인 답변을 얻을 수 있는 플랫폼을 구축했습니다.",
        "problem": "기존 사내 문서 검색 시스템은 키워드 기반으로 검색 정확도가 낮았고, 분산된 문서 저장소로 인해 원하는 정보를 찾는 데 평균 15분 이상이 소요되었습니다. 신규 입사자의 온보딩 지식 접근성 문제가 특히 심각했습니다.",
        "solution": "Qdrant 벡터 DB와 OpenAI Embedding을 활용한 RAG 파이프라인을 설계했습니다. LangChain으로 검색-증강-생성 체인을 구성하고, FastAPI로 LLM 게이트웨이 서버를 구축해 일 평균 12만 건의 요청을 처리합니다. vLLM 기반 모델 서빙 최적화로 추론 지연을 대폭 단축했습니다.",
        "results": [
            "검색 정확도 78% → 91% 개선",
            "일 평균 12만 요청 안정 처리",
            "추론 지연(p95) 2.1s → 0.7s 단축",
            "온보딩 문서 탐색 시간 15분 → 2분"
        ],
        "technologies": ["Python", "FastAPI", "LangChain", "vLLM", "Qdrant", "Kubernetes", "Docker"],
        "category": "LLM / RAG",
        "is_featured": True,
        "status": "completed",
        "duration": "2023.04 ~ 현재 (재직 중)",
        "role": "AI Engineer (Senior) · ㈜뉴럴웍스",
        "github_url": "https://github.com/isaac-kim-ai",
    },
    {
        "title": "이커머스 상품 추천 시스템",
        "description": "CF(협업 필터링)와 딥러닝을 결합한 하이브리드 추천 모델 개발 및 A/B 테스트 운영. MLflow 기반 실험 추적 환경과 Airflow 배치 파이프라인으로 재현 가능한 ML 시스템을 구축했습니다.",
        "problem": "기존 규칙 기반 추천 시스템은 사용자 행동 패턴 변화에 적응하지 못해 CTR이 지속적으로 하락했습니다. 모델 재학습이 수동으로 진행되어 팀 간 실험 재현성이 부족하고, 드리프트를 사전에 감지하는 체계가 없었습니다.",
        "solution": "PyTorch 기반 CF + MLP 하이브리드 모델을 개발하고 A/B 테스트로 성능을 검증했습니다. MLflow로 모델 레지스트리와 실험 추적 환경을 구축하고, Airflow로 일 단위 배치 학습을 자동화했습니다. 모델 드리프트 탐지 로직을 도입해 성능 저하를 사전에 대응합니다.",
        "results": [
            "CTR 14% 향상 (A/B 테스트 통계적 유의)",
            "모델 레지스트리로 팀 재현성 확보",
            "배치 학습 자동화로 운영 공수 60% 절감",
            "드리프트 탐지로 성능 저하 사전 대응"
        ],
        "technologies": ["PyTorch", "MLflow", "Airflow", "Docker", "AWS SageMaker", "Python", "SQL"],
        "category": "MLOps / 추천 시스템",
        "is_featured": True,
        "status": "completed",
        "duration": "2021.01 ~ 2023.03",
        "role": "ML Engineer · 데이터브릿지㈜",
        "github_url": "https://github.com/isaac-kim-ai",
    },
    {
        "title": "LLM 모니터링 대시보드",
        "description": "Prometheus / Grafana 기반으로 LLM 응답 품질, 비용, 지연시간을 실시간 모니터링하는 대시보드. 이상 탐지 알림과 비용 최적화 인사이트를 제공합니다.",
        "problem": "LLM 서비스 운영 시 응답 품질 저하나 비용 급증을 실시간으로 파악하기 어렵고, 장애 발생 시 원인 분석에 오랜 시간이 소요되었습니다.",
        "solution": "Prometheus로 LLM API 호출 메트릭을 수집하고, Grafana 대시보드로 시각화합니다. 응답 지연, 토큰 사용량, 에러율을 실시간 집계하고 Slack 알림으로 이상 징후를 즉시 통보합니다.",
        "results": [
            "LLM 비용 모니터링으로 월 30% 비용 절감",
            "평균 장애 탐지 시간 12분 → 2분 단축",
            "품질 지표 대시보드로 모델 성능 추세 파악"
        ],
        "technologies": ["Prometheus", "Grafana", "Python", "FastAPI", "Docker", "Kubernetes"],
        "category": "MLOps / 모니터링",
        "is_featured": True,
        "status": "completed",
        "duration": "2024.02 ~ 현재",
        "role": "AI Engineer (Senior) · ㈜뉴럴웍스",
        "github_url": "https://github.com/isaac-kim-ai",
    },
    {
        "title": "BERT 기반 NLP 텍스트 분류 모델",
        "description": "다중 클래스 텍스트 분류 문제에 BERT를 파인튜닝하여 분류 정확도를 크게 향상시킨 프로토타입. 데이터 라벨링 가이드라인 작성과 전처리 파이프라인 구현을 포함합니다.",
        "problem": "기존 TF-IDF + 전통 ML 모델의 분류 정확도가 목표치에 미치지 못했고, 데이터 품질 관리와 라벨링 일관성 확보가 어려웠습니다.",
        "solution": "HuggingFace Transformers 라이브러리로 BERT 파인튜닝을 진행하고 분류 성능을 벤치마킹했습니다. 데이터 라벨링 가이드라인을 작성하여 라벨러 간 일관성을 높이고, 재현 가능한 전처리 파이프라인을 구현했습니다.",
        "results": [
            "분류 정확도 기존 대비 18%p 향상",
            "라벨러 간 일치율(Cohen's κ) 0.82 달성",
            "Kaggle NLP 대회 상위 3% 입상"
        ],
        "technologies": ["Python", "PyTorch", "Hugging Face", "BERT", "scikit-learn", "Pandas"],
        "category": "NLP / 딥러닝",
        "is_featured": False,
        "status": "completed",
        "duration": "2020.06 ~ 2020.12",
        "role": "AI Research Intern · ㈜코어AI랩",
        "github_url": "https://github.com/isaac-kim-ai",
    },
]

ADMIN = {
    "email": "admin@isaac-ai.dev",
    "password": "admin1234",
}


def run_seed(db):
    if db.query(AdminUser).first():
        return

    admin = AdminUser(
        email=ADMIN["email"],
        hashed_password=hash_password(ADMIN["password"]),
    )
    db.add(admin)

    for p_data in PROJECTS:
        results = p_data.pop("results", [])
        technologies = p_data.pop("technologies", [])
        project = Project(**p_data)
        project.results = results
        project.technologies = technologies
        db.add(project)

    db.commit()
