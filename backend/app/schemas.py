from typing import List, Literal

from pydantic import BaseModel


class ParsedPahani(BaseModel):
    owner_name: str
    survey_number: str
    village: str
    taluk: str
    total_land_area: str
    land_type: str
    crop_details: str
    encumbrances: str
    document_date: str = ""


class Explanation(BaseModel):
    english: str
    kannada: str


class IssueItem(BaseModel):
    severity: Literal["HIGH", "MEDIUM", "LOW"]
    title: str
    description: str


class LetterItem(BaseModel):
    issue_title: str
    letter_text: str


class AnalysisResponse(BaseModel):
    parsed: ParsedPahani
    explanation: Explanation
    issues: List[IssueItem]
    letters: List[LetterItem]


class ScanHistoryItem(BaseModel):
    id: str
    created_at: str
    owner_name: str
    survey_number: str
    village: str
    issues_count: int
    summary: str
