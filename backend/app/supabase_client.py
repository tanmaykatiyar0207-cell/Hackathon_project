import os
from typing import Any, Dict, List

from supabase import Client, create_client


def _client() -> Client:
    url = os.getenv("SUPABASE_URL", "").strip()
    key = os.getenv("SUPABASE_ANON_KEY", "").strip()
    if not url or not key:
        raise RuntimeError("Supabase env vars are missing")
    return create_client(url, key)


def save_scan_history(parsed: Dict[str, Any], issues_count: int, summary: str) -> None:
    try:
        client = _client()
        client.table("scan_history").insert(
            {
                "owner_name": parsed.get("owner_name", "UNKNOWN"),
                "survey_number": parsed.get("survey_number", "UNKNOWN"),
                "village": parsed.get("village", "UNKNOWN"),
                "issues_count": issues_count,
                "summary": summary[:1200],
            }
        ).execute()
    except Exception:
        # History persistence should not block user analysis flow.
        return


def fetch_recent_scans(limit: int = 5) -> List[Dict[str, Any]]:
    try:
        client = _client()
        response = (
            client.table("scan_history")
            .select("id,created_at,owner_name,survey_number,village,issues_count,summary")
            .order("created_at", desc=True)
            .limit(limit)
            .execute()
        )
        return response.data or []
    except Exception:
        return []
