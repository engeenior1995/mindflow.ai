
"""
MindFlow AI - Backend Reference (FastAPI)
Note: This is provided as documentation of the engineering design.
In the browser sandbox, logic is handled by the TypeScript engine.
"""

from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import Literal

app = FastAPI(title="MindFlow AI Backend")

class WellnessSignals(BaseModel):
    mood_level: str
    sleep_hours: float
    meeting_density: float
    activity_intensity: float

class WellnessReport(BaseModel):
    score: float
    level: Literal["Low", "Medium", "High", "Recovery Needed"]
    insight: str

@app.post("/api/analyze", response_model=WellnessReport)
async def analyze_wellness(signals: WellnessSignals):
    # 1. Stress Engine Logic
    sleep_debt = max(0, 8 - signals.sleep_hours)
    normalized_debt = (sleep_debt / 8) * 10
    
    score = (signals.meeting_density * 0.3) + (normalized_debt * 0.4) + (signals.activity_intensity * 0.3)
    
    level = "Low"
    if score > 8: level = "Recovery Needed"
    elif score > 6: level = "High"
    elif score > 3: level = "Medium"
    
    # 2. Mock AI Integration Call (Explanation Layer)
    insight = "Simplified explanation and action based on score."
    
    return {
        "score": round(score, 1),
        "level": level,
        "insight": insight
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
