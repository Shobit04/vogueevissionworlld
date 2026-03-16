import json
import os
import uuid
from datetime import datetime, timezone
from pathlib import Path
from typing import Any


def _utc_now_iso() -> str:
    return datetime.now(timezone.utc).isoformat()


class JsonlStorage:
    def __init__(self, base_dir: str) -> None:
        self.base_dir = Path(base_dir)
        self.base_dir.mkdir(parents=True, exist_ok=True)

    def append(self, collection: str, payload: dict[str, Any]) -> str:
        record_id = str(uuid.uuid4())
        rec = {
            "id": record_id,
            "created_at": _utc_now_iso(),
            "payload": payload,
        }
        path = self.base_dir / f"{collection}.jsonl"
        # Basic atomic-ish append for single-process deployments.
        with open(path, "a", encoding="utf-8") as f:
            f.write(json.dumps(rec, ensure_ascii=False) + "\n")
        return record_id


def storage_from_env() -> JsonlStorage:
    base_dir = os.getenv("STORAGE_DIR", "./data")
    return JsonlStorage(base_dir=base_dir)
