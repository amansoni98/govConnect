DEPARTMENT_KEYWORDS = {
    "Public Works Department": ["road", "pothole", "street", "bridge", "drain", "construction", "footpath", "pavement"],
    "Electricity Department": ["electricity", "power", "voltage", "outage", "wire", "transformer", "electric", "light", "meter"],
    "Water Department": ["water", "pipeline", "leak", "tap", "sewage", "drainage", "flood", "supply", "tanker"],
    "Health Department": ["hospital", "health", "doctor", "disease", "medicine", "clinic", "ambulance", "vaccination", "sanitation"],
    "Education Department": ["school", "college", "teacher", "exam", "student", "scholarship", "fees", "textbook", "admission"],
    "Transport Department": ["bus", "traffic", "parking", "accident", "signal", "auto", "rickshaw", "route", "transport"],
    "Law & Order": ["police", "crime", "theft", "harassment", "violence", "security", "safety", "fir", "arrest"],
    "Revenue Department": ["land", "property", "tax", "patta", "mutation", "survey", "record", "registration", "stamp"],
}

def classify_department(title: str, description: str) -> str:
    text = (title + " " + description).lower()
    scores = {}
    for dept, keywords in DEPARTMENT_KEYWORDS.items():
        score = sum(1 for kw in keywords if kw in text)
        if score > 0:
            scores[dept] = score
    if scores:
        return max(scores, key=scores.get)
    return "General Administration"
