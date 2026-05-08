import json
import os
import re
from typing import Dict, List

import google.generativeai as genai

UNCLEAR_DOC_ERROR = "Document unclear — please upload a higher quality image"


def _extract_json(text: str):
    cleaned = text.strip()
    if cleaned.startswith("```"):
        cleaned = re.sub(r"^```(?:json)?", "", cleaned).strip()
        cleaned = re.sub(r"```$", "", cleaned).strip()
    return json.loads(cleaned)


def _model():
    api_key = os.getenv("GEMINI_API_KEY", "").strip()
    if not api_key:
        raise RuntimeError("GEMINI_API_KEY is missing")
    genai.configure(api_key=api_key)
    return genai.GenerativeModel("gemini-1.5-flash")


def parser_agent(file_bytes: bytes, mime_type: str) -> Dict[str, str]:
    prompt = """
You are a Pahani (RTC) parser for Karnataka land records.
Extract the fields from the provided document image/PDF and return STRICT JSON.

Required keys:
- owner_name (ಮಾಲೀಕರ ಹೆಸರು)
- survey_number
- village
- taluk
- total_land_area (acres/guntas text)
- land_type (dry/wet/garden or equivalent)
- crop_details
- encumbrances
- document_date

Rules:
- Return JSON object only, no markdown, no explanation.
- If any field is not visible, set value to "UNKNOWN".
- If document is too blurry/unreadable, return {"error":"UNREADABLE"}.
"""
    model = _model()
    response = model.generate_content(
        [
            {"mime_type": mime_type, "data": file_bytes},
            prompt,
        ]
    )
    parsed = _extract_json(response.text)
    if parsed.get("error") == "UNREADABLE":
        raise ValueError(UNCLEAR_DOC_ERROR)

    required_keys = [
        "owner_name",
        "survey_number",
        "village",
        "taluk",
        "total_land_area",
        "land_type",
        "crop_details",
        "encumbrances",
        "document_date",
    ]
    for key in required_keys:
        parsed.setdefault(key, "UNKNOWN")

    critical = [parsed["owner_name"], parsed["survey_number"], parsed["total_land_area"]]
    if all(str(v).strip().upper() in {"", "UNKNOWN", "N/A"} for v in critical):
        raise ValueError(UNCLEAR_DOC_ERROR)

    return parsed


def explainer_agent(parsed: Dict[str, str]) -> Dict[str, str]:
    prompt = f"""
You are helping a Karnataka farmer understand a Pahani document.
Given this parsed JSON:
{json.dumps(parsed, ensure_ascii=False)}

Write:
1) Simple English explanation
2) Simple Kannada explanation

Rules:
- Avoid legal jargon.
- Keep each language under 180 words.
- Return STRICT JSON:
{{
  "english": "...",
  "kannada": "..."
}}
"""
    model = _model()
    response = model.generate_content(prompt)
    explained = _extract_json(response.text)
    return {
        "english": explained.get("english", "Unable to generate summary in English."),
        "kannada": explained.get("kannada", "Kannada summary unavailable."),
    }


def error_detector_agent(parsed: Dict[str, str]) -> List[Dict[str, str]]:
    prompt = f"""
You are an error detection agent for Karnataka Pahani records.
Check the parsed data and flag issues using these rules:
1) Owner name inconsistent or truncated
2) Survey number format likely incorrect (expected XX/XX)
3) Land area zero or missing
4) Encumbrance blank when crop loans are mentioned
5) Date fields missing or future-dated

Parsed data:
{json.dumps(parsed, ensure_ascii=False)}

Return STRICT JSON array:
[
  {{
    "severity": "HIGH|MEDIUM|LOW",
    "title": "Short issue title",
    "description": "Plain language explanation"
  }}
]

If no issues, return [].
"""
    model = _model()
    response = model.generate_content(prompt)
    issues = _extract_json(response.text)
    if not isinstance(issues, list):
        return []
    normalized = []
    for issue in issues:
        sev = str(issue.get("severity", "LOW")).upper()
        if sev not in {"HIGH", "MEDIUM", "LOW"}:
            sev = "LOW"
        normalized.append(
            {
                "severity": sev,
                "title": str(issue.get("title", "Potential document issue")),
                "description": str(issue.get("description", "Please verify this field manually.")),
            }
        )
    return normalized


def action_agent(parsed: Dict[str, str], issues: List[Dict[str, str]]) -> List[Dict[str, str]]:
    actionable = [i for i in issues if i.get("severity") in {"HIGH", "MEDIUM"}]
    if not actionable:
        return []

    prompt = f"""
Generate a formal correction application letter for EACH issue below.
Address to Tahsildar of {parsed.get("taluk", "the concerned taluk")}.

Parsed Pahani details:
{json.dumps(parsed, ensure_ascii=False)}

Actionable issues:
{json.dumps(actionable, ensure_ascii=False)}

Rules:
- English only, formal government-office tone.
- Include all extracted document details.
- Clearly describe each error and requested correction.
- Return STRICT JSON array:
[
  {{
    "issue_title": "...",
    "letter_text": "..."
  }}
]
"""
    model = _model()
    response = model.generate_content(prompt)
    letters = _extract_json(response.text)
    if not isinstance(letters, list):
        return []
    return [
        {
            "issue_title": str(item.get("issue_title", "Correction Request")),
            "letter_text": str(item.get("letter_text", "")),
        }
        for item in letters
        if str(item.get("letter_text", "")).strip()
    ]


def run_agents(file_bytes: bytes, mime_type: str) -> Dict[str, object]:
    parsed = parser_agent(file_bytes, mime_type)
    explanation = explainer_agent(parsed)
    issues = error_detector_agent(parsed)
    letters = action_agent(parsed, issues)
    return {
        "parsed": parsed,
        "explanation": explanation,
        "issues": issues,
        "letters": letters,
    }
