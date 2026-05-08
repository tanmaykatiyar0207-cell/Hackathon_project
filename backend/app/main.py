from datetime import datetime
from typing import Dict

from dotenv import load_dotenv
from fastapi import FastAPI, File, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from app.agents import UNCLEAR_DOC_ERROR, run_agents
from app.supabase_client import fetch_recent_scans, save_scan_history

load_dotenv()

app = FastAPI(title="LandMark AI API")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def _demo_payload() -> Dict[str, object]:
    return {
        "parsed": {
            "owner_name": "Shivanna S",
            "survey_number": "42/3",
            "village": "Hosahalli",
            "taluk": "Mandya",
            "total_land_area": "2 acres 18 guntas",
            "land_type": "Wet",
            "crop_details": "Paddy (seasonal) and sugarcane",
            "encumbrances": "Crop loan from cooperative bank (2024)",
            "document_date": "2025-12-10",
        },
        "explanation": {
            "english": "This land record says Shivanna S owns survey number 42/3 in Hosahalli village, Mandya taluk. Total area is 2 acres and 18 guntas, mainly wet land used for paddy and sugarcane. There is a crop loan entry from a cooperative bank. Please verify owner spelling and loan details before filing any mutation or correction.",
            "kannada": "ಈ ಪಹಣಿ ದಾಖಲೆಯ ಪ್ರಕಾರ ಶಿವಣ್ಣ ಎಸ್ ಅವರು ಮಂಡ್ಯ ತಾಲ್ಲೂಕಿನ ಹೊಸಹಳ್ಳಿ ಗ್ರಾಮದ 42/3 ಸರ್ವೇ ಸಂಖ್ಯೆಯ ಜಮೀನಿನ ಮಾಲೀಕರು. ಒಟ್ಟು ವಿಸ್ತೀರ್ಣ 2 ಏಕರೆ 18 ಗುಂಟೆ. ಜಮೀನು ತೇವಭೂಮಿಯಾಗಿದ್ದು ಅಕ್ಕಿ ಮತ್ತು ಕಬ್ಬು ಬೆಳೆ ಉಲ್ಲೇಖಿಸಲಾಗಿದೆ. ಸಹಕಾರಿ ಬ್ಯಾಂಕಿನಿಂದ ಬೆಳೆ ಸಾಲದ ನೋಂದಣಿಯೂ ಇದೆ. ತಿದ್ದುಪಡಿ ಅರ್ಜಿಗೆ ಮೊದಲು ಮಾಲೀಕರ ಹೆಸರು ಮತ್ತು ಸಾಲದ ವಿವರ ಪರಿಶೀಲಿಸಿ.",
        },
        "issues": [
            {
                "severity": "MEDIUM",
                "title": "Future-dated document",
                "description": "The document date appears to be in the future. Please verify the RTC issue date at Bhoomi portal.",
            },
            {
                "severity": "LOW",
                "title": "Encumbrance wording unclear",
                "description": "Loan type text is generic. Confirm exact bank branch details before legal submission.",
            },
        ],
        "letters": [
            {
                "issue_title": "Future-dated document",
                "letter_text": "To,\nThe Tahsildar,\nMandya Taluk.\n\nSubject: Request for correction of incorrect date entry in Pahani (RTC)\n\nRespected Sir/Madam,\n\nI, Shivanna S, owner of land in Survey No. 42/3, Hosahalli village, Mandya taluk, respectfully submit that the date field in my Pahani appears to be future-dated. The land details currently shown are: total area 2 acres 18 guntas, land type Wet, crop details Paddy and sugarcane, and encumbrance entry as crop loan from cooperative bank.\n\nI request your office to verify the official record and correct the date entry as per the original revenue records.\n\nKindly do the needful.\n\nYours faithfully,\nShivanna S\nDate: "
                + datetime.now().strftime("%Y-%m-%d"),
            }
        ],
    }


@app.get("/api/health")
def health():
    return {"status": "ok"}


@app.get("/api/recent-scans")
def recent_scans():
    scans = fetch_recent_scans(limit=5)
    return {"scans": scans}


@app.post("/api/demo-result")
def demo_result():
    payload = _demo_payload()
    parsed = payload["parsed"]
    explanation = payload["explanation"]
    save_scan_history(parsed, len(payload["issues"]), explanation["english"])
    return payload


@app.post("/api/analyze")
async def analyze(file: UploadFile = File(...)):
    allowed = {"image/jpeg", "image/png", "application/pdf"}
    if file.content_type not in allowed:
        return JSONResponse(status_code=400, content={"error": "Only JPG, PNG, or PDF files are supported"})

    file_bytes = await file.read()
    if not file_bytes:
        return JSONResponse(status_code=400, content={"error": UNCLEAR_DOC_ERROR})

    try:
        payload = run_agents(file_bytes=file_bytes, mime_type=file.content_type or "application/octet-stream")
        parsed = payload["parsed"]
        explanation = payload["explanation"]
        save_scan_history(parsed, len(payload["issues"]), explanation["english"])
        return payload
    except ValueError as exc:
        message = str(exc) if str(exc).strip() else UNCLEAR_DOC_ERROR
        if message == UNCLEAR_DOC_ERROR:
            return JSONResponse(status_code=400, content={"error": message})
        return JSONResponse(status_code=400, content={"error": "Unable to process the document"})
    except Exception:
        return JSONResponse(status_code=500, content={"error": UNCLEAR_DOC_ERROR})
