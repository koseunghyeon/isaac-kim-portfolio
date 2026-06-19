from datetime import datetime
from typing import List, Optional, Any
from pydantic import BaseModel, ConfigDict


class ProjectBase(BaseModel):
    title: str
    description: str
    problem: Optional[str] = None
    solution: Optional[str] = None
    results: List[str] = []
    technologies: List[str] = []
    category: Optional[str] = None
    image_url: Optional[str] = None
    github_url: Optional[str] = None
    demo_url: Optional[str] = None
    is_featured: bool = True
    status: str = "completed"
    duration: Optional[str] = None
    role: Optional[str] = None


class ProjectCreate(ProjectBase):
    pass


class ProjectUpdate(ProjectBase):
    title: Optional[str] = None
    description: Optional[str] = None


class ProjectOut(ProjectBase):
    model_config = ConfigDict(from_attributes=True)

    id: int
    created_at: datetime
    updated_at: datetime

    @classmethod
    def from_orm(cls, obj):
        return cls(
            id=obj.id,
            title=obj.title,
            description=obj.description,
            problem=obj.problem,
            solution=obj.solution,
            results=obj.results,
            technologies=obj.technologies,
            category=obj.category,
            image_url=obj.image_url,
            github_url=obj.github_url,
            demo_url=obj.demo_url,
            is_featured=obj.is_featured,
            status=obj.status,
            duration=obj.duration,
            role=obj.role,
            created_at=obj.created_at,
            updated_at=obj.updated_at,
        )


class Token(BaseModel):
    access_token: str
    token_type: str


class LoginRequest(BaseModel):
    email: str
    password: str


class AboutContact(BaseModel):
    email: str
    phone: str
    github: str
    blog: str


class WorkExperience(BaseModel):
    company: str
    role: str
    period: str
    team: str
    technologies: List[str]
    achievements: List[str]


class Education(BaseModel):
    school: str
    degree: str
    period: str
    gpa: str


class AboutOut(BaseModel):
    name: str
    title: str
    summary: str
    contact: Any
    work_experiences: List[Any]
    education: List[Any]
    skills: Any
    certifications: List[Any]
    awards: List[Any]
    training: List[Any]
