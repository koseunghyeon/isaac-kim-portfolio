import json
from datetime import datetime
from sqlalchemy import Column, Integer, String, Text, Boolean, DateTime
from app.database import Base


class Project(Base):
    __tablename__ = "projects"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(200), nullable=False)
    description = Column(Text, nullable=False)
    problem = Column(Text, nullable=True)
    solution = Column(Text, nullable=True)
    _results = Column("results", Text, default="[]")
    _technologies = Column("technologies", Text, default="[]")
    category = Column(String(100), nullable=True)
    image_url = Column(String(500), nullable=True)
    github_url = Column(String(500), nullable=True)
    demo_url = Column(String(500), nullable=True)
    is_featured = Column(Boolean, default=True)
    status = Column(String(50), default="completed")
    duration = Column(String(100), nullable=True)
    role = Column(String(100), nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    @property
    def results(self):
        return json.loads(self._results or "[]")

    @results.setter
    def results(self, value):
        self._results = json.dumps(value, ensure_ascii=False)

    @property
    def technologies(self):
        return json.loads(self._technologies or "[]")

    @technologies.setter
    def technologies(self, value):
        self._technologies = json.dumps(value, ensure_ascii=False)


class AdminUser(Base):
    __tablename__ = "admin_users"

    id = Column(Integer, primary_key=True)
    email = Column(String(200), unique=True, nullable=False)
    hashed_password = Column(String(200), nullable=False)
