
from typing import Optional

from fastapi import APIRouter, Depends, HTTPException, Query

from app.core.auth_dependencies import get_current_user
from app.repositories.real_estate_repository import real_estate_repository


router = APIRouter(
    dependencies=[Depends(get_current_user)]
)


@router.get("/projects")
def get_all_projects():
    """Return active real-estate projects in supported districts."""
    try:
        projects = real_estate_repository.get_all_projects()
        return {
            "total": len(projects),
            "projects": projects,
        }
    except RuntimeError as error:
        raise HTTPException(status_code=503, detail=str(error))


@router.get("/projects/type/{project_type}")
def get_projects_by_type(project_type: str):
    """Filter active projects by project category."""
    try:
        projects = real_estate_repository.get_project_by_type(
            project_type.upper()
        )
        return {
            "total": len(projects),
            "projects": projects,
        }
    except RuntimeError as error:
        raise HTTPException(status_code=503, detail=str(error))


@router.get("/projects/{project_id}/inventory")
def get_project_inventory(project_id: int):
    """Return available inventory belonging to a project."""
    try:
        properties = real_estate_repository.get_properties_by_project(
            project_id
        )
        return {
            "project_id": project_id,
            "total": len(properties),
            "properties": properties,
        }
    except RuntimeError as error:
        raise HTTPException(status_code=503, detail=str(error))


@router.get("/inventory/{property_id}")
def get_property(property_id: int):
    """Return one available property."""
    try:
        property_obj = real_estate_repository.get_property_by_id(
            property_id
        )

        if property_obj is None:
            raise HTTPException(
                status_code=404,
                detail="Available property not found.",
            )

        return property_obj

    except RuntimeError as error:
        raise HTTPException(status_code=503, detail=str(error))


@router.get("/search")
def search_properties(
    property_type: Optional[str] = None,
    min_budget: Optional[float] = Query(default=None, ge=0),
    max_budget: Optional[float] = Query(default=None, ge=0),
    min_area: Optional[float] = Query(default=None, ge=0),
    max_area: Optional[float] = Query(default=None, ge=0),
    bhk: Optional[int] = Query(default=None, ge=1),
    location: Optional[str] = None,
    district: Optional[str] = None,
    districts: Optional[list[str]] = Query(default=None),
):
    """Search available inventory using database-backed filters."""

    if min_budget is not None and max_budget is not None:
        if min_budget > max_budget:
            raise HTTPException(
                status_code=400,
                detail="Minimum budget cannot exceed maximum budget.",
            )

    if min_area is not None and max_area is not None:
        if min_area > max_area:
            raise HTTPException(
                status_code=400,
                detail="Minimum area cannot exceed maximum area.",
            )

    try:
        results = real_estate_repository.search_properties(
            property_type=property_type.upper() if property_type else None,
            min_budget=min_budget,
            max_budget=max_budget,
            min_area=min_area,
            max_area=max_area,
            bhk=bhk,
            location=location,
            district=district,
            districts=districts,
        )

        return {
            "total": len(results),
            "results": [
                {
                    "property": property_obj,
                    "project": project,
                }
                for property_obj, project in results
            ],
        }

    except RuntimeError as error:
        raise HTTPException(status_code=503, detail=str(error))
