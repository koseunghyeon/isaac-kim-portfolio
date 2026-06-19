from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.models import Project
from app.schemas import ProjectCreate, ProjectOut, ProjectUpdate
from app.auth import get_current_admin

router = APIRouter(prefix="/projects", tags=["projects"])


def _to_out(p: Project) -> ProjectOut:
    return ProjectOut.from_orm(p)


@router.get("", response_model=List[ProjectOut])
def list_projects(featured: Optional[bool] = None, db: Session = Depends(get_db)):
    q = db.query(Project)
    if featured is not None:
        q = q.filter(Project.is_featured == featured)
    return [_to_out(p) for p in q.order_by(Project.id).all()]


@router.get("/{project_id}", response_model=ProjectOut)
def get_project(project_id: int, db: Session = Depends(get_db)):
    p = db.query(Project).filter(Project.id == project_id).first()
    if not p:
        raise HTTPException(status_code=404, detail="Project not found")
    return _to_out(p)


@router.post("", response_model=ProjectOut)
def create_project(
    data: ProjectCreate,
    db: Session = Depends(get_db),
    _: str = Depends(get_current_admin),
):
    results = data.results
    technologies = data.technologies
    project_data = data.dict(exclude={"results", "technologies"})
    project = Project(**project_data)
    project.results = results
    project.technologies = technologies
    db.add(project)
    db.commit()
    db.refresh(project)
    return _to_out(project)


@router.put("/{project_id}", response_model=ProjectOut)
def update_project(
    project_id: int,
    data: ProjectUpdate,
    db: Session = Depends(get_db),
    _: str = Depends(get_current_admin),
):
    p = db.query(Project).filter(Project.id == project_id).first()
    if not p:
        raise HTTPException(status_code=404, detail="Project not found")

    update_data = data.dict(exclude_unset=True)
    if "results" in update_data:
        p.results = update_data.pop("results")
    if "technologies" in update_data:
        p.technologies = update_data.pop("technologies")
    for key, value in update_data.items():
        setattr(p, key, value)

    db.commit()
    db.refresh(p)
    return _to_out(p)


@router.delete("/{project_id}")
def delete_project(
    project_id: int,
    db: Session = Depends(get_db),
    _: str = Depends(get_current_admin),
):
    p = db.query(Project).filter(Project.id == project_id).first()
    if not p:
        raise HTTPException(status_code=404, detail="Project not found")
    db.delete(p)
    db.commit()
    return {"ok": True}
